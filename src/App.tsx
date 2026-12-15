// @ts-nocheck
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Mic, Home, Bot, Tractor, Users, User, Sprout, Bug, FlaskConical,
  Stethoscope, Store, Landmark, Bell, ChevronRight, Star,
  MapPin, Clock, Check, X, Camera, Phone, CreditCard, Wallet,
  Building2, IndianRupee, Calendar, ArrowLeft,
  AlertTriangle, CheckCircle2, Loader2, Heart, MessageCircle,
  Share2, ShieldCheck, Wheat, CloudSun, Volume2, Wrench, ClipboardList,
  FileText, ChevronDown, Car, Truck, Handshake, TrendingUp, TrendingDown, Minus,
  Globe, Navigation, LocateFixed, CircleDot, ExternalLink, FileCheck,
  CheckSquare, Square, Info, Sparkles, Award, HeartHandshake, Menu,
  Waves, Activity, AlertCircle, RefreshCw
} from "lucide-react";
import { getPreciseLocation } from "./utils/geolocation";
import { speakFarmerText } from "./utils/speech";
import { SpeakButton } from "./components/SpeakButton";
import { getCropImage } from "./data/visualAssets";
import {
  C, shadow, EQUIPMENT, EQUIPMENT_CATEGORIES, TOOLS_RENTAL, TOOL_CATEGORIES, DRIVERS, EXPERTS, SCHEMES,
  CROP_RULES, FERTILIZER_DB, PEST_RESULTS, INITIAL_POSTS, VOICE_EXAMPLES_BY_LANG,
  OPEN_WORDS, TOPIC_PHOTOS, INTENTS, SELLABLE_CROPS, MARKETS, PEER_BUYERS,
  HELPLINE_NUMBER, HELPLINE_TEL, KCC_NUMBER, KCC_TEL, PHOTOS, equipmentPhoto,
  getMarketCropData, ALL_CROPS_CATALOG, CROP_CATEGORIES, type CropCatalogItem
} from "./data";
import { LANGUAGES, LANG_NAMES, TRANSLATIONS, LangContext, useLang, useT, getTranslation } from "./translations";
import { HomeScreen } from "./components/HomeScreen";
import { GeminiLiveVoiceModal } from "./components/GeminiLiveVoiceModal";
import { GoogleMapsViewModal } from "./components/GoogleMapsViewModal";
import { BhumitraAIAssistant } from "./components/BhumitraAIAssistant";
import { AgriFinanceSection } from "./components/AgriFinanceSection";
import { SoilTestingSection } from "./components/SoilTestingSection";
import { CropDetailHub } from "./components/CropDetailHub";
import { FertilizerHubSection } from "./components/FertilizerHubSection";
import { CattleHubSection } from "./components/CattleHubSection";
import { MarketStockTerminal } from "./components/MarketStockTerminal";
import { BhumitraLogo } from "./components/BhumitraLogo";
import { auth, googleProvider, signInWithPopup } from "./lib/firebase";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { getCropExtendedData } from "./cropsData";
import {
  OFFICIAL_LAND_RECORDS,
  findLandRecord,
  generateLandRecordForInput,
  verifyLandPassbookWithPhone,
  type LandPassbookRecord
} from "./data/landRecordsData";

/* ---------------------------------- AI HELPER ---------------------------------- */
async function askBhumitraAI(systemPrompt, userContent, langOverride) {
  const userText = userContent.find((c) => c.type === "text")?.text || "";
  const imageItem = userContent.find((c) => c.type === "image");
  const spLower = (systemPrompt || "").toLowerCase();
  const inferredLang = langOverride || (spLower.includes("telugu") ? "te" : spLower.includes("hindi") ? "hi" : "en");

  const serverPayload: any = {
    prompt: userText,
    systemInstruction: systemPrompt,
    lang: inferredLang,
  };
  if (imageItem && imageItem.source) {
    serverPayload.image = {
      mimeType: imageItem.source.media_type,
      data: imageItem.source.data,
    };
  }
  const res = await fetch("/api/assistant", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(serverPayload),
  });
  let data: any = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  if (!res.ok || !data?.success || !data?.text) {
    throw new Error(data?.error || getTranslation(inferredLang, "ai_service_error"));
  }
  return data.text;
}

function resizeImageFile(file, maxWidth = 800, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read failed"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("image load failed"));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

const uid = () => Math.random().toString(36).slice(2, 10);
const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");
const L = (v, lang) => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] || v.en) : v;

/* ---------------------------------- CROP HISTORY TRANSLATION HELPERS ---------------------------------- */

export function formatHistoryCropName(cropName: string, lang: string): string {
  if (!cropName) return "";
  const s = String(cropName).trim();

  // Bt Cotton or Cotton
  if (/cotton|పత్తి|कपास/i.test(s)) {
    const isBt = /bt/i.test(s);
    if (isBt) {
      if (lang === "te") return "పత్తి (Bt Cotton)";
      if (lang === "hi") return "कपास (बीटी कॉटन)";
      return "Cotton (Bt Cotton)";
    }
    if (lang === "te") return "పత్తి";
    if (lang === "hi") return "कपास";
    return "Cotton";
  }

  // Chickpea / Bengal Gram / Chana / Senagalu
  if (/chickpea|bengal\s*gram|gram|శనగలు|శనగ|चना/i.test(s)) {
    if (lang === "te") return "శనగలు";
    if (lang === "hi") return "चना";
    return "Chickpea";
  }

  // Paddy / Rice / Vari / Dhan
  if (/paddy|rice|వరి|ధాన్యం|ధాన|चावल/i.test(s)) {
    if (lang === "te") return "వరి";
    if (lang === "hi") return "धान";
    return "Paddy";
  }

  // Chilli / Mirchi
  if (/chilli|chili|మిర్చి|మిరప|మిరపకాయ|मिर्च/i.test(s)) {
    if (lang === "te") return "మిర్చి";
    if (lang === "hi") return "मिर्च";
    return "Chilli";
  }

  // Maize / Corn
  if (/maize|corn|మొక్కజొన్న|జొన్న|मक्का|भुट्टा/i.test(s)) {
    if (lang === "te") return "మొక్కజొన్న";
    if (lang === "hi") return "मक्का";
    return "Maize";
  }

  // Wheat
  if (/wheat|గోధుమ|గేహు|गेहूं/i.test(s)) {
    if (lang === "te") return "గోధుమ";
    if (lang === "hi") return "गेहूं";
    return "Wheat";
  }

  // Groundnut / Peanut
  if (/groundnut|peanut|వేరుశనగ|వేరుశెనగ|పల్లీ|मूंगफली/i.test(s)) {
    if (lang === "te") return "వేరుశనగ";
    if (lang === "hi") return "मूंगफली";
    return "Groundnut";
  }

  // Soybean
  if (/soybean|soya|సోయాబీన్|సోయా|సోయాచిక్కుడు|सोयाबीन/i.test(s)) {
    if (lang === "te") return "సోయాబీన్";
    if (lang === "hi") return "सोयाबीन";
    return "Soybean";
  }

  // Turmeric
  if (/turmeric|పసుపు|हल्दी/i.test(s)) {
    if (lang === "te") return "పసుపు";
    if (lang === "hi") return "हल्दी";
    return "Turmeric";
  }

  // Sugarcane
  if (/sugarcane|sugar|చెరకు|చెరుకు|गन्ना/i.test(s)) {
    if (lang === "te") return "చెరకు";
    if (lang === "hi") return "गन्ना";
    return "Sugarcane";
  }

  // Red Gram / Toor / Arhar
  if (/red\s*gram|pigeon\s*pea|toor|tur|కందులు|కంది|अरहर|तुअर/i.test(s)) {
    if (lang === "te") return "కందులు";
    if (lang === "hi") return "अरहर (तुअर)";
    return "Red Gram";
  }

  // Green Gram / Moong
  if (/green\s*gram|moong|పెసలు|పెసర|मूंग/i.test(s)) {
    if (lang === "te") return "పెసలు";
    if (lang === "hi") return "मूंग";
    return "Green Gram";
  }

  // Black Gram / Urad
  if (/black\s*gram|urad|మినుములు|మినుము|उड़द/i.test(s)) {
    if (lang === "te") return "మినుములు";
    if (lang === "hi") return "उड़द";
    return "Black Gram";
  }

  // Mustard
  if (/mustard|ఆవాలు|సర్సో|सरसों/i.test(s)) {
    if (lang === "te") return "ఆవాలు";
    if (lang === "hi") return "सरसों";
    return "Mustard";
  }

  // Tomato
  if (/tomato|టమాటా|టమాట|टमाटर/i.test(s)) {
    if (lang === "te") return "టమాటా";
    if (lang === "hi") return "टमाटर";
    return "Tomato";
  }

  // Onion
  if (/onion|ఉల్లిపాయ|ఉల్లి|प्याज/i.test(s)) {
    if (lang === "te") return "ఉల్లిపాయ";
    if (lang === "hi") return "प्याज";
    return "Onion";
  }

  return s;
}

export function formatHistorySeason(season: string, lang: string): string {
  if (!season) return "";
  const s = String(season).trim();

  // Extract year or range like "2025" or "2024-25"
  const yearMatch = s.match(/\d{4}(?:-\d{2,4})?/);
  const year = yearMatch ? yearMatch[0] : "";

  const isKharif = /kharif|ఖరీఫ్|खरीफ/i.test(s);
  const isRabi = /rabi|రబీ|रबी/i.test(s);
  const isSummer = /summer|వేసవి|జాయెద్|जायद|ग्रीष्म/i.test(s);
  const isZaid = /zaid|జాయెద్|जायद/i.test(s);

  if (isKharif) {
    if (lang === "te") return year ? `ఖరీఫ్ ${year}` : "ఖరీఫ్";
    if (lang === "hi") return year ? `खरीफ ${year}` : "खरीफ";
    return year ? `Kharif ${year}` : "Kharif";
  }
  if (isRabi) {
    if (lang === "te") return year ? `రబీ ${year}` : "రబీ";
    if (lang === "hi") return year ? `रबी ${year}` : "रबी";
    return year ? `Rabi ${year}` : "Rabi";
  }
  if (isSummer) {
    if (lang === "te") return year ? `వేసవి ${year}` : "వేసవి";
    if (lang === "hi") return year ? `ग्रीष्म ${year}` : "ग्रीष्म";
    return year ? `Summer ${year}` : "Summer";
  }
  if (isZaid) {
    if (lang === "te") return year ? `జాయెద్ ${year}` : "జాయెద్";
    if (lang === "hi") return year ? `जायद ${year}` : "जायद";
    return year ? `Zaid ${year}` : "Zaid";
  }
  return s;
}

export function formatHistoryYield(yieldStr: string, lang: string): string {
  if (!yieldStr) return "";
  const trimmed = String(yieldStr).trim();
  const numMatch = trimmed.match(/[\d.]+/);
  if (!numMatch) return trimmed;
  const num = numMatch[0];

  const hasPerAcre = /acre|ఎకరం|एकड़/i.test(trimmed);
  const hasQuintal = /q|quintal|క్విం|క్వింటా|क्विंटल/i.test(trimmed);
  const hasTon = /ton|టన్ను|टन/i.test(trimmed);
  const hasKg = /kg|కిలో|किलो/i.test(trimmed);

  if (hasQuintal && hasPerAcre) {
    if (lang === "te") return `${num} క్వింటాళ్ళు/ఎకరం`;
    if (lang === "hi") return `${num} क्विंटल/एकड़`;
    return `${num} Q/acre`;
  }
  if (hasQuintal) {
    if (lang === "te") return `${num} క్వింటాళ్ళు`;
    if (lang === "hi") return `${num} क्विंटल`;
    return `${num} Q`;
  }
  if (hasTon && hasPerAcre) {
    if (lang === "te") return `${num} టన్నులు/ఎకరం`;
    if (lang === "hi") return `${num} टन/एकड़`;
    return `${num} Tons/acre`;
  }
  if (hasKg && hasPerAcre) {
    if (lang === "te") return `${num} కిలోలు/ఎకరం`;
    if (lang === "hi") return `${num} किलो/एकड़`;
    return `${num} kg/acre`;
  }
  return trimmed;
}

export function formatHistorySoilHealth(soilHealth: string, lang: string): string {
  if (!soilHealth) return "";
  const s = String(soilHealth).trim();

  // match pH suffix like (pH 6.8) or pH 6.8
  const phMatch = s.match(/(?:\(?\s*pH\s*([\d.]+)\s*\)?)/i);
  const phSuffix = phMatch ? ` (pH ${phMatch[1]})` : "";

  const isMediumNpk = /medium\s*npk|మధ్యస్థ\s*npk|मध्यम\s*एनपीके|npk/i.test(s);
  const isGood = /good|బాగుంది|మంచిది|अच्छा/i.test(s);
  const isOptimal = /optimal|అనుకూలం|ఉత్తమం|उत्तम|अनुकूल/i.test(s);
  const isMedium = /medium|మధ్యస్థ|మధ్యస్థం|मध्यम/i.test(s);
  const isDegraded = /degraded|poor|సారహీనం|క్షీణించింది|దెబ్బతిన్న|खराब|कमजोर/i.test(s);
  const isExcellent = /excellent|అత్యుత్తమం|అద్భుతం|ఉత్కృష్టం|उत्कृष्ट/i.test(s);
  const isNormal = /normal|సాధారణం|सामान्य/i.test(s);
  const isHighN = /high\s*nitrogen|ఎక్కువ\s*నత్రజని|उच्च\s*नाइट्रोजन/i.test(s);
  const isLowN = /low\s*nitrogen|తక్కువ\s*నత్రజని|कम\s*नाइट्रोजन/i.test(s);

  if (isMediumNpk) {
    if (lang === "te") return `మధ్యస్థ NPK${phSuffix}`;
    if (lang === "hi") return `मध्यम एनपीके${phSuffix}`;
    return `Medium NPK${phSuffix}`;
  }
  if (isOptimal) {
    if (lang === "te") return `అనుకూలం${phSuffix}`;
    if (lang === "hi") return `उत्तम${phSuffix}`;
    return `Optimal${phSuffix}`;
  }
  if (isGood) {
    if (lang === "te") return `మంచిది${phSuffix}`;
    if (lang === "hi") return `अच्छा${phSuffix}`;
    return `Good${phSuffix}`;
  }
  if (isDegraded) {
    if (lang === "te") return `సారహీనం${phSuffix}`;
    if (lang === "hi") return `कमजोर${phSuffix}`;
    return `Degraded${phSuffix}`;
  }
  if (isExcellent) {
    if (lang === "te") return `అత్యుత్తమం${phSuffix}`;
    if (lang === "hi") return `उत्कृष्ट${phSuffix}`;
    return `Excellent${phSuffix}`;
  }
  if (isHighN) {
    if (lang === "te") return `ఎక్కువ నత్రజని${phSuffix}`;
    if (lang === "hi") return `उच्च नाइट्रोजन${phSuffix}`;
    return `High Nitrogen${phSuffix}`;
  }
  if (isLowN) {
    if (lang === "te") return `తక్కువ నత్రజని${phSuffix}`;
    if (lang === "hi") return `कम नाइट्रोजन${phSuffix}`;
    return `Low Nitrogen${phSuffix}`;
  }
  if (isNormal) {
    if (lang === "te") return `సాధారణం${phSuffix}`;
    if (lang === "hi") return `सामान्य${phSuffix}`;
    return `Normal${phSuffix}`;
  }
  if (isMedium) {
    if (lang === "te") return `మధ్యస్థం${phSuffix}`;
    if (lang === "hi") return `मध्यम${phSuffix}`;
    return `Medium${phSuffix}`;
  }
  return s;
}

export function formatLocation(loc: string, lang: string): string {
  if (!loc) return "";
  let s = String(loc);
  if (lang === "te") {
    s = s.replace(/Adilabad/gi, "ఆదిలాబాద్")
         .replace(/Warangal/gi, "వరంగల్")
         .replace(/Hanamkonda/gi, "హనుమకొండ")
         .replace(/Kazipet/gi, "ఖాజీపేట")
         .replace(/Karimnagar/gi, "కరీంనగర్")
         .replace(/Nizamabad/gi, "నిజామాబాద్")
         .replace(/Khammam/gi, "ఖమ్మం")
         .replace(/Nalgonda/gi, "నల్గొండ")
         .replace(/Mahabubnagar/gi, "మహబూబ్‌నగర్")
         .replace(/Medak/gi, "మెదక్")
         .replace(/Rangareddy/gi, "రంగారెడ్డి")
         .replace(/Telangana/gi, "తెలంగాణ")
         .replace(/Andhra Pradesh/gi, "ఆంధ్రప్రదేశ్")
         .replace(/Zone\s*([0-9A-Za-z]+)/gi, "జోన్ $1");
  } else if (lang === "hi") {
    s = s.replace(/Adilabad/gi, "आदिलाबाद")
         .replace(/Warangal/gi, "वारंगल")
         .replace(/Hanamkonda/gi, "हनमकोंडा")
         .replace(/Kazipet/gi, "काजीपेट")
         .replace(/Karimnagar/gi, "करीमनगर")
         .replace(/Nizamabad/gi, "निजामाबाद")
         .replace(/Khammam/gi, "खम्मम")
         .replace(/Nalgonda/gi, "नलगोंडा")
         .replace(/Mahabubnagar/gi, "महबूबनगर")
         .replace(/Medak/gi, "मेदक")
         .replace(/Rangareddy/gi, "रंगारेड्डी")
         .replace(/Telangana/gi, "तेलंगाना")
         .replace(/Andhra Pradesh/gi, "आंध्र प्रदेश")
         .replace(/Zone\s*([0-9A-Za-z]+)/gi, "जोन $1");
  }
  return s;
}

/* ---------------------------------- SMALL UI PIECES ---------------------------------- */

function TopBar({ title, onBack, right = null }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 18px",
        borderBottom: `1px solid ${C.border}`,
        background: "#FFFFFF",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      {onBack && (
        <button
          onClick={onBack}
          aria-label="Back"
          style={{
            background: C.paper,
            border: `1px solid ${C.border}`,
            cursor: "pointer",
            width: 44,
            height: 44,
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <ArrowLeft size={20} color={C.ink} />
        </button>
      )}
      <h1 style={{ fontSize: 18, fontWeight: 800, color: C.ink, margin: 0, flex: 1 }}>{title}</h1>
      {right}
    </div>
  );
}

function PrimaryButton({ children, onClick, disabled = false, style = {}, full = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: disabled ? "#B9C8BC" : C.primary,
        color: "#fff",
        border: "none",
        borderRadius: 10,
        padding: "12px 18px",
        minHeight: 44,
        fontSize: 15,
        fontWeight: 700,
        cursor: disabled ? "not-allowed" : "pointer",
        width: full ? "100%" : undefined,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        transition: "background 0.15s ease",
        ...style,
      }}
    >
      {children}
    </button>
  );
}

function SecondaryButton({ children, onClick, style = {}, full = false, active = false, type = "button" as "button" | "submit" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        background: active ? C.leafLight : "#FFFFFF",
        color: C.primary,
        border: `1.5px solid ${active ? C.primary : C.border}`,
        borderRadius: 10,
        padding: "10px 16px",
        minHeight: 44,
        fontSize: 14,
        fontWeight: active ? 800 : 600,
        cursor: "pointer",
        width: full ? "100%" : undefined,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
        transition: "all 0.15s ease",
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, minWidth: 0 }}>
        {children}
      </div>
      {active && <Check size={17} color={C.primary} style={{ flexShrink: 0, marginLeft: 8 }} />}
    </button>
  );
}

function Card({ children, style = {}, onClick, className = "" }) {
  return (
    <div
      onClick={onClick}
      className={className}
      style={{
        background: "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        border: `1px solid ${C.border}`,
        boxShadow: "0 1px 3px rgba(20, 61, 43, 0.05)",
        cursor: onClick ? "pointer" : undefined,
        transition: onClick ? "border-color 0.15s ease, box-shadow 0.15s ease" : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Badge({ children, tone = "leaf", style = {} }: any) {
  const tones = {
    leaf: { bg: C.leafLight, fg: C.primary },
    accent: { bg: C.accentLight, fg: "#7A4A0F" },
    danger: { bg: C.dangerLight, fg: C.danger },
    success: { bg: C.successLight, fg: C.success },
    neutral: { bg: C.sky, fg: C.inkSoft },
  };
  const t = (tones as any)[tone] || tones.leaf;
  return (
    <span style={{ background: t.bg, color: t.fg, fontSize: 12, fontWeight: 700, padding: "4px 9px", borderRadius: 6, display: "inline-flex", alignItems: "center", gap: 4, ...style }}>
      {children}
    </span>
  );
}

function EmptyState({ icon: Icon, title, body }) {
  return (
    <div style={{ textAlign: "center", padding: "48px 24px", color: C.inkSoft }}>
      <Icon size={40} color={C.leaf} style={{ marginBottom: 12 }} />
      <div style={{ fontSize: 16, fontWeight: 700, color: C.ink, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 14 }}>{body}</div>
    </div>
  );
}

function IconBubble({ Icon, color, size = 48 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: size / 2.6, background: color + "22", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <Icon size={size * 0.5} color={color} />
    </div>
  );
}

function Stars({ rating }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 13, fontWeight: 700, color: C.ink }}>
      <Star size={14} fill={C.accent} color={C.accent} /> {rating}
    </span>
  );
}

function Toast({ message, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 2800);
    return () => clearTimeout(t);
  }, [message]);
  if (!message) return null;
  return (
    <div style={{ position: "fixed", bottom: 90, left: "50%", transform: "translateX(-50%)", background: C.primary, color: "#fff", padding: "12px 20px", borderRadius: 12, fontSize: 14, fontWeight: 600, zIndex: 100, boxShadow: shadow, display: "flex", alignItems: "center", gap: 8, maxWidth: "90%" }}>
      <CheckCircle2 size={18} /> {message}
    </div>
  );
}

/* ---------------------------------- CATTLE ONBOARDING STEP ---------------------------------- */

function CattleOnboardingStep({
  onDone,
  initialStatus = "have",
  initialCategories = ["cow", "sheep"],
}: {
  onDone: (prefs: { cattleStatus: "have" | "future" | "not_interested"; cattleCategories: string[] }) => void;
  initialStatus?: "have" | "future" | "not_interested";
  initialCategories?: string[];
}) {
  const t = useT();
  const [status, setStatus] = useState<"have" | "future" | "not_interested">(initialStatus);
  const [categories, setCategories] = useState<string[]>(initialCategories);

  const toggleCategory = (catKey: string) => {
    setCategories((prev) =>
      prev.includes(catKey) ? prev.filter((c) => c !== catKey) : [...prev, catKey]
    );
  };

  const handleContinue = () => {
    onDone({
      cattleStatus: status,
      cattleCategories: status === "not_interested" ? [] : categories,
    });
  };

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 18 }}>
        <div style={{ fontSize: 36, marginBottom: 6 }}>🐄</div>
        <div style={{ fontWeight: 800, fontSize: 19, color: C.ink, marginBottom: 4 }}>
          {t("cattle_preference_title")}
        </div>
        <div style={{ fontSize: 13, color: C.inkSoft, lineHeight: 1.4 }}>
          {t("cattle_preference_desc")}
        </div>
      </div>

      {/* 3 Main Choice Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 18 }}>
        {/* Option 1: I HAVE */}
        <button
          type="button"
          onClick={() => setStatus("have")}
          style={{
            width: "100%",
            textAlign: "left",
            border: `2px solid ${status === "have" ? C.primary : C.border}`,
            background: status === "have" ? C.leafLight : "#fff",
            borderRadius: 14,
            padding: "14px 16px",
            cursor: "pointer",
            transition: "all 0.15s ease",
            display: "block",
            fontFamily: "inherit",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
            <div style={{ fontWeight: 800, fontSize: 14.5, color: status === "have" ? C.primary : C.ink }}>
              🐄 {t("cattle_option_have")}
            </div>
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 999,
                border: `2px solid ${status === "have" ? C.primary : C.inkSoft}`,
                background: status === "have" ? C.primary : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {status === "have" && <Check size={13} color="#fff" />}
            </div>
          </div>
          <div style={{ fontSize: 12, color: C.inkSoft, lineHeight: 1.35 }}>
            {t("cattle_option_have_desc")}
          </div>
        </button>

        {/* Option 2: MAYBE IN FUTURE */}
        <button
          type="button"
          onClick={() => setStatus("future")}
          style={{
            width: "100%",
            textAlign: "left",
            border: `2px solid ${status === "future" ? "#b45309" : C.border}`,
            background: status === "future" ? "#fef3c7" : "#fff",
            borderRadius: 14,
            padding: "14px 16px",
            cursor: "pointer",
            transition: "all 0.15s ease",
            display: "block",
            fontFamily: "inherit",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
            <div style={{ fontWeight: 800, fontSize: 14.5, color: status === "future" ? "#b45309" : C.ink }}>
              🔮 {t("cattle_option_future")}
            </div>
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 999,
                border: `2px solid ${status === "future" ? "#b45309" : C.inkSoft}`,
                background: status === "future" ? "#b45309" : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {status === "future" && <Check size={13} color="#fff" />}
            </div>
          </div>
          <div style={{ fontSize: 12, color: C.inkSoft, lineHeight: 1.35 }}>
            {t("cattle_option_future_desc")}
          </div>
        </button>

        {/* Option 3: NOT INTERESTED */}
        <button
          type="button"
          onClick={() => setStatus("not_interested")}
          style={{
            width: "100%",
            textAlign: "left",
            border: `2px solid ${status === "not_interested" ? "#b91c1c" : C.border}`,
            background: status === "not_interested" ? "#fee2e2" : "#fff",
            borderRadius: 14,
            padding: "14px 16px",
            cursor: "pointer",
            transition: "all 0.15s ease",
            display: "block",
            fontFamily: "inherit",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
            <div style={{ fontWeight: 800, fontSize: 14.5, color: status === "not_interested" ? "#991b1b" : C.ink }}>
              🚫 {t("cattle_option_not_interested")}
            </div>
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 999,
                border: `2px solid ${status === "not_interested" ? "#991b1b" : C.inkSoft}`,
                background: status === "not_interested" ? "#991b1b" : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {status === "not_interested" && <Check size={13} color="#fff" />}
            </div>
          </div>
          <div style={{ fontSize: 12, color: C.inkSoft, lineHeight: 1.35 }}>
            {t("cattle_option_not_interested_desc")}
          </div>
        </button>
      </div>

      {/* Categories chips (only if have or future) */}
      {status !== "not_interested" && (
        <div style={{ marginBottom: 20, background: "#f8faf7", padding: "12px 14px", borderRadius: 12, border: `1px solid ${C.border}` }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 8 }}>
            {t("select_your_livestock")}:
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[
              { key: "cow", label: `🐄 ${t("cat_cow")}` },
              { key: "sheep", label: `🐑 ${t("cat_sheep")}` },
              { key: "poultry", label: `🐔 ${t("cat_poultry")}` },
            ].map((cat) => {
              const isSelected = categories.includes(cat.key);
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => toggleCategory(cat.key)}
                  style={{
                    padding: "8px 14px",
                    minHeight: 42,
                    borderRadius: 8,
                    border: `1.5px solid ${isSelected ? C.primary : C.border}`,
                    background: isSelected ? C.primary : "#fff",
                    color: isSelected ? "#fff" : C.ink,
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span>{cat.label}</span>
                  {isSelected && <Check size={13} />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {status === "not_interested" && (
        <div style={{ background: "#fef2f2", color: "#991b1b", padding: "10px 14px", borderRadius: 10, fontSize: 12, marginBottom: 18, border: "1px dashed #fca5a5", lineHeight: 1.4 }}>
          ℹ️ {t("cattle_option_not_interested_desc")}
        </div>
      )}

      <PrimaryButton full onClick={handleContinue}>
        {t("confirm_and_enter_app")}<ChevronRight size={18} />
      </PrimaryButton>
    </div>
  );
}

/* ---------------------------------- AUTH / ONBOARDING ---------------------------------- */

function AuthFlow({ lang, setLang, onDone }) {
  const [step, setStep] = useState<"language" | "landPassbook" | "otp">("language");
  const [landRecord, setLandRecord] = useState<LandPassbookRecord | null>(null);
  const [registeredPhone, setRegisteredPhone] = useState("9848012345");
  const t = useT();
  const wide = step === "landPassbook";

  const handleLandPassbookNext = (record: LandPassbookRecord) => {
    setLandRecord(record);
    setRegisteredPhone(record.phone);
    setStep("otp");
  };

  const handleOtpVerified = () => {
    const record = landRecord || OFFICIAL_LAND_RECORDS[0];
    const farmerName = record.farmerName[lang as "te" | "hi"] || record.name;
    const completedProfile = {
      name: farmerName,
      phone: record.phone,
      passbookId: record.passbookId,
      surveyNo: record.surveyNo,
      khataNo: record.khataNo,
      farmSize: record.farmSize,
      village: L(record.village, lang),
      location: L(record.location, lang),
      soilType: L(record.soilType, lang),
      soilHealth: record.soilHealth,
      crops: record.crops,
      seedType: record.seedType,
      cropGrowth: record.cropGrowth,
      eligibleSchemes: record.eligibleSchemes,
      cropHistory: record.cropHistory,
      aadhaarVerified: true,
      landPassbook: {
        passbookId: record.passbookId,
        surveyNo: record.surveyNo,
        khataNo: record.khataNo,
        area: record.farmSize,
        owner: farmerName,
        village: L(record.village, lang),
        regDate: "14-Aug-2021",
      },
      language: LANGUAGES.find((l) => l.code === lang)?.native || "English",
      cattleStatus: "have",
      cattleCategories: ["cow", "sheep"],
      cattlePreferenceAsked: true,
    };
    onDone(record.phone, completedProfile);
  };

  return (
    <div style={{ maxWidth: wide ? 560 : 440, margin: "32px auto", background: "#FFFFFF", borderRadius: 20, border: `1px solid ${C.border}`, boxShadow: "0 12px 32px rgba(20, 61, 43, 0.12)", overflow: "hidden" }}>
      <div style={{ background: C.primary, color: "#fff", padding: "24px 22px", textAlign: "center", position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
          <BhumitraLogo size={52} />
        </div>
        <div style={{ fontWeight: 800, fontSize: 21, letterSpacing: -0.2 }}>{t("appName")}</div>
        <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4, fontWeight: 500 }}>
          {lang === "te" ? "భారతీయ రైతుల కోసం అధికారిక AI వ్యవసాయ నేస్తం" : lang === "hi" ? "भारतीय किसानों का विश्वसनीय AI कृषि साथी" : "Official AI Farming Companion for Indian Farmers"}
        </div>
      </div>
      <div style={{ padding: 24 }}>
        {step === "language" && (
          <LanguageStep lang={lang} setLang={setLang} onNext={() => setStep("landPassbook")} />
        )}
        {step === "landPassbook" && (
          <LandPassbookLoginStep
            lang={lang}
            onBack={() => setStep("language")}
            onNext={handleLandPassbookNext}
          />
        )}
        {step === "otp" && (
          <LockedMobileOtpStep
            lang={lang}
            phone={registeredPhone}
            passbookNo={landRecord?.passbookId || "PB-TS-89421"}
            landRecord={landRecord}
            onBack={() => setStep("landPassbook")}
            onVerified={handleOtpVerified}
          />
        )}
      </div>
    </div>
  );
}

function LandPassbookLoginStep({ lang, onBack, onNext }: any) {
  const [passbookInput, setPassbookInput] = useState("PB-TS-89421");
  const [phoneInput, setPhoneInput] = useState("9848012345");
  const [record, setRecord] = useState<LandPassbookRecord | null>(() => findLandRecord("PB-TS-89421", "9848012345"));
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = () => {
    if (!passbookInput.trim()) {
      setErrorMsg(lang === "te" ? "దయచేసి పట్టాదారు పాస్‌బుక్ నంబర్ నమోదు చేయండి" : lang === "hi" ? "कृपया भूमि पासबुक नंबर दर्ज करें" : "Please enter Land Passbook number");
      return;
    }
    const cleanPh = phoneInput.replace(/\D/g, "");
    if (cleanPh.length < 10) {
      setErrorMsg(lang === "te" ? "దయచేసి పాస్‌బుక్‌లో నమోదైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి" : lang === "hi" ? "कृपया पासबुक में पंजीकृत 10 अंकों का मोबाइल नंबर दर्ज करें" : "Please enter 10-digit phone number registered on land passbook");
      return;
    }
    setErrorMsg("");
    setLoading(true);
    setTimeout(() => {
      const ver = verifyLandPassbookWithPhone(passbookInput, cleanPh);
      if (!ver.success) {
        setErrorMsg(
          lang === "te"
            ? `నమోదు చేసిన మొబైల్ నంబర్ (+91 ${cleanPh}) ఈ భూమి పాస్‌బుక్‌లో నమోదైన నంబర్‌తో సరిపోలడం లేదు. దయచేసి పాస్‌బుక్‌లో లింక్ అయిన సరైన నంబర్‌ను నమోదు చేయండి.`
            : lang === "hi"
            ? `दर्ज मोबाइल नंबर (+91 ${cleanPh}) इस पासबुक में पंजीकृत नंबर से मेल नहीं खाता। कृपया पंजीकृत नंबर दर्ज करें।`
            : ver.error || "Phone number does not match registered number on Land Passbook"
        );
        setRecord(null);
        setLoading(false);
        return;
      }
      setRecord(ver.record || null);
      setLoading(false);
    }, 50);
  };

  const handleSelectPreset = (pId: string, ph: string) => {
    setPassbookInput(pId);
    setPhoneInput(ph);
    setErrorMsg("");
    const ver = verifyLandPassbookWithPhone(pId, ph);
    if (ver.success && ver.record) {
      setRecord(ver.record);
    }
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: C.inkSoft, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontSize: 13, fontWeight: 700 }}>
          <ArrowLeft size={16} /> {lang === "te" ? "వెనుకకు" : lang === "hi" ? "वापस" : "Back"}
        </button>
        <span style={{ fontSize: 11, background: C.leafLight, color: C.primary, fontWeight: 800, padding: "3px 8px", borderRadius: 6 }}>
          {lang === "te" ? "2వ లాగిన్ దశ: భూమి పాస్‌బుక్" : lang === "hi" ? "चरण 2: भूमि पासबुक" : "2nd Step: Land Passbook"}
        </span>
      </div>

      <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 4, textAlign: "center", color: C.ink }}>
        {lang === "te" ? "భూమి పాస్‌బుక్ & నమోదైన మొబైల్ ధృవీకరణ" : lang === "hi" ? "भूमि पासबुक व पंजीकृत मोबाइल सत्यापन" : "Land Passbook & Registered Mobile Verification"}
      </div>
      <div style={{ fontSize: 13, color: C.inkSoft, textAlign: "center", marginBottom: 16, lineHeight: 1.4 }}>
        {lang === "te"
          ? "మీ పట్టాదారు పాస్‌బుక్ నంబర్ మరియు అందులో నమోదైన మొబైల్ నంబర్ నమోదు చేయండి (రైతు వివరాలు, నేల, పథకాలు స్వయంచాలకంగా పొందబడతాయి):"
          : lang === "hi"
          ? "अपना पट्टादार पासबुक नंबर एवं भूमि रिकॉर्ड में पंजीकृत मोबाइल नंबर दर्ज करें:"
          : "Enter your Land Passbook number and phone number registered in land records:"}
      </div>

      {/* Preset Demo Chips */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.inkSoft, marginBottom: 6, textTransform: "uppercase" }}>
          ⚡ {lang === "te" ? "ధృవీకరించబడిన ప్రభుత్వ నమూనా రికార్డులు (1-క్లిక్ చేయండి):" : lang === "hi" ? "सत्यापित नमूना रिकॉर्ड (1-क्लिक भरें):" : "Verified Sample Records (1-Click Fill):"}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {[
            { id: "PB-TS-89421", ph: "9848012345", name: "Ramesh Naik", crop: "Cotton (Bt Cotton)", loc: "Warangal" },
            { id: "PB-TS-45912", ph: "9440156789", name: "Venkat Reddy", crop: "Paddy (BPT 5204)", loc: "Nalgonda" },
            { id: "PB-TS-73120", ph: "9014288990", name: "Lakshmi Devi", crop: "Chilli (Teja S10)", loc: "Karimnagar" },
          ].map((sample) => {
            const isSelected = passbookInput === sample.id;
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSelectPreset(sample.id, sample.ph)}
                style={{
                  padding: "8px 12px",
                  borderRadius: 10,
                  border: `1.5px solid ${isSelected ? C.leaf : C.border}`,
                  background: isSelected ? C.leafLight : "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: C.ink }}>
                    <strong>{sample.id}</strong> • {sample.name} ({sample.loc})
                  </div>
                  <div style={{ fontSize: 11.5, color: C.inkSoft, marginTop: 1 }}>
                    Ph: +91 {sample.ph} • Crop: {sample.crop}
                  </div>
                </div>
                {isSelected ? <CheckCircle2 size={16} color={C.primary} /> : <ChevronRight size={16} color={C.inkSoft} />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Input Fields */}
      <FieldRow label={lang === "te" ? "పట్టాదారు పాస్‌బుక్ నంబర్" : lang === "hi" ? "पट्टादार पासबुक नंबर" : "Land Passbook Number"}>
        <input
          style={inputStyle}
          value={passbookInput}
          placeholder="PB-TS-89421"
          onChange={(e) => {
            setPassbookInput(e.target.value.toUpperCase());
            setErrorMsg("");
          }}
        />
      </FieldRow>

      <FieldRow label={lang === "te" ? "భూమి పాస్‌బుక్‌లో నమోదైన ఫోన్ నంబర్" : lang === "hi" ? "भूमि पासबुक में पंजीकृत मोबाइल नंबर" : "Phone Number Registered in Land Passbook"}>
        <div style={{ display: "flex", alignItems: "center", border: `1.5px solid ${C.border}`, borderRadius: 10, overflow: "hidden", background: "#fff" }}>
          <div style={{ padding: "10px 12px", background: C.sky, fontWeight: 700, fontSize: 14, color: C.inkSoft, borderRight: `1.5px solid ${C.border}` }}>
            +91
          </div>
          <input
            style={{ ...inputStyle, border: "none", borderRadius: 0 }}
            value={phoneInput}
            maxLength={10}
            placeholder="9848012345"
            onChange={(e) => {
              setPhoneInput(e.target.value.replace(/\D/g, "").slice(0, 10));
              setErrorMsg("");
            }}
          />
        </div>
      </FieldRow>

      <div style={{ marginTop: 10, marginBottom: 14 }}>
        <SecondaryButton full onClick={handleSearch}>
          {loading ? <Loader2 size={15} className="bhm-spin" /> : <span>🔍</span>}
          {lang === "te" ? "రికార్డులను శోధించి ధృవీకరించండి" : lang === "hi" ? "रिकॉर्ड खोजें व सत्यापित करें" : "Search & Verify Official Records"}
        </SecondaryButton>
      </div>

      {errorMsg && (
        <div style={{ color: C.danger, fontSize: 12.5, marginBottom: 10, textAlign: "center" }}>
          {errorMsg}
        </div>
      )}

      {/* Retrieved Land Records Card Preview */}
      {record && (
        <div style={{ background: "#F0FDF4", border: `1.5px solid ${C.leaf}`, borderRadius: 14, padding: 14, marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 800, color: C.primary, display: "flex", alignItems: "center", gap: 5 }}>
              <span>🛡️</span> {lang === "te" ? "ధృవీకరించబడిన భూమి రికార్డు (ధరణి / RoR)" : lang === "hi" ? "सत्यापित आधिकारिक भूमि रिकॉर्ड" : "Verified Official Land Record"}
            </span>
            <span style={{ fontSize: 11, background: C.leaf, color: "#fff", padding: "2px 8px", borderRadius: 999, fontWeight: 700 }}>
              {lang === "te" ? "పాస్‌బుక్" : lang === "hi" ? "पासबुक" : "Passbook"} #{record.passbookId}
            </span>
          </div>

          <div style={{ fontSize: 13, color: C.ink, display: "grid", gap: 5 }}>
            <div><b>🌾 {lang === "te" ? "రైతు పేరు" : lang === "hi" ? "किसान का नाम" : "Farmer Name"}:</b> <strong style={{ color: C.primary }}>{record.farmerName[lang] || record.name}</strong></div>
            <div><b>📱 {lang === "te" ? "నమోదైన మొబైల్" : lang === "hi" ? "पंजीकृत मोबाइल" : "Registered Mobile"}:</b> +91 {record.phone} ({lang === "te" ? "లింక్ చేయబడింది" : lang === "hi" ? "लिंक्ड" : "Linked"})</div>
            <div><b>📐 {lang === "te" ? "భూమి విస్తీర్ణం & సర్వే" : lang === "hi" ? "भूमि रकबा व सर्वे" : "Land Extent & Survey"}:</b> {record.farmSize} • {record.surveyNo}, {record.khataNo}</div>
            <div><b>📍 {lang === "te" ? "పొలం చిరునామా" : lang === "hi" ? "खेत का पता" : "Location"}:</b> {L(record.location, lang)}</div>
            <div><b>🪨 {lang === "te" ? "నేల రకం" : lang === "hi" ? "मिट्टी का प्रकार" : "Soil Type"}:</b> {L(record.soilType, lang)} (pH {record.soilHealth.ph})</div>
            <div><b>🌱 {lang === "te" ? "నమోదైన విత్తన రకం" : lang === "hi" ? "पंजीकृत बीज किस्म" : "Registered Seed Type"}:</b> <span style={{ color: "#065F46", fontWeight: 700 }}>{record.seedType.varietyName} ({L(record.seedType.cropName, lang)})</span></div>
            <div><b>📈 {lang === "te" ? "పంట ఎదుగుదల దశ" : lang === "hi" ? "दर्ज फसल वृद्धि" : "Recorded Crop Growth"}:</b> {L(record.cropGrowth.currentStage, lang)} ({lang === "te" ? "రోజు" : lang === "hi" ? "दिन" : "Day"} {record.cropGrowth.daysElapsed}/{record.cropGrowth.totalDays} • {record.cropGrowth.heightCm}cm • {lang === "te" ? "ఆరోగ్యం" : lang === "hi" ? "स्वास्थ्य" : "Health"} {record.cropGrowth.healthScore}%)</div>
          </div>

          {/* Schemes in Record */}
          <div style={{ marginTop: 10, paddingTop: 8, borderTop: "1px dashed rgba(16, 185, 129, 0.4)" }}>
            <div style={{ fontSize: 11.5, fontWeight: 800, color: C.primary, marginBottom: 5 }}>
              🏛️ {lang === "te" ? "అర్హత గల ప్రభుత్వ పథకాలు (స్వయంచాలకంగా జోడించబడతాయి):" : lang === "hi" ? "पात्र सरकारी योजनाएं (स्वतः लिंक):" : "Eligible Govt Schemes (Auto-linked):"}
            </div>
            <div style={{ display: "grid", gap: 4 }}>
              {record.eligibleSchemes.map((s, idx) => (
                <div key={idx} style={{ fontSize: 11.5, display: "flex", alignItems: "center", gap: 5, color: C.ink }}>
                  <CheckCircle2 size={13} color={C.leaf} />
                  <span><strong>{L(s.name, lang)}</strong> — {L(s.benefit, lang)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Previous Crops in Record */}
          <div style={{ marginTop: 10, paddingTop: 8, borderTop: "1px dashed rgba(16, 185, 129, 0.4)" }}>
            <div style={{ fontSize: 11.5, fontWeight: 800, color: C.primary, marginBottom: 5 }}>
              📜 {lang === "te" ? "గత పంటల రికార్డులు (డేటా ఆధారంగా స్వయంచాలకంగా):" : lang === "hi" ? "रिकॉर्ड में दर्ज पिछली फसलें:" : "Recorded Previous Crops in Records:"}
            </div>
            <div style={{ display: "grid", gap: 4 }}>
              {record.cropHistory.map((h, idx) => (
                <div key={idx} style={{ fontSize: 11.5, color: C.inkSoft }}>
                  • <strong>{L(h.season, lang)}:</strong> {L(h.cropName, lang)} ({h.variety}) — {lang === "te" ? "దిగుబడి" : lang === "hi" ? "उपज" : "Yield"}: <strong>{L(h.yield, lang)}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <PrimaryButton
        full
        onClick={() => {
          if (!record) {
            handleSearch();
            return;
          }
          onNext(record);
        }}
      >
        {lang === "te" ? "3వ దశ: మొబైల్ OTP లాగిన్‌కు కొనసాగించండి" : lang === "hi" ? "चरण 3: मोबाइल ओटीपी लॉगिन के लिए आगे बढ़ें" : "Proceed to Step 3: Mobile OTP Login"}
        <ChevronRight size={18} />
      </PrimaryButton>
    </div>
  );
}

function LockedMobileOtpStep({ lang, phone, passbookNo, landRecord, onBack, onVerified }: any) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [verifiedSuccess, setVerifiedSuccess] = useState(false);
  const [countdown, setCountdown] = useState(2);

  const activeRecord = landRecord || findLandRecord(passbookNo, phone) || OFFICIAL_LAND_RECORDS[0];
  const farmerName = activeRecord.farmerName?.[lang] || activeRecord.name;

  useEffect(() => {
    if (!verifiedSuccess) return;

    const interval = setInterval(() => {
      setCountdown((c) => (c > 1 ? c - 1 : 1));
    }, 1000);

    const timer = setTimeout(() => {
      onVerified();
    }, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [verifiedSuccess, onVerified]);

  const handleVerify = () => {
    if (!otp.trim()) {
      setError(
        lang === "te"
          ? "దయచేసి మీ రిజిస్టర్డ్ మొబైల్‌కు వచ్చిన OTP నమోదు చేయండి"
          : lang === "hi"
          ? "कृपया अपने पंजीकृत मोबाइल पर आया ओटीपी दर्ज करें"
          : "Please enter the OTP sent to your registered mobile"
      );
      return;
    }
    if (otp.trim().length < 4) {
      setError(
        lang === "te"
          ? "దయచేసి కనీసం 4 అంకెల OTP నమోదు చేయండి"
          : lang === "hi"
          ? "कृपया कम से कम 4 अंकों का ओटीपी दर्ज करें"
          : "Please enter at least 4 digits OTP"
      );
      return;
    }

    setVerifying(true);
    setError("");

    setTimeout(() => {
      setVerifying(false);
      setVerifiedSuccess(true);
    }, 350);
  };

  if (verifiedSuccess) {
    return (
      <div>
        <style>{`@keyframes bhm-shrink { from { width: 100%; } to { width: 0%; } }`}</style>

        {/* Success Header with Check Icon */}
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: "#10B981",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 10px",
              boxShadow: "0 10px 25px -4px rgba(16, 185, 129, 0.45)",
            }}
          >
            <Check size={32} strokeWidth={3} />
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#065F46" }}>
            {lang === "te"
              ? "✓ సమాచారం సరైనదిగా ధృవీకరించబడింది!"
              : lang === "hi"
              ? "✓ जानकारी सही और सत्यापित है!"
              : "✓ Information is Correct & Verified!"}
          </div>
          <div style={{ fontSize: 13, color: C.inkSoft, marginTop: 4 }}>
            {lang === "te"
              ? `${countdown} సెకన్లలో యాప్ తెరవబడుతోంది...`
              : lang === "hi"
              ? `${countdown} सेकंड में ऐप खुल रहा है...`
              : `Opening BhuMitra app in ${countdown} second${countdown > 1 ? "s" : ""}...`}
          </div>

          {/* 2-second Progress countdown bar */}
          <div
            style={{
              height: 4,
              width: "100%",
              background: "rgba(16, 185, 129, 0.18)",
              borderRadius: 99,
              overflow: "hidden",
              marginTop: 12,
            }}
          >
            <div
              style={{
                height: "100%",
                background: "#10B981",
                width: "100%",
                animation: "bhm-shrink 2s linear forwards",
              }}
            />
          </div>
        </div>

        {/* Retrieved Land Records Card Preview (2nd div component) */}
        <div style={{ background: "#F0FDF4", border: `1.5px solid ${C.leaf}`, borderRadius: 14, padding: 14, marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 800, color: C.primary, display: "flex", alignItems: "center", gap: 5 }}>
              <span>🛡️</span> {lang === "te" ? "ధృవీకరించబడిన భూమి రికార్డు (ధరణి / RoR)" : lang === "hi" ? "सत्यापित आधिकारिक भूमि रिकॉर्ड" : "Verified Official Land Record"}
            </span>
            <span style={{ fontSize: 11, background: C.leaf, color: "#fff", padding: "2px 8px", borderRadius: 999, fontWeight: 700 }}>
              {lang === "te" ? "పాస్‌బుక్" : lang === "hi" ? "पासबुक" : "Passbook"} #{activeRecord.passbookId}
            </span>
          </div>

          <div style={{ fontSize: 13, color: C.ink, display: "grid", gap: 5 }}>
            <div><b>🌾 {lang === "te" ? "రైతు పేరు" : lang === "hi" ? "किसान का नाम" : "Farmer Name"}:</b> <strong style={{ color: C.primary }}>{farmerName}</strong></div>
            <div><b>📱 {lang === "te" ? "నమోదైన మొబైల్" : lang === "hi" ? "पंजीकृत मोबाइल" : "Registered Mobile"}:</b> +91 {activeRecord.phone} ({lang === "te" ? "✓ లింక్ & ధృవీకరించబడింది" : lang === "hi" ? "✓ लिंक्ड व सत्यापित" : "✓ Linked & Authenticated"})</div>
            <div><b>📐 {lang === "te" ? "భూమి విస్తీర్ణం & సర్వే" : lang === "hi" ? "भूमि रकबा व सर्वे" : "Land Extent & Survey"}:</b> {activeRecord.farmSize} • {activeRecord.surveyNo}, {activeRecord.khataNo}</div>
            <div><b>📍 {lang === "te" ? "పొలం చిరునామా" : lang === "hi" ? "खेत का पता" : "Location"}:</b> {L(activeRecord.location, lang)}</div>
            <div><b>🪨 {lang === "te" ? "నేల రకం" : lang === "hi" ? "मिट्टी का प्रकार" : "Soil Type"}:</b> {L(activeRecord.soilType, lang)} (pH {activeRecord.soilHealth?.ph || "6.8"})</div>
            <div><b>🌱 {lang === "te" ? "నమోదైన విత్తన రకం" : lang === "hi" ? "पंजीकृत बीज किस्म" : "Registered Seed Type"}:</b> <span style={{ color: "#065F46", fontWeight: 700 }}>{activeRecord.seedType?.varietyName} ({L(activeRecord.seedType?.cropName, lang)})</span></div>
            <div><b>📈 {lang === "te" ? "పంట ఎదుగుదల దశ" : lang === "hi" ? "दर्ज फसल वृद्धि" : "Recorded Crop Growth"}:</b> {L(activeRecord.cropGrowth?.currentStage, lang)} ({lang === "te" ? "రోజు" : lang === "hi" ? "दिन" : "Day"} {activeRecord.cropGrowth?.daysElapsed}/{activeRecord.cropGrowth?.totalDays} • {activeRecord.cropGrowth?.heightCm}cm • {lang === "te" ? "ఆరోగ్యం" : lang === "hi" ? "स्वास्थ्य" : "Health"} {activeRecord.cropGrowth?.healthScore}%)</div>
          </div>

          {/* Schemes in Record */}
          {activeRecord.eligibleSchemes && (
            <div style={{ marginTop: 10, paddingTop: 8, borderTop: "1px dashed rgba(16, 185, 129, 0.4)" }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: C.primary, marginBottom: 5 }}>
                🏛️ {lang === "te" ? "అర్హత గల ప్రభుత్వ పథకాలు (స్వయంచాలకంగా జోడించబడతాయి):" : lang === "hi" ? "पात्र सरकारी योजनाएं (स्वतः लिंक):" : "Eligible Govt Schemes (Auto-linked):"}
              </div>
              <div style={{ display: "grid", gap: 4 }}>
                {activeRecord.eligibleSchemes.map((s: any, idx: number) => (
                  <div key={idx} style={{ fontSize: 11.5, display: "flex", alignItems: "center", gap: 5, color: C.ink }}>
                    <CheckCircle2 size={13} color={C.leaf} />
                    <span><strong>{L(s.name, lang)}</strong> — {L(s.benefit, lang)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Previous Crops in Record */}
          {activeRecord.cropHistory && (
            <div style={{ marginTop: 10, paddingTop: 8, borderTop: "1px dashed rgba(16, 185, 129, 0.4)" }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: C.primary, marginBottom: 5 }}>
                📜 {lang === "te" ? "గత పంటల రికార్డులు (డేటా ఆధారంగా స్వయంచాలకంగా):" : lang === "hi" ? "रिकॉर्ड में दर्ज पिछली फसलें:" : "Recorded Previous Crops in Records:"}
              </div>
              <div style={{ display: "grid", gap: 4 }}>
                {activeRecord.cropHistory.map((h: any, idx: number) => (
                  <div key={idx} style={{ fontSize: 11.5, color: C.inkSoft }}>
                    • <strong>{L(h.season, lang)}:</strong> {L(h.cropName, lang)} ({h.variety}) — {lang === "te" ? "దిగుబడి" : lang === "hi" ? "उपज" : "Yield"}: <strong>{L(h.yield, lang)}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: C.inkSoft, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontSize: 13, fontWeight: 700 }}>
          <ArrowLeft size={16} /> {lang === "te" ? "పాస్‌బుక్ మార్చండి" : "Back / Change Passbook"}
        </button>
        <span style={{ fontSize: 11, background: C.leafLight, color: C.primary, fontWeight: 800, padding: "3px 8px", borderRadius: 6 }}>
          {lang === "te" ? "3వ లాగిన్ దశ: మొబైల్ OTP" : lang === "hi" ? "चरण 3: मोबाइल ओटीपी" : "3rd Step: Mobile OTP"}
        </span>
      </div>

      <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 4, textAlign: "center", color: C.ink }}>
        {lang === "te" ? "మొబైల్ లాగిన్ & OTP ధృవీకరణ" : lang === "hi" ? "मोबाइल लॉगिन एवं ओटीपी सत्यापन" : "Mobile Login & OTP Verification"}
      </div>
      <div style={{ fontSize: 13, color: C.inkSoft, textAlign: "center", marginBottom: 14 }}>
        {lang === "te"
          ? "భూమి పాస్‌బుక్‌లో నమోదైన ఫోన్ నంబర్‌కు OTP కోడ్ పంపబడింది:"
          : lang === "hi"
          ? "भूमि पासबुक में पंजीकृत मोबाइल नंबर पर ओटीपी भेजा गया है:"
          : "Verification code sent to registered number on Land Passbook:"}
      </div>

      {/* Locked Phone Number Card */}
      <div style={{ background: "#F0FDF4", border: "1.5px solid #10B981", borderRadius: 12, padding: "12px 14px", marginBottom: 16 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#065F46", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 5 }}>
          <span>🔒</span> {lang === "te" ? "భూమి పాస్‌బుక్ రిజిస్టర్డ్ మొబైల్ నంబర్ (లాక్ చేయబడింది)" : "Registered Land Passbook Mobile (Locked)"}
        </div>
        <div style={{ fontSize: 18, fontWeight: 800, color: "#064E3B", marginTop: 4, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span>+91 {phone}</span>
          <span style={{ fontSize: 11, background: "#10B981", color: "#fff", padding: "2px 8px", borderRadius: 6, fontWeight: 700 }}>
            ✓ {lang === "te" ? "ధృవీకరించబడింది" : "Verified"}
          </span>
        </div>
        <div style={{ fontSize: 12, color: "#047857", marginTop: 4 }}>
          {lang === "te" ? "పాస్‌బుక్ ID" : "Passbook"}: <strong>{passbookNo}</strong> • {farmerName}
        </div>
      </div>

      {/* ONLY OTP ENTER FIELD */}
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.ink, marginBottom: 8, textAlign: "center" }}>
          {lang === "te" ? "OTP కోడ్ నమోదు చేయండి" : lang === "hi" ? "ओटीपी कोड दर्ज करें" : "Enter OTP Code"}
        </label>
        <input
          type="text"
          inputMode="numeric"
          autoFocus
          maxLength={6}
          value={otp}
          placeholder="••••"
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, "").slice(0, 6);
            setOtp(val);
            setError("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleVerify();
          }}
          style={{
            width: "100%",
            boxSizing: "border-box",
            padding: "12px 16px",
            borderRadius: 12,
            border: `2px solid ${error ? C.danger : C.primary}`,
            fontSize: 24,
            fontWeight: 800,
            textAlign: "center",
            letterSpacing: 10,
            background: "#fff",
            outline: "none",
            color: C.ink,
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
          }}
        />
        {error && (
          <div style={{ color: C.danger, fontSize: 12.5, marginTop: 6, textAlign: "center" }}>
            {error}
          </div>
        )}
      </div>

      <PrimaryButton full disabled={verifying} onClick={handleVerify}>
        {verifying ? <Loader2 size={16} className="bhm-spin" /> : <Check size={16} />}
        {verifying
          ? (lang === "te" ? "ధృవీకరిస్తోంది..." : lang === "hi" ? "सत्यापित हो रहा है..." : "Verifying...")
          : (lang === "te" ? "OTP ధృవీకరించండి" : lang === "hi" ? "ओटीपी सत्यापित करें" : "Verify OTP")}
      </PrimaryButton>
    </div>
  );
}

const SOIL_OPTIONS = [
  { value: "Black soil (Regur)", key: "soil_black" },
  { value: "Red soil", key: "soil_red" },
  { value: "Alluvial soil", key: "soil_alluvial" },
  { value: "Sandy soil", key: "soil_sandy" },
  { value: "Loamy soil", key: "soil_loamy" },
  { value: "Clay soil", key: "soil_clay" },
  { value: "Laterite soil", key: "soil_laterite" },
];

const CROP_OPTIONS = [
  { value: "Cotton", key: "crop_cotton" },
  { value: "Chickpea", key: "crop_chickpea" },
  { value: "Paddy", key: "crop_paddy" },
  { value: "Maize", key: "crop_maize" },
  { value: "Groundnut", key: "crop_groundnut" },
  { value: "Red gram (Tur)", key: "crop_redgram" },
  { value: "Sugarcane", key: "crop_sugarcane" },
  { value: "Vegetables", key: "crop_vegetables" },
];

function FarmerDetailsStep({ onDone }) {
  const t = useT();
  const [name, setName] = useState("");
  const [farmSize, setFarmSize] = useState("");
  const [soilType, setSoilType] = useState(SOIL_OPTIONS[0].value);
  const [crops, setCrops] = useState([]);
  const [location, setLocation] = useState("");
  const [locationMeta, setLocationMeta] = useState<{ coordsText?: string; accuracy?: number; latitude?: number; longitude?: number } | null>(null);
  const [locStatus, setLocStatus] = useState("idle");
  const [locConfirmed, setLocConfirmed] = useState(false);
  const [editingLocation, setEditingLocation] = useState(false);
  const [error, setError] = useState("");

  const detectLocation = useCallback(async () => {
    setError("");
    setLocStatus("detecting");
    try {
      const res = await getPreciseLocation();
      setLocation(res.formatted);
      setLocationMeta({
        coordsText: res.coordsText,
        accuracy: res.accuracy,
        latitude: res.latitude,
        longitude: res.longitude,
      });
      setLocStatus("detected");
      setLocConfirmed(true); // AUTO-SELECTED IMMEDIATELY
    } catch (err: any) {
      if (err?.message === "unsupported") {
        setLocStatus("unsupported");
      } else if (err?.code === 1 /* PERMISSION_DENIED */) {
        setLocStatus("denied");
      } else {
        setLocStatus("failed");
      }
    }
  }, []);

  useEffect(() => { detectLocation(); }, [detectLocation]);

  const toggleCrop = (value) => {
    setCrops((c) => (c.includes(value) ? c.filter((x) => x !== value) : [...c, value]));
  };

  const canContinue = name.trim() && farmSize.trim() && crops.length > 0 && location.trim();

  const submit = () => {
    if (!name.trim()) { setError(t("enter_name_error")); return; }
    if (!farmSize.trim()) { setError(t("enter_farm_size_error")); return; }
    if (crops.length === 0) { setError(t("select_at_least_one_crop")); return; }
    if (!location.trim()) { setError(t("enter_location_error_details")); return; }
    setError("");
    onDone({
      name: name.trim(),
      farmSize: `${farmSize.trim()} acres`,
      soilType,
      crops,
      location: location.trim(),
      gpsCoords: locationMeta?.coordsText,
      gpsAccuracy: locationMeta?.accuracy,
    });
  };

  return (
    <div>
      <div style={{ fontWeight: 800, fontSize: 19, marginBottom: 6, textAlign: "center" }}>{t("farmer_details_title")}</div>
      <div style={{ fontSize: 13.5, color: C.inkSoft, textAlign: "center", marginBottom: 20 }}>{t("farmer_details_sub")}</div>

      <FieldRow label={t("full_name_label")}>
        <input style={inputStyle} placeholder={t("full_name_placeholder")} value={name} onChange={(e) => { setName(e.target.value); setError(""); }} />
      </FieldRow>
      <FieldRow label={t("farm_size_label")}>
        <input style={inputStyle} placeholder={t("farm_size_placeholder")} inputMode="decimal" value={farmSize} onChange={(e) => { setFarmSize(e.target.value.replace(/[^0-9.]/g, "")); setError(""); }} />
      </FieldRow>
      <FieldRow label={t("soil_type_select_label")}>
        <select style={inputStyle} value={soilType} onChange={(e) => setSoilType(e.target.value)}>
          {SOIL_OPTIONS.map((s) => <option key={s.value} value={s.value}>{t(s.key)}</option>)}
        </select>
      </FieldRow>
      <FieldRow label={t("select_crops_label")}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {CROP_OPTIONS.map((c) => (
            <SecondaryButton key={c.value} active={crops.includes(c.value)} onClick={() => { toggleCrop(c.value); setError(""); }} style={{ padding: "8px 12px" }}>
              {t(c.key)}
            </SecondaryButton>
          ))}
        </div>
      </FieldRow>

      <div style={{ borderTop: `1px dashed ${C.border}`, margin: "18px 0 14px" }} />
      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <MapPin size={16} color={C.leaf} />{t("location_section_title")}
        </div>
        {locationMeta?.accuracy && (
          <span style={{ fontSize: 11, background: C.leafLight, color: C.primary, padding: "2px 8px", borderRadius: 6, fontWeight: 700 }}>
            {t("gps_accuracy_label")?.replace("{acc}", String(locationMeta.accuracy)) || `±${locationMeta.accuracy}m`}
          </span>
        )}
      </div>

      {locStatus === "detecting" && (
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: C.sky, padding: 12, borderRadius: 10, fontSize: 13, color: C.inkSoft, marginBottom: 12 }}>
          <Loader2 size={16} className="bhm-spin" />{t("detecting_location")}
        </div>
      )}

      {(locStatus === "denied" || locStatus === "unsupported" || locStatus === "failed") && (
        <div>
          <div style={{ background: C.dangerLight, color: C.danger, padding: 10, borderRadius: 10, fontSize: 12.5, marginBottom: 10 }}>
            {locStatus === "unsupported" ? t("location_unsupported") : locStatus === "denied" ? t("location_permission_denied") : t("location_detect_failed")}
          </div>
          <input style={{ ...inputStyle, marginBottom: 10 }} placeholder={t("enter_location_manually")} value={location} onChange={(e) => { setLocation(e.target.value); setLocConfirmed(Boolean(e.target.value.trim())); }} />
          <div style={{ display: "flex", gap: 8 }}>
            <SecondaryButton onClick={detectLocation} style={{ flex: 1 }}><MapPin size={15} />{t("auto_detect_location_btn")}</SecondaryButton>
          </div>
        </div>
      )}

      {locStatus === "detected" && (
        <div style={{ background: C.leafLight, border: `1px solid ${C.leaf}`, borderRadius: 12, padding: 12, marginBottom: 4 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, color: C.primary }}>
              <CheckCircle2 size={15} color={C.primary} />
              {t("precise_location_detected")}
            </div>
            {locationMeta?.coordsText && (
              <span style={{ fontSize: 11, color: C.inkSoft }}>
                {locationMeta.coordsText}
              </span>
            )}
          </div>

          {editingLocation ? (
            <input autoFocus style={{ ...inputStyle, marginBottom: 8 }} value={location} onChange={(e) => { setLocation(e.target.value); setLocConfirmed(Boolean(e.target.value.trim())); }} />
          ) : (
            <div style={{ fontSize: 14.5, fontWeight: 700, color: C.ink, marginBottom: 8, lineHeight: 1.4 }}>{location}</div>
          )}

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <SecondaryButton onClick={() => setEditingLocation((v) => !v)} style={{ flex: 1, padding: "6px 10px", fontSize: 12 }}>
              {editingLocation ? t("confirm_location_btn") : t("edit_location_btn")}
            </SecondaryButton>
            <SecondaryButton onClick={detectLocation} style={{ flex: 1, padding: "6px 10px", fontSize: 12 }}>
              <MapPin size={14} />{t("refresh_location_btn")}
            </SecondaryButton>
          </div>
        </div>
      )}

      {error && <div style={{ color: C.danger, fontSize: 13, marginTop: 12 }}>{error}</div>}

      <div style={{ marginTop: 18 }}>
        <PrimaryButton full onClick={submit} disabled={!canContinue}>{t("continue")}<ChevronRight size={18} /></PrimaryButton>
      </div>
    </div>
  );
}

function LanguageStep({ lang, setLang, onNext }) {
  const t = useT();
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
        <span style={{ fontSize: 11, background: C.leafLight, color: C.primary, fontWeight: 800, padding: "3px 8px", borderRadius: 6 }}>
          {lang === "te" ? "1వ లాగిన్ దశ: భాషను ఎంచుకోండి" : lang === "hi" ? "चरण 1: भाषा चुनें" : "1st Step: Select Language"}
        </span>
      </div>
      <div style={{ fontWeight: 800, fontSize: 19, marginBottom: 6, textAlign: "center" }}>{t("choose_language")}</div>
      <div style={{ fontSize: 13.5, color: C.inkSoft, textAlign: "center", marginBottom: 22 }}>{t("choose_language_sub")}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 22 }}>
        {LANGUAGES.map((l) => (
          <button
            key={l.code}
            onClick={() => setLang(l.code)}
            style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "14px 16px", borderRadius: 12, cursor: "pointer",
              background: lang === l.code ? C.leafLight : "#fff",
              border: `1.5px solid ${lang === l.code ? C.leaf : C.border}`,
              fontSize: 16, fontWeight: 700, color: C.ink, textAlign: "left",
            }}
          >
            <span>{l.native}</span>
            {lang === l.code && <Check size={20} color={C.leaf} />}
          </button>
        ))}
      </div>
      <PrimaryButton full onClick={onNext}>{t("continue")}<ChevronRight size={18} /></PrimaryButton>
    </div>
  );
}

function PhoneStep({ phone, setPhone, onNext, onDone }) {
  const t = useT();
  const [error, setError] = useState("");
  const isValid = /^[6-9]\d{9}$/.test(phone);

  const handleChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(digits);
    if (error) setError("");
  };

  const submit = () => {
    if (!isValid) { setError(t("invalid_phone")); return; }
    onNext();
  };

  const handleGoogle = async () => {
    try {
      const res = await signInWithPopup(auth, googleProvider);
      const user = res.user;
      onDone(user.phoneNumber || "9876543210", {
        name: user.displayName || "Farmer Ramesh",
        location: "Warangal, Telangana",
        farmSize: "3.5 acres",
        soilType: "Black soil (Regur)",
        crops: ["Cotton", "Chickpea"],
        language: "Telugu"
      });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div>
      <div style={{ fontWeight: 800, fontSize: 19, marginBottom: 6, textAlign: "center" }}>{t("enter_phone")}</div>
      <div style={{ fontSize: 13.5, color: C.inkSoft, textAlign: "center", marginBottom: 20 }}>{t("enter_phone_sub")}</div>
      
      <SecondaryButton full onClick={handleGoogle} style={{ marginBottom: 16, borderColor: C.primary, color: C.primary, fontWeight: 700 }}>
        <Globe size={18} /> {t("google_signin")}
      </SecondaryButton>

      <div style={{ display: "flex", alignItems: "center", border: `1.5px solid ${error ? C.danger : C.border}`, borderRadius: 12, overflow: "hidden", marginBottom: 8 }}>
        <div style={{ padding: "14px 12px", background: C.sky, fontWeight: 700, fontSize: 15, color: C.inkSoft, borderRight: `1.5px solid ${C.border}` }}>+91</div>
        <input
          autoFocus
          inputMode="numeric"
          value={phone}
          onChange={handleChange}
          onKeyDown={(e) => { if (e.key === "Enter" && isValid) submit(); }}
          placeholder={t("phone_placeholder")}
          style={{ flex: 1, padding: "14px 12px", border: "none", outline: "none", fontSize: 16, letterSpacing: 1 }}
        />
      </div>
      {error && <div style={{ color: C.danger, fontSize: 13, marginBottom: 12 }}>{error}</div>}
      <div style={{ marginTop: 16 }}>
        <PrimaryButton full disabled={!isValid} onClick={submit}>{t("get_otp")}<ChevronRight size={18} /></PrimaryButton>
      </div>
    </div>
  );
}

function OtpStep({ phone, onBack, onVerified }) {
  const t = useT();
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [seconds, setSeconds] = useState(30);
  const inputsRef = useRef([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  useEffect(() => {
    if (inputsRef.current[0]) inputsRef.current[0].focus();
  }, []);

  const verify = useCallback((code) => {
    setVerifying(true);
    setError("");
    setTimeout(() => {
      if (code.length === 6) {
        setVerifying(false);
        onVerified();
      } else {
        setVerifying(false);
        setError(t("invalid_otp"));
      }
    }, 50);
  }, [onVerified, t]);

  const handleDigit = (idx, val) => {
    const clean = val.replace(/\D/g, "");
    if (!clean) {
      const next = [...digits]; next[idx] = ""; setDigits(next);
      return;
    }
    const chars = clean.split("");
    const next = [...digits];
    let cursor = idx;
    for (const ch of chars) {
      if (cursor > 5) break;
      next[cursor] = ch;
      cursor++;
    }
    setDigits(next);
    const filled = next.join("");
    if (cursor <= 5 && inputsRef.current[cursor]) {
      inputsRef.current[cursor].focus();
    }
    if (next.join("").length === 6 && next.every((d) => d !== "")) {
      verify(next.join(""));
    }
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      inputsRef.current[idx - 1].focus();
    }
  };

  const resend = () => { setSeconds(30); setDigits(["", "", "", "", "", ""]); setError(""); inputsRef.current[0] && inputsRef.current[0].focus(); };

  return (
    <div>
      <div style={{ fontWeight: 800, fontSize: 19, marginBottom: 6, textAlign: "center" }}>{t("enter_otp")}</div>
      <div style={{ fontSize: 13.5, color: C.inkSoft, textAlign: "center", marginBottom: 4 }}>{t("enter_otp_sub")} +91 {phone}</div>
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: C.leaf, fontWeight: 700, fontSize: 12.5, cursor: "pointer", padding: 0 }}>{t("change_number")}</button>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 12 }}>
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => (inputsRef.current[i] = el)}
            value={d}
            inputMode="numeric"
            maxLength={6}
            onChange={(e) => handleDigit(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            style={{
              width: 42, height: 50, textAlign: "center", fontSize: 20, fontWeight: 800,
              borderRadius: 10, border: `1.5px solid ${error ? C.danger : C.border}`, outline: "none",
              background: d ? C.leafLight : "#fff", color: C.ink,
            }}
          />
        ))}
      </div>

      {verifying && <div style={{ textAlign: "center", fontSize: 13, color: C.inkSoft, marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}><Loader2 size={15} className="bhm-spin" />{t("verifying")}</div>}
      {error && <div style={{ textAlign: "center", color: C.danger, fontSize: 13, marginBottom: 10 }}>{error}</div>}

      <div style={{ textAlign: "center", fontSize: 12, color: C.inkSoft, marginBottom: 18 }}>{t("demo_otp_hint")}</div>

      <div style={{ textAlign: "center" }}>
        {seconds > 0 ? (
          <span style={{ fontSize: 13, color: C.inkSoft }}>{t("resend_in")} 0:{seconds < 10 ? "0" + seconds : seconds}</span>
        ) : (
          <button onClick={resend} style={{ background: "none", border: "none", color: C.leaf, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>{t("resend_otp")}</button>
        )}
      </div>
      <style>{`@keyframes bhm-spin-kf { to { transform: rotate(360deg); } } .bhm-spin { animation: bhm-spin-kf 0.8s linear infinite; }`}</style>
    </div>
  );
}

function safeLocalGet(key) {
  try { return window.localStorage.getItem(key); } catch (e) { return null; }
}
function safeLocalSet(key, val) {
  try { window.localStorage.setItem(key, val); } catch (e) {}
}

export default function App() {
  const [lang, setLangState] = useState(() => safeLocalGet("bhm_lang") || "en");
  const [auth, setAuth] = useState(() => {
    const isExplicitlyLoggedOut = safeLocalGet("bhm_loggedIn") === "0";
    return {
      loggedIn: !isExplicitlyLoggedOut,
      phone: safeLocalGet("bhm_phone") || "+91 98480 12345",
    };
  });

  const setLang = (code) => {
    setLangState(code);
    safeLocalSet("bhm_lang", code);
  };

  const t = useCallback((key) => getTranslation(lang, key), [lang]);

  const [savedProfile, setSavedProfile] = useState(() => {
    const raw = safeLocalGet("bhm_profile");
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  });

  const completeLogin = (phone, details) => {
    safeLocalSet("bhm_loggedIn", "1");
    safeLocalSet("bhm_phone", phone);
    if (details) {
      safeLocalSet("bhm_profile", JSON.stringify(details));
      setSavedProfile(details);
    }
    setAuth({ loggedIn: true, phone });
  };

  const langMeta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  if (!auth.loggedIn) {
    return (
      <LangContext.Provider value={{ lang, t }}>
        <AuthFlow lang={lang} setLang={setLang} onDone={completeLogin} />
      </LangContext.Provider>
    );
  }

  return (
    <LangContext.Provider value={{ lang, t }}>
      <BhumitraMain lang={lang} setLang={setLang} langMeta={langMeta} phone={auth.phone} initialProfile={savedProfile} />
    </LangContext.Provider>
  );
}

function BhumitraMain({ lang, setLang, langMeta, initialProfile }) {
  const t = useT();
  const [history, setHistory] = useState(["home"]);
  const screen = history[history.length - 1];
  const go = (s) => setHistory((h) => [...h, s]);
  const goReplace = (s) => setHistory((h) => [...h.slice(0, -1), s]);
  const back = () => setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));
  const goHome = () => setHistory(["home"]);

  const [toast, setToast] = useState("");
  const notify = (msg) => setToast(msg);

  const [profile, setProfile] = useState(() => {
    const defaultData = {
      ...DEFAULT_FARMER_PROFILE,
      name: lang === "te" ? "రమేష్ నాయక్" : lang === "hi" ? "रमेश नायक" : "Ramesh Naik",
      language: langMeta.native,
    };
    const p = initialProfile || defaultData;
    if (!p.passbookId) p.passbookId = "PB-TS-89421";
    if (!p.surveyNo) p.surveyNo = "Survey #14/2";
    if (!p.khataNo) p.khataNo = "Khata #428";
    if (!p.village) p.village = "Hanamkonda Rural";
    if (!p.soilHealth) p.soilHealth = OFFICIAL_LAND_RECORDS[0].soilHealth;
    if (!p.seedType) p.seedType = OFFICIAL_LAND_RECORDS[0].seedType;
    if (!p.cropGrowth) p.cropGrowth = OFFICIAL_LAND_RECORDS[0].cropGrowth;
    if (!p.eligibleSchemes || p.eligibleSchemes.length === 0) p.eligibleSchemes = OFFICIAL_LAND_RECORDS[0].eligibleSchemes;
    if (!p.cropHistory || p.cropHistory.length === 0) p.cropHistory = OFFICIAL_LAND_RECORDS[0].cropHistory;
    if (!p.landPassbook) {
      p.landPassbook = {
        passbookId: p.passbookId || "PB-TS-89421",
        surveyNo: p.surveyNo || "Survey #14/2",
        khataNo: p.khataNo || "Khata #428",
        area: p.farmSize || "3.5 acres",
        owner: p.name,
        village: p.village || "Hanamkonda Rural",
        regDate: "14-Aug-2021",
      };
    }
    p.aadhaarVerified = true;
    if (!p.cattleStatus) {
      p.cattleStatus = "have";
      p.cattleCategories = ["cow", "sheep"];
    }
    return p;
  });

  useEffect(() => {
    setProfile((p) => ({ ...p, language: langMeta.native }));
  }, [langMeta]);

  useEffect(() => {
    // Non-blocking deferred geolocation check after UI paints
    const timer = setTimeout(() => {
      if ("geolocation" in navigator && (!profile.gpsCoords || profile.location === "Warangal, Telangana")) {
        getPreciseLocation()
          .then((loc) => {
            setProfile((p) => {
              if (!p.gpsCoords || p.location === "Warangal, Telangana") {
                const updated = {
                  ...p,
                  location: loc.formatted,
                  gpsCoords: loc.coordsText,
                  gpsAccuracy: loc.accuracy,
                };
                safeLocalSet("bhm_profile", JSON.stringify(updated));
                return updated;
              }
              return p;
            });
          })
          .catch(() => {});
      }
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const [notifications, setNotifications] = useState([
    { id: uid(), text: t("notif_weather_alert"), time: t("time_1h_ago"), read: false, kind: "alert" },
    { id: uid(), text: t("notif_fert_reminder"), time: t("time_6h_ago"), read: false, kind: "task" },
  ]);
  const pushNotification = (text, kind = "info") =>
    setNotifications((n) => [{ id: uid(), text, time: t("just_now"), read: false, kind }, ...n]);
  const fillTemplate = (str, params) => Object.keys(params).reduce((s, k) => s.replace(`{${k}}`, params[k]), str);

  const [equipmentBookings, setEquipmentBookings] = useState(() => {
    const raw = safeLocalGet("bhm_equipment_bookings");
    if (!raw) return [];
    try { return JSON.parse(raw); } catch { return []; }
  });
  const [expertBookings, setExpertBookings] = useState(() => {
    const raw = safeLocalGet("bhm_expert_bookings");
    if (!raw) return [];
    try { return JSON.parse(raw); } catch { return []; }
  });
  const [cropPlans, setCropPlans] = useState(() => {
    const raw = safeLocalGet("bhm_crop_plans");
    if (!raw) return [];
    try { return JSON.parse(raw); } catch { return []; }
  });
  const [fertilizerRecs, setFertilizerRecs] = useState(() => {
    const raw = safeLocalGet("bhm_fertilizer_recs");
    if (!raw) return [];
    try { return JSON.parse(raw); } catch { return []; }
  });
  const [schemeApps, setSchemeApps] = useState(() => {
    const raw = safeLocalGet("bhm_scheme_apps");
    if (!raw) return [];
    try { return JSON.parse(raw); } catch { return []; }
  });
  const [communityPosts, setCommunityPosts] = useState(() => {
    const raw = safeLocalGet("bhm_community_posts");
    if (!raw) return INITIAL_POSTS;
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_POSTS;
    } catch {
      return INITIAL_POSTS;
    }
  });
  const [marketBookings, setMarketBookings] = useState(() => {
    const raw = safeLocalGet("bhm_market_bookings");
    if (!raw) return [];
    try { return JSON.parse(raw); } catch { return []; }
  });
  const [cropListings, setCropListings] = useState(() => {
    const raw = safeLocalGet("bhm_crop_listings");
    if (!raw) return [];
    try { return JSON.parse(raw); } catch { return []; }
  });

  useEffect(() => { safeLocalSet("bhm_expert_bookings", JSON.stringify(expertBookings)); }, [expertBookings]);
  useEffect(() => { safeLocalSet("bhm_crop_plans", JSON.stringify(cropPlans)); }, [cropPlans]);
  useEffect(() => { safeLocalSet("bhm_fertilizer_recs", JSON.stringify(fertilizerRecs)); }, [fertilizerRecs]);
  useEffect(() => { safeLocalSet("bhm_scheme_apps", JSON.stringify(schemeApps)); }, [schemeApps]);
  useEffect(() => { safeLocalSet("bhm_community_posts", JSON.stringify(communityPosts)); }, [communityPosts]);
  useEffect(() => { safeLocalSet("bhm_market_bookings", JSON.stringify(marketBookings)); }, [marketBookings]);
  useEffect(() => { safeLocalSet("bhm_crop_listings", JSON.stringify(cropListings)); }, [cropListings]);

  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [selectedTool, setSelectedTool] = useState(null);
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [equipmentFilter, setEquipmentFilter] = useState("All");
  const [toolFilter, setToolFilter] = useState("All");
  const [equipmentTab, setEquipmentTab] = useState<"machinery" | "tools">("machinery");
  const [selectedCrop, setSelectedCrop] = useState(profile?.crops?.[0] ? getCropExtendedData(profile.crops[0]).key : "cotton");
  const [selectedMarket, setSelectedMarket] = useState(null);

  // Sync selectedCrop ONLY when profile.crops is updated by user in profile screen
  const prevProfileCropsKeyRef = useRef<string>(
    (profile?.crops || []).map((c: string) => getCropExtendedData(c).key).sort().join(",")
  );
  useEffect(() => {
    const currentCropsKey = (profile?.crops || []).map((c: string) => getCropExtendedData(c).key).sort().join(",");
    if (prevProfileCropsKeyRef.current !== currentCropsKey) {
      prevProfileCropsKeyRef.current = currentCropsKey;
      if (profile?.crops && profile.crops.length > 0) {
        const firstCropKey = getCropExtendedData(profile.crops[0]).key;
        setSelectedCrop(firstCropKey);
      }
    }
  }, [profile?.crops]);

  /* ---------- Voice assistant ---------- */
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [assistantReply, setAssistantReply] = useState("");
  const [assistantThinking, setAssistantThinking] = useState(false);
  const [assistantPhoto, setAssistantPhoto] = useState(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [micError, setMicError] = useState("");
  const [showTextFallback, setShowTextFallback] = useState(false);
  const recognitionRef = useRef(null);

  const speak = (text) => {
    speakFarmerText(text, lang, "main-assistant");
  };

  const INTENT_REPLY_KEYS = {
    equipment: "reply_equipment", crop: "reply_crop", pest: "reply_pest",
    fertilizer: "reply_fertilizer", schemes: "reply_schemes", experts: "reply_experts", community: "reply_community",
    market: "reply_market",
  };

  const routeIntent = async (text) => {
    const trimmed = String(text || "").trim();
    if (!trimmed) return;

    setAssistantThinking(true);
    setAssistantReply("");
    setAssistantPhoto(null);

    // Try broken-word / phonetic regional NLP router first
    let nlpMatchedScreen: string | null = null;
    try {
      const nlpRes = await fetch("/api/nlp/intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed, lang }),
      });
      if (nlpRes.ok) {
        const nlpData = await nlpRes.json();
        if (nlpData?.success && nlpData?.targetScreen) {
          nlpMatchedScreen = nlpData.targetScreen;
          if (nlpData.cropKey) {
            setSelectedCrop(nlpData.cropKey);
          }
          if (TOPIC_PHOTOS[nlpData.targetScreen]) {
            setAssistantPhoto(PHOTOS[TOPIC_PHOTOS[nlpData.targetScreen]] || null);
          }
          if (nlpData.action === "navigate" && nlpData.targetScreen !== "home") {
            const navMsg =
              nlpData.localizedFeedback ||
              (INTENT_REPLY_KEYS[nlpData.targetScreen] ? t(INTENT_REPLY_KEYS[nlpData.targetScreen]) : trimmed);
            setAssistantReply(navMsg);
            speak(navMsg);
            setAssistantThinking(false);
            setTimeout(() => go(nlpData.targetScreen), 650);
            return;
          }
        }
      }
    } catch {
      // Proceed to full Gemini assistant below
    }

    const lower = trimmed.toLowerCase();
    const match = INTENTS.find((i) => i.keys.some((k) => lower.includes(k.toLowerCase())));
    const openWords = OPEN_WORDS[lang] || OPEN_WORDS.en;
    const wantsToOpen = openWords.some((w) => lower.includes(w.toLowerCase()));

    if (match && wantsToOpen) {
      const reply = t(INTENT_REPLY_KEYS[match.screen]);
      setAssistantPhoto(null);
      setAssistantReply(reply);
      speak(reply);
      setAssistantThinking(false);
      setTimeout(() => go(match.screen), 650);
      return;
    }

    const photoScreen = nlpMatchedScreen || match?.screen;
    setAssistantPhoto(photoScreen && TOPIC_PHOTOS[photoScreen] ? PHOTOS[TOPIC_PHOTOS[photoScreen]] : null);
    try {
      const answer = await askBhumitraAI(
        `You are Bhumitra, a warm, patient AI farming companion speaking to a smallholder Indian farmer near ${profile.location}. Understand broken regional words, typos, and Tenglish/Hinglish terms. Farmer profile: grows ${profile.crops.join(", ")}; soil type ${profile.soilType}; farm size ${profile.farmSize}. Reply ONLY in ${LANG_NAMES[lang] || "English"}, in short, very simple sentences under 70 words total.`,
        [{ type: "text", text: trimmed }],
        lang
      );
      setAssistantReply(answer);
      speak(answer);
    } catch (err: any) {
      const reply = err?.message || t("ai_service_error");
      setAssistantReply(reply);
    }
    setAssistantThinking(false);
  };

  const startListening = () => {
    setMicError("");
    setTranscript("");
    setAssistantReply("");
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setShowTextFallback(true);
      return;
    }
    try {
      const rec = new SR();
      recognitionRef.current = rec;
      rec.lang = langMeta.speech;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.onstart = () => setListening(true);
      rec.onresult = (e) => {
        const result = e.results[e.results.length - 1];
        const text = result[0].transcript;
        setTranscript(text);
        if (result.isFinal) {
          routeIntent(text);
        }
      };
      rec.onerror = () => {
        setListening(false);
        setMicError(t("mic_error"));
        setShowTextFallback(true);
      };
      rec.onend = () => setListening(false);
      rec.start();
    } catch (e) {
      setShowTextFallback(true);
    }
  };

  const submitTextCommand = (text) => {
    if (!text.trim()) return;
    setTranscript(text);
    setShowTextFallback(false);
    routeIntent(text);
  };

  const createEquipmentBooking = (booking) => {
    const id = "BHM" + Math.floor(100000 + Math.random() * 900000);
    const full = { ...booking, id, status: "Upcoming" };
    setEquipmentBookings((b) => {
      const updated = [full, ...b];
      safeLocalSet("bhm_equipment_bookings", JSON.stringify(updated));
      return updated;
    });
    pushNotification(fillTemplate(t("notif_booking_confirmed_tpl"), { equipment: booking.equipmentName, date: dateLabel(booking.date, t) }), "booking");
    return full;
  };

  const createExpertBooking = (booking) => {
    const id = "EXP" + Math.floor(100000 + Math.random() * 900000);
    const full = { ...booking, id, status: "Upcoming" };
    setExpertBookings((b) => [full, ...b]);
    pushNotification(fillTemplate(t("notif_consultation_booked_tpl"), { expert: booking.expertName, date: dateLabel(booking.date, t) }), "booking");
    return full;
  };

  const createMarketBooking = (booking) => {
    const id = "MKT" + Math.floor(100000 + Math.random() * 900000);
    const full = { ...booking, id, status: "Upcoming" };
    setMarketBookings((b) => [full, ...b]);
    pushNotification(
      booking.type === "pickup"
        ? fillTemplate(t("notif_pickup_requested_tpl"), { qty: booking.qty, crop: booking.cropName, date: dateLabel(booking.date, t) })
        : fillTemplate(t("notif_visit_booked_tpl"), { market: booking.marketName, date: dateLabel(booking.date, t) }),
      "booking"
    );
    return full;
  };

  const createCropListing = (listing) => {
    const id = "LST" + Math.floor(100000 + Math.random() * 900000);
    const full = { ...listing, id, status: "Active" };
    setCropListings((l) => [full, ...l]);
    pushNotification(fillTemplate(t("notif_listing_created_tpl"), { qty: listing.qty, crop: listing.cropName, price: inr(listing.price) }), "booking");
    return full;
  };

  const showCattle = profile?.cattleStatus !== "not_interested";

  const NAV = [
    { key: "home", label: t("nav_home"), icon: Home },
    { key: "crop", label: t("nav_farm"), icon: Sprout },
    { key: "pest", label: t("title_pest") || (lang === "te" ? "పురుగుల స్కానర్" : lang === "hi" ? "कीट व रोग जांच" : "Pest Scanner"), icon: Bug },
    { key: "market", label: t("title_market") || (lang === "te" ? "మార్కెట్ ధరలు" : lang === "hi" ? "मंडी भाव" : "Mandi Market"), icon: Store },
    { key: "fertilizer", label: t("f_fertilizer") || (lang === "te" ? "ఎరువుల హబ్" : lang === "hi" ? "उर्वरक हब" : "Fertilizers"), icon: FlaskConical },
    { key: "equipment", label: t("nav_rent"), icon: Tractor },
    ...(showCattle ? [{ key: "cattle", label: t("f_cattle") || (lang === "te" ? "పశు సంరక్షణ" : lang === "hi" ? "पशुपालन" : "Cattle & Livestock"), icon: HeartHandshake }] : []),
    { key: "experts", label: t("title_experts") || (lang === "te" ? "నిపుణుల సలహా" : lang === "hi" ? "कृषि विशेषज्ञ" : "Agri Experts"), icon: Stethoscope },
    { key: "finance", label: t("title_finance") || (lang === "te" ? "వ్యవసాయ రుణాలు" : lang === "hi" ? "कृषि वित्त" : "Agri Finance"), icon: Landmark },
    { key: "soil", label: t("title_soil") || (lang === "te" ? "భూసార పరీక్ష" : lang === "hi" ? "मृदा परीक्षण" : "Soil Labs"), icon: FlaskConical },
    { key: "schemes", label: t("title_schemes") || (lang === "te" ? "ప్రభుత్వ పథకాలు" : lang === "hi" ? "सरकारी योजनाएं" : "Govt Schemes"), icon: Award },
    { key: "community", label: t("nav_community"), icon: Users },
    { key: "assistant", label: t("nav_assistant"), icon: Bot },
    { key: "profile", label: t("nav_profile"), icon: User },
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [showLiveVoice, setShowLiveVoice] = useState(false);
  const [showMaps, setShowMaps] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [showLoginCattleModal, setShowLoginCattleModal] = useState(() => {
    return !profile?.cattlePreferenceAsked;
  });

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener("gmp-quota-exceeded", onQuotaExceeded);
    return () => window.removeEventListener("gmp-quota-exceeded", onQuotaExceeded);
  }, []);

  const screenProps = {
    profile, setProfile, notify, pushNotification, go, back, goHome, goReplace,
    equipmentBookings, expertBookings, cropPlans, setCropPlans,
    fertilizerRecs, setFertilizerRecs, schemeApps, setSchemeApps,
    communityPosts, setCommunityPosts,
    marketBookings, cropListings, createMarketBooking, createCropListing,
    selectedCrop, setSelectedCrop, onSelectCrop: setSelectedCrop, selectedMarket, setSelectedMarket,
    selectedEquipment, setSelectedEquipment,
    selectedTool, setSelectedTool,
    selectedExpert, setSelectedExpert,
    selectedScheme, setSelectedScheme,
    equipmentFilter, setEquipmentFilter,
    toolFilter, setToolFilter,
    equipmentTab, setEquipmentTab,
    createEquipmentBooking, createExpertBooking,
    notifications, setNotifications, unreadCount,
    listening, startListening, transcript, assistantReply, assistantThinking, assistantPhoto,
    showTextFallback, setShowTextFallback, submitTextCommand, micError,
    speak, lang, setLang,
    onBack: back,
    onOpenLiveVoice: () => setShowLiveVoice(true),
    onOpenMaps: () => setShowMaps(true),
    ALL_CROPS_CATALOG,
    CropListSelectorModal,
    formatHistorySeason,
    formatHistoryCropName,
    formatHistoryYield,
    formatHistorySoilHealth,
    dateLabel,
    statusLabel,
    getCropLabel,
    safeLocalSet,
  };

  let body = null;
  switch (screen) {
    case "home": body = <HomeScreen {...screenProps} />; break;
    case "assistant": body = <BhumitraAIAssistant {...screenProps} onBack={() => go("home")} />; break;
    case "crop": body = <CropDetailHub {...screenProps} />; break;
    case "pest": body = <PestDetectionScreen {...screenProps} />; break;
    case "fertilizer": body = <FertilizerScreen {...screenProps} />; break;
    case "cattle": body = <CattleHubSection onBack={() => go("home")} profile={profile} setProfile={setProfile} notify={notify} pushNotification={pushNotification} go={go} />; break;
    case "experts": body = <ExpertsScreen {...screenProps} />; break;
    case "expertBooking": body = <ExpertBookingScreen {...screenProps} />; break;
    case "rent":
    case "equipment": body = <EquipmentListScreen {...screenProps} />; break;
    case "equipmentDetail": body = <EquipmentDetailScreen {...screenProps} />; break;
    case "equipmentBooking": body = <EquipmentBookingScreen {...screenProps} />; break;
    case "toolDetail": body = <ToolDetailScreen {...screenProps} />; break;
    case "toolBooking": body = <ToolBookingScreen {...screenProps} />; break;
    case "myRentals": body = <MyRentalsScreen {...screenProps} />; break;
    case "market": body = <MarketScreen {...screenProps} />; break;
    case "marketDetail": body = <MarketDetailScreen {...screenProps} />; break;
    case "marketSlot": body = <MarketSlotBookingScreen {...screenProps} />; break;
    case "marketPickup": body = <MarketPickupScreen {...screenProps} />; break;
    case "marketSell": body = <MarketSellPeerScreen {...screenProps} />; break;
    case "myMarket": body = <MyMarketScreen {...screenProps} />; break;
    case "community": body = <CommunityScreen {...screenProps} />; break;
    case "schemes": body = <SchemesScreen {...screenProps} />; break;
    case "schemeDetail": body = <SchemeDetailScreen {...screenProps} />; break;
    case "finance": body = <AgriFinanceSection onBack={() => go("home")} lang={lang} farmerProfile={profile} />; break;
    case "soil": body = <SoilTestingSection onBack={() => go("home")} lang={lang} farmerProfile={profile} />; break;
    case "notifications": body = <NotificationsScreen {...screenProps} />; break;
    case "profile": body = <ProfileScreen {...screenProps} />; break;
    default: body = <HomeScreen {...screenProps} />;
  }

  return (
    <div
      className="bhm-ambient-backdrop"
      style={{
        fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif",
        minHeight: "100vh",
        height: "100vh",
        width: "100%",
        color: C.ink,
        display: "flex",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Mobile Top Header (visible on < md) */}
      <div className="md:hidden fixed top-0 inset-x-0 h-14 bg-white border-b border-[#E2DFD5] z-40 px-3 flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={() => setMobileSidebarOpen(true)}
            aria-label="Open Navigation Menu"
            className="w-10 h-10 rounded-lg bg-[#F5F3EC] border border-[#E2DFD5] flex items-center justify-center text-[#18221B] cursor-pointer flex-shrink-0"
          >
            <Menu size={20} />
          </button>
          <BhumitraLogo size={28} withText appName={t("appName")} textColor={C.primary} subtextColor={C.inkSoft} />
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          {/* Mobile Language Switcher */}
          <div className="flex items-center gap-0.5 bg-[#F5F3EC] p-0.5 rounded-lg border border-[#E2DFD5]">
            {[
              { id: "en", label: "EN" },
              { id: "te", label: "తె" },
              { id: "hi", label: "हि" },
            ].map((l) => (
              <button
                key={l.id}
                onClick={() => {
                  setLang(l.id);
                  safeLocalSet("bhm_lang", l.id);
                }}
                className={`px-2 py-1 text-[11px] font-bold rounded cursor-pointer ${
                  lang === l.id ? "bg-[#143D2B] text-white" : "text-[#566358] hover:text-[#18221B]"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Kisan Helpline */}
          <button
            onClick={() => setHelpOpen(true)}
            aria-label={t("help_fab_label") || "Kisan Helpline"}
            className="w-9 h-9 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] flex items-center justify-center cursor-pointer"
          >
            <Phone size={15} />
          </button>

          {/* Notifications on Mobile */}
          <button
            onClick={() => go("notifications")}
            aria-label="Notifications"
            className="relative w-9 h-9 rounded-lg bg-[#F5F3EC] border border-[#E2DFD5] text-[#143D2B] flex items-center justify-center cursor-pointer"
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#B91C1C] rounded-full ring-2 ring-white" />
            )}
          </button>

          {/* Live Voice AI Button on Mobile */}
          <button
            onClick={() => setShowLiveVoice(true)}
            aria-label="Live Voice AI"
            className="w-9 h-9 rounded-lg bg-[#C86D14] text-white flex items-center justify-center font-bold cursor-pointer"
          >
            <Mic size={16} />
          </button>
        </div>
      </div>

      {/* Mobile Backdrop Overlay when sidebar drawer is open */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-stone-950/55 z-50 md:hidden transition-opacity"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Responsive Sidebar (fixed on desktop, slide-out drawer on mobile) */}
      <div
        className={`bhm-sidebar flex flex-col z-50 transition-all duration-300 ${
          mobileSidebarOpen
            ? "fixed inset-y-0 left-0 w-72 shadow-2xl flex"
            : "hidden md:flex md:w-64 md:relative"
        }`}
        style={{
          background: C.primary,
          color: "#fff",
          padding: "16px 12px",
          flexShrink: 0,
          borderRight: `1px solid ${C.primary2}`,
          gap: 10,
          overflowY: "auto",
        }}
      >
        {/* Brand Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 4px 12px", borderBottom: "1px solid rgba(255,255,255,0.14)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <BhumitraLogo size={36} />
            <div className="bhm-sidebar-label">
              <div style={{ fontWeight: 800, fontSize: 16, color: "#FFFFFF", letterSpacing: -0.2, lineHeight: 1.15 }}>
                {t("appName")}
              </div>
              <div style={{ fontSize: 11, color: "rgba(255, 255, 255, 0.78)", fontWeight: 500, marginTop: 2 }}>
                {lang === "te" ? "రైతు డిజిటల్ మిత్ర" : lang === "hi" ? "किसान डिजिटल मित्र" : "AI Farming Companion"}
              </div>
            </div>
          </div>
          {mobileSidebarOpen && (
            <button
              onClick={() => setMobileSidebarOpen(false)}
              aria-label="Close Menu"
              className="md:hidden w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center text-white cursor-pointer"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Sidebar Language Switcher */}
        <div className="bhm-sidebar-lang" style={{ display: "flex", gap: 4, background: "rgba(0,0,0,0.22)", padding: 4, borderRadius: 10 }}>
          {[
            { id: "en", label: "EN" },
            { id: "te", label: "తెలుగు" },
            { id: "hi", label: "हिंदी" },
          ].map((l) => (
            <button
              key={l.id}
              onClick={() => {
                setLang(l.id);
                safeLocalSet("bhm_lang", l.id);
              }}
              style={{
                flex: 1,
                padding: "7px 4px",
                minHeight: 36,
                borderRadius: 7,
                border: "none",
                background: lang === l.id ? C.accent : "transparent",
                color: "#fff",
                fontSize: 12,
                fontWeight: lang === l.id ? 800 : 600,
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Sidebar Farmer Profile Mini-card */}
        <div className="bhm-sidebar-profile" style={{ background: "rgba(255,255,255,0.08)", borderRadius: 12, padding: "9px 10px", border: "1px solid rgba(255,255,255,0.12)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: C.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13, flexShrink: 0 }}>
              {profile.name.split(" ").map((w: string) => w[0]).slice(0, 2).join("")}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 800, fontSize: 13, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {profile.name}
              </div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.78)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                📍 {formatLocation(profile.location, lang)}
              </div>
            </div>
          </div>
          <div style={{ marginTop: 6, display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11, background: "rgba(0,0,0,0.22)", padding: "4px 7px", borderRadius: 6 }}>
            <span style={{ color: "rgba(255,255,255,0.72)" }}>{lang === "te" ? "పంట:" : lang === "hi" ? "फसल:" : "Crop:"}</span>
            <span style={{ fontWeight: 800, color: "#FDE047" }}>{getCropLabel(selectedCrop || (profile.crops && profile.crops[0]) || "Cotton", lang)}</span>
          </div>
        </div>

        {/* Sidebar Navigation Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
          {NAV.map((n) => {
            const isActive = screen === n.key;
            return (
              <button
                key={n.key}
                onClick={() => {
                  setHistory([n.key]);
                  setMobileSidebarOpen(false);
                }}
                className="bhm-sidebar-item"
                title={n.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  width: "100%",
                  padding: "9px 12px",
                  minHeight: 40,
                  borderRadius: 8,
                  background: isActive ? "rgba(200, 109, 20, 0.22)" : "transparent",
                  borderLeft: isActive ? `3.5px solid ${C.accent}` : "3.5px solid transparent",
                  borderTop: "none",
                  borderBottom: "none",
                  borderRight: "none",
                  color: isActive ? "#FFFFFF" : "rgba(255, 255, 255, 0.86)",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: isActive ? 800 : 500,
                  textAlign: "left",
                  transition: "background 0.15s ease",
                }}
              >
                <n.icon size={18} style={{ flexShrink: 0, color: isActive ? "#FDE047" : "rgba(255,255,255,0.85)" }} />
                <span className="bhm-sidebar-label" style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {n.label}
                </span>
                {n.key === "home" && unreadCount > 0 && (
                  <span style={{ marginLeft: "auto", background: C.accent, color: "#fff", borderRadius: 6, fontSize: 10.5, padding: "1px 6px", fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer Actions: Helpline + Live Voice AI */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: "auto", paddingTop: 8, borderTop: "1px solid rgba(255,255,255,0.14)" }}>
          <button
            onClick={() => {
              setHelpOpen(true);
              setMobileSidebarOpen(false);
            }}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              width: "100%",
              padding: "9px 10px",
              minHeight: 40,
              borderRadius: 8,
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.22)",
              color: "#fff",
              cursor: "pointer",
              fontSize: 12.5,
              fontWeight: 700,
            }}
          >
            <Phone size={15} />
            <span className="bhm-sidebar-label">{t("help_fab_label") || "Kisan Helpline"}</span>
          </button>

          <button
            onClick={() => {
              setShowLiveVoice(true);
              setMobileSidebarOpen(false);
            }}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              width: "100%",
              padding: "10px",
              minHeight: 44,
              borderRadius: 8,
              background: C.accent,
              border: "none",
              color: "#fff",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 800,
            }}
          >
            <Mic size={17} />
            <span className="bhm-sidebar-label">{lang === "te" ? "లైవ్ వాయిస్ AI" : lang === "hi" ? "लाइव वॉयस AI" : "Live Voice AI"}</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div
        id="main-content-scroll"
        style={{
          flex: "1 1 0%",
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          minHeight: 0,
          width: "100%",
          maxWidth: "100%",
          height: "100%",
          overflowY: "auto",
          overflowX: "hidden",
          WebkitOverflowScrolling: "touch",
          position: "relative",
        }}
        className="pt-14 md:pt-0 pb-20 md:pb-8 w-full"
      >
        {mapsQuotaExceeded && (
          <div
            role="alert"
            className="sticky top-0 z-50 bg-amber-50 border-b border-amber-300 text-amber-900 px-4 py-2.5 flex items-center justify-between gap-3 text-xs md:text-sm font-medium"
          >
            <div className="flex items-center gap-2 min-w-0">
              <AlertTriangle size={16} className="text-amber-700 flex-shrink-0" />
              <span>
                {lang === "te"
                  ? "Google Maps వినియోగ కోటా మించిపోయింది. దయచేసి మీ ప్రాజెక్ట్ కోటాను తనిఖీ చేయండి: "
                  : lang === "hi"
                  ? "Google Maps उपयोग कोटा समाप्त हो गया है। कृपया अपना प्रोजेक्ट कोटा देखें: "
                  : "Google Maps Platform quota exceeded. Check usage and limits on "}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-bold text-amber-950"
                >
                  {lang === "te" ? "మ్యాప్స్ డెవలపర్ సైట్" : lang === "hi" ? "मैप्स डेवलपर साइट" : "maps developer site"}
                </a>
                .
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMapsQuotaExceeded(false)}
              aria-label={lang === "te" ? "మూసివేయండి" : lang === "hi" ? "बंद करें" : "Dismiss"}
              className="p-1 rounded-md hover:bg-amber-200/60 text-amber-900 cursor-pointer flex-shrink-0"
            >
              <X size={15} />
            </button>
          </div>
        )}
        {body}
      </div>

      {/* Mobile Bottom Navigation Bar (compact 56px bar, visible on < md) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 h-14 bg-white border-t border-[#E2DFD5] z-40 px-2 flex items-center justify-around">
        {[
          { key: "home", label: t("nav_home") || "Home", icon: Home },
          { key: "crop", label: t("nav_farm") || "Crops", icon: Sprout },
          { key: "assistant", label: t("nav_assistant") || "AI Help", icon: Bot },
          { key: "equipment", label: t("nav_rent") || "Rentals", icon: Tractor },
          { key: "profile", label: t("nav_profile") || "Profile", icon: User },
        ].map((item) => {
          const isActive = screen === item.key;
          const IconComp = item.icon;
          return (
            <button
              key={item.key}
              onClick={() => setHistory([item.key])}
              className={`flex flex-col items-center justify-center py-1 px-2 min-w-[56px] rounded-lg transition-colors cursor-pointer ${
                isActive ? "text-[#143D2B] font-extrabold bg-[#E6F2EA]" : "text-[#566358] font-medium hover:text-[#18221B]"
              }`}
            >
              <IconComp size={19} className={isActive ? "text-[#143D2B]" : "text-[#566358]"} />
              <span className="text-[10.5px] mt-0.5 leading-none">{item.label}</span>
            </button>
          );
        })}
      </div>

      <Toast message={toast} onClose={() => setToast("")} />
      {helpOpen && <HelplineModal t={t} onClose={() => setHelpOpen(false)} />}
      {showLiveVoice && <GeminiLiveVoiceModal profile={profile} lang={lang} onClose={() => setShowLiveVoice(false)} />}
      {showMaps && <GoogleMapsViewModal profile={profile} lang={lang} onClose={() => setShowMaps(false)} />}
      {showLoginCattleModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.65)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 18,
              maxWidth: 520,
              width: "100%",
              maxHeight: "92vh",
              overflowY: "auto",
              boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
              border: `1px solid ${C.border}`,
              padding: 24,
            }}
          >
            <CattleOnboardingStep
              initialStatus={profile?.cattleStatus || "have"}
              initialCategories={profile?.cattleCategories || ["cow", "sheep"]}
              onDone={(cattlePrefs) => {
                const updated = {
                  ...profile,
                  cattleStatus: cattlePrefs.cattleStatus,
                  cattleCategories: cattlePrefs.cattleCategories,
                  cattlePreferenceAsked: true,
                };
                setProfile(updated);
                safeLocalSet("bhm_profile", JSON.stringify(updated));
                setShowLoginCattleModal(false);
                if (cattlePrefs.cattleStatus === "not_interested") {
                  notify?.(t("cattle_excluded_toast"));
                } else {
                  notify?.(t("cattle_included_toast"));
                }
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function HelplineModal({ t, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(15, 42, 33, 0.55)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 100 }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#FFFFFF", borderRadius: "20px 20px 0 0", border: `1px solid ${C.border}`, borderBottom: "none", padding: 24, width: "100%", maxWidth: 440, boxShadow: "0 -10px 40px rgba(15, 42, 33, 0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <div style={{ fontWeight: 800, fontSize: 17, color: C.ink }}>{t("helpline_title")}</div>
          <button onClick={onClose} aria-label="Close" style={{ background: C.paper, border: `1px solid ${C.border}`, borderRadius: 8, width: 38, height: 38, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><X size={18} color={C.ink} /></button>
        </div>
        <p style={{ fontSize: 13.5, color: C.inkSoft, marginBottom: 16 }}>{t("helpline_sub")}</p>
        <a href={`tel:${HELPLINE_TEL}`} style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, background: C.leafLight, border: `1px solid ${C.border}`, borderRadius: 12, padding: 14, marginBottom: 10 }}>
            <IconBubble Icon={Phone} color={C.leaf} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: C.ink }}>{t("helpline_bhumitra_label")}</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: C.primary, fontVariantNumeric: "tabular-nums" }}>{HELPLINE_NUMBER}</div>
            </div>
          </div>
        </a>
        <a href={`tel:${KCC_TEL}`} style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, background: C.accentLight, border: `1px solid ${C.border}`, borderRadius: 12, padding: 14, marginBottom: 16 }}>
            <IconBubble Icon={Landmark} color={C.accent} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: C.ink }}>{t("helpline_kcc_label")}</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#7A4A0F", fontVariantNumeric: "tabular-nums" }}>{KCC_NUMBER}</div>
              <div style={{ fontSize: 11.5, color: C.inkSoft, marginTop: 2 }}>{t("helpline_kcc_sub")}</div>
            </div>
          </div>
        </a>
        <PrimaryButton full onClick={onClose}>{t("helpline_close")}</PrimaryButton>
      </div>
    </div>
  );
}

interface CropListSelectorModalProps {
  lang: string;
  selectedCrop?: string;
  onSelectCrop: (crop: CropCatalogItem) => void;
  onClose: () => void;
}

function CropListSelectorModal({
  lang,
  selectedCrop,
  onSelectCrop,
  onClose,
}: CropListSelectorModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredCrops = ALL_CROPS_CATALOG.filter((c) => {
    const matchesCategory = selectedCategory === "all" || c.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      c.key.toLowerCase().includes(q) ||
      c.names.en.toLowerCase().includes(q) ||
      c.names.te.toLowerCase().includes(q) ||
      c.names.hi.toLowerCase().includes(q)
    );
  });

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15, 42, 33, 0.65)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 120,
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: 22,
          padding: "20px 22px",
          width: "100%",
          maxWidth: 480,
          maxHeight: "88vh",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 25px 60px -15px rgba(0,0,0,0.3)",
          border: "1px solid rgba(255,255,255,0.8)",
          boxSizing: "border-box",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 22 }}>🌾</span>
              <div style={{ fontWeight: 800, fontSize: 17, color: C.ink }}>
                {lang === "te"
                  ? "అన్ని పంటల జాబితా (ఎంపిక చేసుకోండి)"
                  : lang === "hi"
                  ? "सभी फसलों की सूची (पसंदीदा फसल चुनें)"
                  : "All Crops List (Select Your Crop)"}
              </div>
            </div>
            <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 3 }}>
              {lang === "te"
                ? `${ALL_CROPS_CATALOG.length}+ రకాల పంటలు · మీకు నచ్చిన పంటపై క్లిక్ చేయండి`
                : lang === "hi"
                ? `${ALL_CROPS_CATALOG.length}+ फसलें · अपनी पसंद की फसल पर टैप करें`
                : `${ALL_CROPS_CATALOG.length}+ crops · Tap any crop to select in your language`}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: C.sky,
              border: "none",
              borderRadius: 999,
              width: 32,
              height: 32,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: C.ink,
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Search Bar */}
        <div style={{ position: "relative", marginBottom: 10 }}>
          <input
            autoFocus
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              lang === "te"
                ? "🔍 పంట పేరు శోధించండి (ఉదా: వరి, పత్తి, మిర్చి, మొక్కజొన్న)..."
                : lang === "hi"
                ? "🔍 फसल खोजें (उदा: धान, कपास, मिर्च, मक्का)..."
                : "🔍 Search crops in your language (e.g. Paddy, Cotton)..."
            }
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "10px 34px 10px 12px",
              borderRadius: 12,
              border: `1.5px solid ${C.primary}`,
              fontSize: 13.5,
              outline: "none",
              background: "#F8FAF7",
            }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              style={{
                position: "absolute",
                right: 8,
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: C.inkSoft,
              }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div
          style={{
            display: "flex",
            gap: 6,
            overflowX: "auto",
            paddingBottom: 8,
            marginBottom: 8,
            scrollbarWidth: "none",
          }}
        >
          {CROP_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const label = cat.label[lang as "te" | "hi"] || cat.label.en;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  background: isActive ? C.primary : "#F0F4EF",
                  color: isActive ? "#fff" : C.ink,
                  border: `1px solid ${isActive ? C.primary : "transparent"}`,
                  borderRadius: 20,
                  padding: "5px 11px",
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  flexShrink: 0,
                  transition: "all 0.15s ease",
                }}
              >
                <span>{cat.icon}</span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Crop Cards Grid */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
            gap: 8,
            paddingRight: 4,
            minHeight: 180,
            maxHeight: "50vh",
          }}
        >
          {filteredCrops.map((c) => {
            const primaryName = c.names[lang as "te" | "hi"] || c.names.en;
            const subName = lang !== "en" ? c.names.en : "";
            const isSelected = Boolean(
              selectedCrop &&
              (selectedCrop.toLowerCase().includes(c.key.toLowerCase()) ||
                selectedCrop.includes(primaryName))
            );

            return (
              <button
                key={c.key}
                type="button"
                onClick={() => onSelectCrop(c)}
                style={{
                  background: isSelected ? "rgba(45, 90, 68, 0.08)" : "#FAFCF9",
                  border: isSelected ? `2px solid ${C.primary}` : `1px solid ${C.border}`,
                  borderRadius: 14,
                  padding: "10px 8px",
                  cursor: "pointer",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
                  transition: "all 0.15s ease",
                  position: "relative",
                }}
              >
                {isSelected && (
                  <div
                    style={{
                      position: "absolute",
                      top: 6,
                      right: 6,
                      background: C.primary,
                      color: "#fff",
                      borderRadius: 999,
                      width: 16,
                      height: 16,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Check size={10} strokeWidth={3} />
                  </div>
                )}
                <img
                  src={getCropImage(c.key)}
                  alt={primaryName}
                  style={{ width: 44, height: 44, borderRadius: 10, objectFit: "cover", border: `1px solid ${C.border}` }}
                />
                <div
                  style={{
                    fontWeight: 800,
                    fontSize: 13,
                    color: C.primary,
                    lineHeight: 1.2,
                    wordBreak: "break-word",
                  }}
                >
                  {primaryName}
                </div>
                {subName && (
                  <div style={{ fontSize: 10.5, color: C.inkSoft, lineHeight: 1.15 }}>
                    {subName}
                  </div>
                )}
                <div
                  style={{
                    fontSize: 9.5,
                    fontWeight: 700,
                    background: C.leafLight,
                    color: C.primary,
                    padding: "2px 6px",
                    borderRadius: 6,
                    marginTop: 2,
                  }}
                >
                  {c.typicalYield}
                </div>
              </button>
            );
          })}

          {filteredCrops.length === 0 && (
            <div
              style={{
                gridColumn: "1 / -1",
                textAlign: "center",
                padding: "24px 12px",
                color: C.inkSoft,
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 8 }}>🔍</div>
              <div style={{ fontWeight: 700, fontSize: 14, color: C.ink }}>
                {lang === "te"
                  ? `"${searchQuery}" పంట కనబడలేదు`
                  : lang === "hi"
                  ? `"${searchQuery}" फसल नहीं मिली`
                  : `No crop found for "${searchQuery}"`}
              </div>
              <div style={{ fontSize: 12, marginTop: 4 }}>
                {lang === "te"
                  ? "మీరు దీన్ని కస్టమ్ పంటగా ఉపయోగించవచ్చు:"
                  : lang === "hi"
                  ? "आप इसे कस्टम फसल के रूप में उपयोग कर सकते हैं:"
                  : "You can use this as custom crop name:"}
              </div>
              <button
                type="button"
                onClick={() =>
                  onSelectCrop({
                    key: searchQuery,
                    category: "cereals",
                    typicalYield: lang === "te" ? "కస్టమ్ దిగుబడి" : lang === "hi" ? "कस्टम उपज" : "Custom Yield",
                    icon: "🌱",
                    names: { en: searchQuery, te: searchQuery, hi: searchQuery },
                  })
                }
                style={{
                  marginTop: 10,
                  background: C.primary,
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "8px 14px",
                  fontSize: 12.5,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                + {lang === "te" ? `"${searchQuery}" ఎంచుకోండి` : lang === "hi" ? `"${searchQuery}" चुनें` : `Select "${searchQuery}"`}
              </button>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div
          style={{
            marginTop: 10,
            paddingTop: 8,
            borderTop: `1px solid ${C.border}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 11, color: C.inkSoft }}>
            {lang === "te"
              ? "మీకు నచ్చిన పంటను ఒక క్లిక్‌తో ఎంచుకోండి"
              : lang === "hi"
              ? "पसंदीदा फसल पर क्लिक करके चुनें"
              : "Click any crop to select for your record"}
          </span>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: C.sky,
              color: C.primary,
              border: `1px solid ${C.border}`,
              borderRadius: 8,
              padding: "5px 12px",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {lang === "te" ? "పూర్తయింది" : lang === "hi" ? "संपन्न" : "Done"}
          </button>
        </div>
      </div>
    </div>
  );
}

// HomeScreen is imported from ./components/HomeScreen

function AssistantScreen({ back, listening, startListening, transcript, assistantReply, assistantThinking, assistantPhoto, submitTextCommand, micError, lang }) {
  const t = useT();
  const [text, setText] = useState("");
  const examples = VOICE_EXAMPLES_BY_LANG[lang] || VOICE_EXAMPLES_BY_LANG.en;
  return (
    <div>
      <TopBar title={t("nav_assistant")} onBack={back} />
      <div style={{ padding: 24, maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
        <p style={{ color: C.inkSoft, fontSize: 14, marginBottom: 24 }}>{t("assistant_sub")}</p>

        <button onClick={startListening} style={{
          width: 120, height: 120, borderRadius: 999, border: "none", cursor: "pointer", margin: "0 auto 18px",
          background: listening ? C.danger : C.accent, display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: listening ? "0 0 0 12px rgba(179,64,42,0.15)" : "0 0 0 12px rgba(224,138,44,0.12)", transition: "box-shadow 0.3s",
        }}>
          <Mic size={52} color="#fff" />
        </button>
        <div style={{ fontWeight: 700, marginBottom: 20 }}>{listening ? t("listening") : t("tap_to_speak")}</div>

        {micError && (
          <div style={{ background: C.dangerLight, color: C.danger, padding: 12, borderRadius: 12, fontSize: 13.5, marginBottom: 16, textAlign: "left" }}>{micError}</div>
        )}

        {transcript && (
          <Card style={{ textAlign: "left", marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>{t("you_said")}</div>
            <div style={{ fontSize: 15 }}>&ldquo;{transcript}&rdquo;</div>
          </Card>
        )}
        {assistantThinking && (
          <Card style={{ textAlign: "left", marginBottom: 20, background: C.leafLight, border: "none" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Loader2 size={18} color={C.primary} className="spin" />
              <div style={{ fontSize: 14, color: C.primary, fontWeight: 600 }}>{t("ai_thinking")}</div>
            </div>
          </Card>
        )}
        {assistantReply && !assistantThinking && (
          <Card style={{ textAlign: "left", marginBottom: 20, background: C.leafLight, border: "none", overflow: "hidden", padding: 0 }}>
            {assistantPhoto && <img src={assistantPhoto} alt="" style={{ width: "100%", height: 130, objectFit: "cover", display: "block" }} />}
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start", justifyContent: "space-between", padding: 16 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <Volume2 size={18} color={C.primary} style={{ marginTop: 2, flexShrink: 0 }} />
                <div style={{ fontSize: 15, color: C.primary, fontWeight: 600 }}>{assistantReply}</div>
              </div>
              <SpeakButton text={assistantReply} lang={lang} compact />
            </div>
          </Card>
        )}
        <style>{`.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}`}</style>

        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { submitTextCommand(text); setText(""); } }}
            placeholder={t("type_here")}
            style={{ flex: 1, padding: "12px 14px", borderRadius: 12, border: `1.5px solid ${C.border}`, fontSize: 14 }}
          />
          <PrimaryButton onClick={() => { submitTextCommand(text); setText(""); }}>{t("send")}</PrimaryButton>
        </div>

        <div style={{ textAlign: "left" }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: C.inkSoft, marginBottom: 8 }}>{t("try_saying")}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {examples.map((ex) => (
              <button key={ex} onClick={() => submitTextCommand(ex)} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 999, padding: "8px 14px", fontSize: 13, cursor: "pointer" }}>{ex}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CropRotationScreen({ back, notify, setCropPlans, lang }) {
  const t = useT();
  const [form, setForm] = useState({ location: t("hero_location_default") || "Warangal, Telangana", landSize: "3.5", soil: "Black soil (Regur)", current: "cotton", previous: "chickpea", water: "moderate", season: "kharif" });
  const [result, setResult] = useState(null);
  const [aiPowered, setAiPowered] = useState(false);
  const [aiError, setAiError] = useState("");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    setSaved(false);
    setAiError("");
    try {
      const raw = await askBhumitraAI(
        `You are Bhumitra's crop rotation advisor. Respond with ONLY a compact JSON object (no markdown), all string values in ${LANG_NAMES[lang] || "English"}: {"next": next crop, "alt": alternative crop, "reason": why, "duration": duration, "fert": fertilizer, "water": water}.`,
        [{ type: "text", text: `Location: ${form.location}. Soil: ${form.soil}. Current: ${form.current}.` }],
        lang
      );
      const cleaned = String(raw || "").replace(/```json|```/g, "").trim();
      const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
      const parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
      if (parsed && parsed.next) {
        setResult({ current: form.current, ...parsed });
        setAiPowered(true);
      } else {
        throw new Error(t("ai_service_error"));
      }
    } catch (err: any) {
      setAiError(err?.message || t("ai_service_error"));
      const rule = CROP_RULES[form.current] || CROP_RULES.default;
      setResult({ current: form.current, next: L(rule.next, lang), alt: L(rule.alt, lang), reason: L(rule.reason, lang), duration: L(rule.duration, lang), fert: L(rule.fert, lang), water: L(rule.water, lang) });
      setAiPowered(false);
    }
    setLoading(false);
  };

  const save = () => {
    setCropPlans((p) => [{ id: uid(), current: capitalize(result.current), next: result.next, reason: result.reason, duration: result.duration }, ...p]);
    setSaved(true);
    notify(t("save_crop_plan_btn"));
  };

  return (
    <div>
      <TopBar title={t("title_crop")} onBack={back} />
      <div style={{ padding: 20, maxWidth: 640, margin: "0 auto" }}>
        <Card style={{ marginBottom: 16 }}>
          <FieldRow label={t("location")}><input style={inputStyle} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></FieldRow>
          <FieldRow label={t("area_acres_label")}><input style={inputStyle} value={form.landSize} onChange={(e) => setForm({ ...form, landSize: e.target.value })} /></FieldRow>
          <FieldRow label={t("soil_type")}>
            <select style={inputStyle} value={form.soil} onChange={(e) => setForm({ ...form, soil: e.target.value })}>
              <option value="Black soil (Regur)">{t("soil_black")}</option>
              <option value="Red soil">{t("soil_red")}</option>
              <option value="Alluvial soil">{t("soil_alluvial")}</option>
            </select>
          </FieldRow>
          <FieldRow label={t("current_crop")}>
            <select style={inputStyle} value={form.current} onChange={(e) => setForm({ ...form, current: e.target.value })}>
              <option value="cotton">{t("crop_cotton")}</option><option value="chickpea">{t("crop_chickpea")}</option><option value="paddy">{t("crop_paddy")}</option>
            </select>
          </FieldRow>
          <PrimaryButton full onClick={generate} style={{ marginTop: 8 }} disabled={loading}>
            {loading ? <><Loader2 size={18} className="spin" />{t("ai_thinking")}</> : <><Sprout size={18} />{t("get_recommendation")}</>}
          </PrimaryButton>
        </Card>

        {aiError && (
          <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", color: "#991B1B", borderRadius: 12, padding: "10px 14px", marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, fontSize: 13 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <AlertCircle size={16} style={{ flexShrink: 0 }} />
              <span>{aiError}</span>
            </div>
            <button type="button" onClick={generate} style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#fff", border: "1px solid #FCA5A5", color: "#991B1B", borderRadius: 8, padding: "5px 10px", fontSize: 12, fontWeight: 700, cursor: "pointer", flexShrink: 0 }}>
              <RefreshCw size={12} /> {lang === "te" ? "మళ్ళీ ప్రయత్నించండి" : lang === "hi" ? "पुनः प्रयास" : "Retry"}
            </button>
          </div>
        )}

        {result && (
          <Card style={{ borderColor: C.leaf }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <Badge tone={aiPowered ? "leaf" : "neutral"}>{aiPowered ? t("ai_recommendation_badge") : t("offline_estimate_badge")}</Badge>
              <SpeakButton text={`${result.next}. ${result.reason}. ${result.duration}`} lang={lang} compact />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "16px 0" }}>
              <TimelineCrop label={t("current_crop")} value={getCropLabel(result.current, lang)} />
              <ChevronRight size={20} color={C.inkSoft} />
              <TimelineCrop label={t("get_recommendation")} value={result.next} highlight />
            </div>
            <InfoRow label={t("alternative_option_label")} value={result.alt} />
            <InfoRow label={t("why_this_crop_label")} value={result.reason} />
            <InfoRow label={t("expected_duration_label")} value={result.duration} />
            <PrimaryButton full onClick={save} style={{ marginTop: 12 }} disabled={saved}>
              {saved ? <><Check size={18} />{t("saved_label")}</> : t("save_crop_plan_btn")}
            </PrimaryButton>
          </Card>
        )}
      </div>
    </div>
  );
}

function TimelineCrop({ label, value, highlight }) {
  return (
    <div style={{ flex: 1, textAlign: "center", background: highlight ? C.leafLight : C.sky, borderRadius: 12, padding: "12px 8px" }}>
      <div style={{ fontSize: 11, color: C.inkSoft, fontWeight: 700, marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 15, fontWeight: 800, color: highlight ? C.primary : C.ink }}>{value}</div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: C.inkSoft }}>{label}</div>
      <div style={{ fontSize: 14 }}>{value}</div>
    </div>
  );
}

function FieldRow({ label, children }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: C.inkSoft, marginBottom: 5 }}>{label}</div>
      {children}
    </div>
  );
}

const inputStyle = { width: "100%", padding: "11px 12px", borderRadius: 10, border: `1.5px solid ${C.border}`, fontSize: 14, boxSizing: "border-box", background: "#fff" };
function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function statusLabel(status, t) {
  const map = { Upcoming: "status_upcoming", Active: "status_active", Completed: "status_completed", Cancelled: "status_cancelled" };
  return map[status] ? t(map[status]) : status;
}
function dateLabel(key: any, t: any) {
  if (!key) return "";
  const k = String(key).trim().toLowerCase();
  if (k === "today" || k === "ఈరోజు" || k === "आज") return t("date_today");
  if (k === "tomorrow" || k === "రేపు" || k === "कल") return t("date_tomorrow");
  if (k === "day after" || k === "day_after" || k === "dayafter" || k === "ఎల్లుండి" || k === "परसों") return t("date_day_after");
  return String(key);
}

function getEquipmentCategoryLabel(cat: any, t: any) {
  if (!cat) return "";
  const map: Record<string, string> = {
    All: "eqcat_all",
    all: "eqcat_all",
    Tractor: "eqcat_tractor",
    tractor: "eqcat_tractor",
    Rotavator: "eqcat_rotavator",
    rotavator: "eqcat_rotavator",
    "Power Tiller": "eqcat_powertiller",
    powertiller: "eqcat_powertiller",
    "power tiller": "eqcat_powertiller",
    "Seed Drill": "eqcat_seeddrill",
    seeddrill: "eqcat_seeddrill",
    "seed drill": "eqcat_seeddrill",
    Sprayer: "eqcat_sprayer",
    sprayer: "eqcat_sprayer",
    Harvester: "eqcat_harvester",
    harvester: "eqcat_harvester",
    Cultivator: "eqcat_cultivator",
    cultivator: "eqcat_cultivator",
  };
  const key = map[String(cat).trim()] || `eqcat_${String(cat).toLowerCase().replace(/\s+/g, "")}`;
  return t(key) || String(cat);
}

function PestDetectionScreen({ back, notify, lang }) {
  const t = useT();
  const [image, setImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [aiPowered, setAiPowered] = useState(false);
  const [aiError, setAiError] = useState("");
  const [error, setError] = useState("");
  const fileRef = useRef(null);

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) { setError(t("invalid_image_file")); return; }
    setError("");
    setAiError("");
    setImage(URL.createObjectURL(f));
    setImageFile(f);
    setResult(null);
  };

  const showOfflineReferenceGuide = () => {
    const pick = PEST_RESULTS[0];
    setResult({
      pest: L(pick.pest, lang),
      confidence: null,
      symptoms: L(pick.symptoms, lang),
      action: L(pick.action, lang),
      treatment: L(pick.treatment, lang),
      prevention: L(pick.prevention, lang),
    });
    setAiPowered(false);
  };

  const analyze = async () => {
    if (!image || !imageFile) { setError(t("please_upload_first")); return; }
    setAnalyzing(true);
    setError("");
    setAiError("");
    setResult(null);
    try {
      const dataUrl = await resizeImageFile(imageFile);
      const base64 = dataUrl.split(",")[1];
      const raw = await askBhumitraAI(
        `You are Bhumitra's AI Lens. Respond with ONLY a compact JSON object (no markdown), all string values in ${LANG_NAMES[lang] || "English"}: {"pest": name, "confidence": 90, "symptoms": text, "action": text, "treatment": text, "prevention": text}.`,
        [
          { type: "image", source: { type: "base64", media_type: "image/jpeg", data: base64 } },
          { type: "text", text: "Diagnose this plant photo." },
        ],
        lang
      );
      const cleaned = String(raw || "").replace(/```json|```/g, "").trim();
      const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
      const parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
      if (parsed && parsed.pest) {
        setResult(parsed);
        setAiPowered(true);
        notify(t("analysis_complete"));
      } else {
        throw new Error(t("ai_service_error"));
      }
    } catch (err: any) {
      setAiError(err?.message || t("ai_service_error"));
      setAiPowered(false);
    }
    setAnalyzing(false);
  };

  return (
    <div>
      <TopBar title={t("title_pest")} onBack={back} />
      <div style={{ padding: 20, maxWidth: 560, margin: "0 auto" }}>
        <Card style={{ marginBottom: 16 }}>
          {image ? (
            <img src={image} alt={lang === "te" ? "అప్‌లోడ్ చేసిన పంట ఫోటో" : lang === "hi" ? "अपलोड किया फसल फोटो" : "Uploaded crop"} style={{ width: "100%", borderRadius: 12, maxHeight: 280, objectFit: "cover", marginBottom: 14 }} />
          ) : (
            <img src={PHOTOS.leaf} alt="" style={{ width: "100%", borderRadius: 12, height: 180, objectFit: "cover", marginBottom: 14 }} />
          )}
          {error && <div style={{ color: C.danger, fontSize: 13, marginBottom: 10 }}>{error}</div>}
          <input ref={fileRef} type="file" accept="image/*" capture="environment" style={{ display: "none" }} onChange={onFile} />
          <div style={{ display: "flex", gap: 10 }}>
            <SecondaryButton full onClick={() => fileRef.current.click()}><Camera size={17} />{t("take_upload_photo")}</SecondaryButton>
          </div>
          <PrimaryButton full style={{ marginTop: 10 }} onClick={analyze} disabled={analyzing}>
            {analyzing ? <><Loader2 size={18} className="spin" />{t("analyzing_crop")}</> : t("analyze_crop_btn")}
          </PrimaryButton>
        </Card>

        {aiError && (
          <Card style={{ marginBottom: 16, background: "#FEF2F2", border: "1px solid #FECACA" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10, color: "#991B1B", fontSize: 13.5, marginBottom: 10 }}>
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{aiError}</span>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button type="button" onClick={analyze} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#991B1B", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 12.5, fontWeight: 700, cursor: "pointer" }}>
                <RefreshCw size={14} /> {lang === "te" ? "మళ్ళీ స్కాన్ చేయండి" : lang === "hi" ? "पुनः स्कैन करें" : "Retry Gemini Scan"}
              </button>
              <button type="button" onClick={showOfflineReferenceGuide} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#fff", color: C.ink, border: "1px solid #FCA5A5", borderRadius: 8, padding: "8px 14px", fontSize: 12.5, fontWeight: 700, cursor: "pointer" }}>
                {lang === "te" ? "ఆఫ్‌లైన్ నమూనా గైడ్ చూడండి" : lang === "hi" ? "ऑफ़लाइन सैंपल गाइड देखें" : "View Offline Reference Guide"}
              </button>
            </div>
          </Card>
        )}

        {result && (
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, gap: 8 }}>
              <div style={{ fontWeight: 800, fontSize: 16 }}>{result.pest}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {result.confidence != null && (
                  <Badge tone="success">
                    {(t("confidence_pct") || "{pct}% confidence").replace("{pct}", String(result.confidence))}
                  </Badge>
                )}
                <SpeakButton
                  text={`${result.pest}. ${result.symptoms}. ${result.action}. ${result.treatment}`}
                  lang={lang}
                  compact
                />
              </div>
            </div>
            <Badge tone={aiPowered ? "leaf" : "neutral"}>{aiPowered ? t("ai_recommendation_badge") : t("offline_estimate_badge")}</Badge>
            <div style={{ height: 10 }} />
            <InfoRow label={t("symptoms_detected_label")} value={result.symptoms} />
            <InfoRow label={t("recommended_action_label")} value={result.action} />
            <InfoRow label={t("suggested_treatment_label")} value={result.treatment} />
            <InfoRow label={t("prevention_tips_label")} value={result.prevention} />
          </Card>
        )}
      </div>
    </div>
  );
}

function FertilizerScreen({ back, notify, setFertilizerRecs, lang, profile, pushNotification }: any) {
  return (
    <FertilizerHubSection
      onBack={back}
      profile={profile}
      notify={notify}
      pushNotification={pushNotification}
    />
  );
}

function ExpertsScreen({ back, go, setSelectedExpert, notify, lang }: any) {
  const t = useT();
  return (
    <div>
      <TopBar title={t("title_experts")} onBack={back} />
      <div style={{ padding: 20, maxWidth: 640, margin: "0 auto", display: "grid", gap: 12 }}>
        {EXPERTS.map((ex) => {
          const exName = L(ex.name, lang);
          return (
            <Card key={ex.id}>
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ width: 56, height: 56, borderRadius: 999, background: C.leafLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: C.primary, fontSize: 18, flexShrink: 0 }}>
                  {exName.split(" ").map((w: string) => w[0]).slice(-2).join("")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 15 }}>{exName}</div>
                  <div style={{ fontSize: 13, color: C.inkSoft }}>{L(ex.spec, lang)}</div>
                  <div style={{ display: "flex", gap: 10, marginTop: 4, fontSize: 12.5, color: C.inkSoft, flexWrap: "wrap" }}>
                    <Stars rating={ex.rating} /><span>· {ex.reviews} {t("reviews_word")}</span><span>· {L(ex.exp, lang)}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: C.leaf, marginTop: 4, fontWeight: 700 }}>{t("available_colon")} {L(ex.avail, lang)}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <SecondaryButton style={{ flex: 1 }} onClick={() => notify?.(t("calling_x_demo").replace("{name}", exName))}><Phone size={16} />{t("call")}</SecondaryButton>
                <SecondaryButton style={{ flex: 1 }} onClick={() => notify?.(t("opening_chat_x_demo").replace("{name}", exName))}><MessageCircle size={16} />{t("chat")}</SecondaryButton>
                <PrimaryButton style={{ flex: 1 }} onClick={() => { setSelectedExpert(ex); go("expertBooking"); }}>{inr(ex.price)}{t("per_call")}</PrimaryButton>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function ExpertBookingScreen({ back, selectedExpert, createExpertBooking, notify, goHome, lang }: any) {
  const t = useT();
  const [date, setDate] = useState("Tomorrow");
  const [time, setTime] = useState("10:00 AM");
  const [done, setDone] = useState(null);
  if (!selectedExpert) return <div style={{ padding: 24 }}>{t("no_expert_selected")}</div>;

  const expertName = L(selectedExpert.name, lang);

  const confirm = () => {
    const b = createExpertBooking({ expertName, spec: L(selectedExpert.spec, lang), date, time, price: selectedExpert.price, payMethod: "In person" });
    setDone(b);
    notify(t("consultation_confirmed"));
  };

  if (done) {
    return (
      <div style={{ padding: 24, textAlign: "center", maxWidth: 480, margin: "0 auto" }}>
        <CheckCircle2 size={56} color={C.success} style={{ marginBottom: 12 }} />
        <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 6 }}>{t("consultation_confirmed")}</div>
        <div style={{ color: C.inkSoft, marginBottom: 20 }}>{t("booking_id_label")} {done.id}</div>
        <PrimaryButton full onClick={goHome}>{t("back_to_home")}</PrimaryButton>
      </div>
    );
  }

  return (
    <div>
      <TopBar title={t("title_book_consult")} onBack={back} />
      <div style={{ padding: 20, maxWidth: 480, margin: "0 auto" }}>
        <Card style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 800 }}>{expertName}</div>
          <div style={{ fontSize: 13, color: C.inkSoft }}>{L(selectedExpert.spec, lang)}</div>
        </Card>
        <FieldRow label={t("date_label")}>
          <div style={{ display: "flex", gap: 8 }}>
            {["Today", "Tomorrow", "Day after"].map((d) => <SecondaryButton key={d} active={date === d} onClick={() => setDate(d)} style={{ flex: 1 }}>{dateLabel(d, t)}</SecondaryButton>)}
          </div>
        </FieldRow>
        <PrimaryButton full onClick={confirm} style={{ marginTop: 16 }}>{t("confirm_booking")}</PrimaryButton>
      </div>
    </div>
  );
}

function EquipmentListScreen({
  back, go, setSelectedEquipment, equipmentFilter, setEquipmentFilter,
  selectedTool, setSelectedTool, toolFilter, setToolFilter, equipmentTab, setEquipmentTab, lang
}: any) {
  const t = useT();
  const currentTab = equipmentTab || "machinery";

  const machineryItems = EQUIPMENT.filter((e) => equipmentFilter === "All" || e.cat === equipmentFilter);
  const toolItems = TOOLS_RENTAL.filter((tool) => toolFilter === "All" || tool.cat === toolFilter);

  return (
    <div>
      <TopBar
        title={t("title_equipment")}
        onBack={back}
        right={
          <button
            onClick={() => go("myRentals")}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, fontWeight: 700, color: C.primary }}
          >
            {t("my_rentals")}
          </button>
        }
      />

      {/* Main Mode Switcher: Heavy Machinery (Tractors) vs Tools Renting (Bore Motors, Well Motors, etc.) */}
      <div style={{ padding: "14px 20px 0", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, background: "#ECE9DF", border: `1px solid ${C.border}`, padding: 5, borderRadius: 12 }}>
          <button
            type="button"
            onClick={() => setEquipmentTab?.("machinery")}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "10px 14px",
              minHeight: 44,
              borderRadius: 8,
              border: currentTab === "machinery" ? `1px solid ${C.border}` : "1px solid transparent",
              cursor: "pointer",
              fontWeight: currentTab === "machinery" ? 800 : 600,
              fontSize: 13.5,
              background: currentTab === "machinery" ? "#FFFFFF" : "transparent",
              color: currentTab === "machinery" ? C.primary : C.inkSoft,
              transition: "all 0.15s ease",
            }}
          >
            <Tractor size={18} color={currentTab === "machinery" ? C.leaf : C.inkSoft} />
            <span>{t("tab_heavy_machinery")}</span>
          </button>

          <button
            type="button"
            onClick={() => setEquipmentTab?.("tools")}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "10px 14px",
              minHeight: 44,
              borderRadius: 8,
              border: currentTab === "tools" ? `1px solid ${C.border}` : "1px solid transparent",
              cursor: "pointer",
              fontWeight: currentTab === "tools" ? 800 : 600,
              fontSize: 13.5,
              background: currentTab === "tools" ? "#FFFFFF" : "transparent",
              color: currentTab === "tools" ? C.primary : C.inkSoft,
              transition: "all 0.15s ease",
            }}
          >
            <Waves size={18} color={currentTab === "tools" ? "#1E40AF" : C.inkSoft} />
            <span>{t("tab_tools_renting")}</span>
          </button>
        </div>
      </div>

      {/* -------------------- SECTION 1: HEAVY MACHINERY (TRACTORS) -------------------- */}
      {currentTab === "machinery" && (
        <>
          <div style={{ padding: "14px 20px 0", maxWidth: 900, margin: "0 auto" }}>
            <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 12 }}>
              {EQUIPMENT_CATEGORIES.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  aria-selected={equipmentFilter === c.value}
                  onClick={() => setEquipmentFilter(c.value)}
                  style={{
                    flexShrink: 0,
                    padding: "8px 14px",
                    minHeight: 40,
                    borderRadius: 8,
                    border: `1px solid ${equipmentFilter === c.value ? C.primary : C.border}`,
                    background: equipmentFilter === c.value ? C.primary : "#fff",
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: "pointer",
                    color: equipmentFilter === c.value ? "#fff" : C.inkSoft,
                  }}
                >
                  {t(c.key)}
                </button>
              ))}
            </div>
          </div>
          <div style={{ padding: "0 20px 20px", maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
            {machineryItems.length === 0 && <EmptyState icon={Tractor} title={t("no_equipment_found")} body={t("try_different_category")} />}
            {machineryItems.map((eq) => (
              <Card key={eq.id} onClick={() => { setSelectedEquipment(eq); go("equipmentDetail"); }}>
                <img src={eq.image || equipmentPhoto(eq.cat, eq)} alt={L(eq.name, lang)} referrerPolicy="no-referrer" style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 12, marginBottom: 10 }} />
                <div style={{ display: "flex", gap: 12 }}>
                  <IconBubble Icon={eq.icon} color={eq.color} size={48} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: 14.5 }}>{L(eq.name, lang)}</div>
                    <div style={{ fontSize: 12.5, color: C.inkSoft }}>{getEquipmentCategoryLabel(eq.cat, t)} · {L(eq.power, lang)} · {L(eq.brand, lang)}</div>
                    <div style={{ fontSize: 12, color: C.inkSoft, display: "flex", alignItems: "center", gap: 4, marginTop: 3 }}><MapPin size={12} />{L(eq.location, lang)} · {eq.distance} km {t("away")}</div>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                  <div>
                    <span style={{ fontWeight: 800, fontSize: 15 }}>{inr(eq.priceHour)}</span><span style={{ fontSize: 12, color: C.inkSoft }}>/hour</span>
                  </div>
                  <Stars rating={eq.rating} />
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {/* -------------------- SECTION 2: TOOLS & MOTORS RENTING (BORE MOTORS, WELL MOTORS, ETC.) -------------------- */}
      {currentTab === "tools" && (
        <>
          <div style={{ padding: "14px 20px 4px", maxWidth: 900, margin: "0 auto" }}>
            <div style={{ background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)", border: "1px solid #BFDBFE", borderRadius: 14, padding: "12px 16px", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <Waves size={20} color="#2563EB" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: 14, color: "#1E40AF" }}>{t("tools_renting_title")}</div>
                  <div style={{ fontSize: 12, color: "#3B82F6", marginTop: 2, lineHeight: 1.4 }}>{t("tools_renting_subtitle")}</div>
                </div>
              </div>
            </div>

            {/* Filter Segments for Tools */}
            <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 12 }}>
              {TOOL_CATEGORIES.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  aria-selected={toolFilter === c.value}
                  onClick={() => setToolFilter(c.value)}
                  style={{
                    flexShrink: 0,
                    padding: "8px 14px",
                    minHeight: 40,
                    borderRadius: 8,
                    border: `1px solid ${toolFilter === c.value ? "#1E40AF" : C.border}`,
                    background: toolFilter === c.value ? "#1E40AF" : "#fff",
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: "pointer",
                    color: toolFilter === c.value ? "#fff" : C.inkSoft,
                  }}
                >
                  {t(c.key)}
                </button>
              ))}
            </div>
          </div>

          <div style={{ padding: "0 20px 20px", maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
            {toolItems.length === 0 && <EmptyState icon={Wrench} title={t("no_equipment_found")} body={t("try_different_category")} />}
            {toolItems.map((tool) => {
              const cond = tool.condition;
              const dealer = tool.dealer;
              return (
                <Card
                  key={tool.id}
                  onClick={() => { setSelectedTool?.(tool); go("toolDetail"); }}
                  style={{ display: "flex", flexDirection: "column", height: "100%", cursor: "pointer", position: "relative" }}
                >
                  <div style={{ position: "relative" }}>
                    <img
                      src={tool.image}
                      alt={L(tool.name, lang)}
                      referrerPolicy="no-referrer"
                      style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 12, marginBottom: 10 }}
                    />
                    <div style={{ position: "absolute", top: 8, left: 8, background: C.primary, color: "#FFFFFF", fontSize: 11, fontWeight: 700, padding: "4px 8px", borderRadius: 6, display: "flex", alignItems: "center", gap: 4, fontVariantNumeric: "tabular-nums" }}>
                      <Activity size={12} color="#86EFAC" />
                      <span>{t("condition_rating")}: {cond.overall} ({cond.score}%)</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 12, flex: 1 }}>
                    <IconBubble Icon={tool.icon} color={tool.color} size={46} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 800, fontSize: 14.5, color: C.ink }}>{L(tool.name, lang)}</div>
                      <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 2 }}>{L(tool.brand, lang)} · {L(tool.power, lang)}</div>
                      <div style={{ fontSize: 11.5, color: "#1D4ED8", fontWeight: 700, marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}>
                        <Check size={13} color="#2563EB" />
                        <span>{cond.windingHealth}</span>
                      </div>
                    </div>
                  </div>

                  {/* Dealer Info Snippet */}
                  <div style={{ marginTop: 12, padding: "8px 10px", background: C.paper, borderRadius: 10, border: `1px solid ${C.border}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontWeight: 700, fontSize: 12, color: C.ink, display: "flex", alignItems: "center", gap: 4 }}>
                        <Handshake size={13} color={C.leaf} />
                        <span>{L(dealer.name, lang)}</span>
                      </div>
                      <span style={{ fontSize: 11, color: C.inkSoft, fontVariantNumeric: "tabular-nums" }}><MapPin size={10} style={{ display: "inline", marginRight: 2 }} />{dealer.distance} km</span>
                    </div>
                    <div style={{ fontSize: 11, color: C.inkSoft, marginTop: 3, fontVariantNumeric: "tabular-nums" }}>
                      👤 {dealer.contactPerson} · 📞 {dealer.phone}
                    </div>
                  </div>

                  {/* Card Bottom */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, paddingTop: 10, borderTop: `1px solid ${C.border}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <span style={{ fontSize: 11.5, background: C.leafLight, color: C.primary, fontWeight: 700, padding: "4px 8px", borderRadius: 6 }}>
                        ✓ {t("dealer_verified")}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedTool?.(tool);
                        go("toolDetail");
                      }}
                      style={{
                        padding: "8px 14px",
                        minHeight: 40,
                        borderRadius: 8,
                        background: "#1E40AF",
                        color: "#FFFFFF",
                        border: "none",
                        fontWeight: 700,
                        fontSize: 12.5,
                        cursor: "pointer",
                      }}
                    >
                      {t("contact_dealer_btn")}
                    </button>
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function ToolDetailScreen({ back, go, selectedTool: tool, lang }: any) {
  const t = useT();

  if (!tool) {
    return (
      <div>
        <TopBar title={t("tools_renting_title")} onBack={back} />
        <div style={{ padding: 24, textAlign: "center", maxWidth: 480, margin: "0 auto" }}>
          <Waves size={48} color={C.leaf} style={{ marginBottom: 12 }} />
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{t("no_equipment_selected")}</div>
          <PrimaryButton full onClick={() => go("equipment")}>{t("title_equipment")}</PrimaryButton>
        </div>
      </div>
    );
  }

  const cond = tool.condition;
  const dealer = tool.dealer;

  return (
    <div>
      <TopBar title={L(tool.name, lang)} onBack={back} />
      <div style={{ padding: 20, maxWidth: 600, margin: "0 auto" }}>
        {/* Main Photo Banner with Condition Score Tag */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ borderRadius: 14, overflow: "hidden", marginBottom: 14, position: "relative" }}>
            <img src={tool.image} alt={L(tool.name, lang)} referrerPolicy="no-referrer" style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }} />
            <div style={{ position: "absolute", bottom: 10, left: 10, background: "rgba(15, 23, 42, 0.85)", backdropFilter: "blur(6px)", color: "#FFFFFF", padding: "6px 12px", borderRadius: 8, display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 700 }}>
              <Activity size={14} color="#34D399" />
              <span>{t("condition_score")}: {cond.score}/100 ({cond.overall})</span>
            </div>
          </div>

          <div style={{ fontWeight: 800, fontSize: 19, color: C.ink }}>{L(tool.name, lang)}</div>
          <div style={{ fontSize: 13, color: C.inkSoft, marginTop: 4, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span>{L(tool.brand, lang)} · {L(tool.power, lang)}</span>
            <span style={{ fontSize: 12, fontWeight: 700, background: "#EFF6FF", color: "#1E40AF", padding: "2px 8px", borderRadius: 6 }}>
              {tool.cat}
            </span>
            <span style={{ fontSize: 12, color: C.inkSoft }}>· {t("last_inspected")}: {cond.inspectedDate}</span>
          </div>

          {/* Explicit Notice: It does not show price per hour or timer; rent by condition check with dealer */}
          <div style={{ marginTop: 12, padding: "10px 12px", background: "#FEF3C7", border: "1px solid #FCD34D", borderRadius: 10, fontSize: 12.5, color: "#92400E", display: "flex", alignItems: "center", gap: 8 }}>
            <Info size={16} color="#B45309" style={{ flexShrink: 0 }} />
            <div>{t("no_price_note")}</div>
          </div>
        </Card>

        {/* DETAILED CONDITION INSPECTION REPORT (Core requirement: check condition) */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <Activity size={18} color="#059669" />
            <div style={{ fontWeight: 800, fontSize: 15, color: C.ink }}>{t("condition_details")}</div>
          </div>

          <div style={{ display: "grid", gap: 10 }}>
            <div style={{ background: "#F8FAFC", padding: "10px 12px", borderRadius: 10, border: "1px solid #E2E8F0" }}>
              <div style={{ fontSize: 11.5, color: C.inkSoft, fontWeight: 700 }}>{t("winding_health")}</div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: "#1E3A8A", marginTop: 2 }}>{cond.windingHealth}</div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div style={{ background: "#F8FAFC", padding: "10px 12px", borderRadius: 10, border: "1px solid #E2E8F0" }}>
                <div style={{ fontSize: 11, color: C.inkSoft, fontWeight: 700 }}>{t("delivery_head")}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, marginTop: 2 }}>{cond.deliveryHead}</div>
              </div>
              <div style={{ background: "#F8FAFC", padding: "10px 12px", borderRadius: 10, border: "1px solid #E2E8F0" }}>
                <div style={{ fontSize: 11, color: C.inkSoft, fontWeight: 700 }}>{t("discharge_capacity")}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, marginTop: 2 }}>{cond.waterDischargeRate}</div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div style={{ background: "#F8FAFC", padding: "10px 12px", borderRadius: 10, border: "1px solid #E2E8F0" }}>
                <div style={{ fontSize: 11, color: C.inkSoft, fontWeight: 700 }}>{t("cable_length")}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, marginTop: 2 }}>{cond.cableLength}</div>
              </div>
              <div style={{ background: "#F8FAFC", padding: "10px 12px", borderRadius: 10, border: "1px solid #E2E8F0" }}>
                <div style={{ fontSize: 11, color: C.inkSoft, fontWeight: 700 }}>{t("starter_box")}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, marginTop: 2 }}>{cond.starterPanel}</div>
              </div>
            </div>

            <div style={{ background: "#F8FAFC", padding: "10px 12px", borderRadius: 10, border: "1px solid #E2E8F0" }}>
              <div style={{ fontSize: 11.5, color: C.inkSoft, fontWeight: 700 }}>{t("impeller_bearing")}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.ink, marginTop: 2 }}>{cond.bearingStatus}</div>
            </div>

            <div style={{ background: "#ECFDF5", border: "1px solid #A7F3D0", padding: "10px 12px", borderRadius: 10 }}>
              <div style={{ fontSize: 11.5, color: "#065F46", fontWeight: 800 }}>✓ Verified Inspection Result</div>
              <div style={{ fontSize: 13, color: "#047857", marginTop: 2 }}>{L(cond.inspectionSummary, lang)}</div>
            </div>
          </div>
        </Card>

        {/* DEALER & STORE DETAILS (Core requirement: contact dealers) */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <Handshake size={18} color={C.primary} />
            <div style={{ fontWeight: 800, fontSize: 15, color: C.ink }}>{t("dealer_contact_title")}</div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15, color: C.ink }}>{L(dealer.name, lang)}</div>
              <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 2 }}>👤 {dealer.contactPerson} ({L(dealer.dealerType, lang)})</div>
              <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 2, display: "flex", alignItems: "center", gap: 4 }}>
                <MapPin size={12} />{L(dealer.location, lang)} · {dealer.distance} km {t("away")}
              </div>
              <div style={{ fontSize: 11.5, color: C.inkSoft, marginTop: 2 }}>⏰ {dealer.timings}</div>
            </div>

            <a
              href={`tel:${dealer.phone}`}
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                background: "#059669",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                textDecoration: "none",
                flexShrink: 0,
                boxShadow: "0 2px 6px rgba(5,150,105,0.3)",
              }}
              title={t("call_dealer_now")}
            >
              <Phone size={20} />
            </a>
          </div>

          <div style={{ marginTop: 14, paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.ink, marginBottom: 6 }}>Included Dealer Services:</div>
            {L(dealer.services, lang).map((srv: string, idx: number) => (
              <div key={idx} style={{ display: "flex", gap: 6, fontSize: 12.5, color: C.inkSoft, marginBottom: 4 }}>
                <Check size={14} color="#059669" style={{ marginTop: 2, flexShrink: 0 }} />
                <span>{srv}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 12, padding: "10px", background: "#F1F5F9", borderRadius: 8, fontSize: 12, color: C.inkSoft }}>
            <b>Rental Terms:</b> {L(tool.depositTerms, lang)}
          </div>
        </Card>

        {/* Action Buttons: Call Dealer or Book Direct Inquiry */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <a
            href={`tel:${dealer.phone}`}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "12px 16px",
              background: "#059669",
              color: "#FFFFFF",
              borderRadius: 12,
              fontWeight: 800,
              fontSize: 14,
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            <Phone size={18} />
            <span>{t("call_dealer_now")}</span>
          </a>

          <PrimaryButton
            style={{ padding: "12px 16px", borderRadius: 12 }}
            onClick={() => go("toolBooking")}
          >
            {t("book_inquiry_btn")}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

function ToolBookingScreen({ back, selectedTool: tool, createEquipmentBooking, notify, goHome, lang, profile }: any) {
  const t = useT();
  const [step, setStep] = useState(1); // 1 check condition & dates, 2 farm location, 3 dealer confirmation
  const [date, setDate] = useState("Tomorrow");
  const [conditionAgreed, setConditionAgreed] = useState(true);
  const [location, setLocation] = useState(profile?.location || "");
  const [detectingLoc, setDetectingLoc] = useState(false);
  const [farmerNotes, setFarmerNotes] = useState("");
  const [confirmedBooking, setConfirmedBooking] = useState<any>(null);

  if (!tool) {
    return (
      <div>
        <TopBar title={t("booking_tool_inquiry_title")} onBack={back} />
        <div style={{ padding: 24, textAlign: "center", maxWidth: 480, margin: "0 auto" }}>
          <Waves size={48} color={C.leaf} style={{ marginBottom: 12 }} />
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{t("no_equipment_selected")}</div>
          <PrimaryButton full onClick={() => goHome()}>{t("back_to_home")}</PrimaryButton>
        </div>
      </div>
    );
  }

  const dealer = tool.dealer;
  const cond = tool.condition;

  const handleConfirmToolRental = () => {
    const bookingRecord = createEquipmentBooking({
      equipmentName: `${L(tool.name, lang)} (${tool.cat})`,
      equipmentCat: tool.cat,
      date,
      startTime: "Flexible Day Hire (Dealer Agreement)",
      duration: "Per Agreement",
      withDriver: false,
      location: location || profile?.location || "Farm Site",
      delivery: true,
      pickupPhone: dealer.phone,
      rentalCost: 0,
      driverCharge: 0,
      deliveryCharge: 0,
      deposit: 0,
      total: 0,
      payMethod: "Dealer Direct Settlement (No timer)",
      isToolHire: true,
      conditionStatus: `${cond.overall} (${cond.score}%)`,
      dealerName: L(dealer.name, lang),
    });
    setConfirmedBooking(bookingRecord);
    setStep(3);
    notify?.(lang === "te" ? "పరికర అద్దె డీలర్ విచారణ నమోదు చేయబడింది!" : lang === "hi" ? "डीलर उपकरण पूछताछ दर्ज की गई!" : "Dealer tool rental request submitted!");
  };

  const autoDetectLoc = async () => {
    setDetectingLoc(true);
    try {
      const res = await getPreciseLocation();
      setLocation(res.formatted);
      notify?.(`${t("precise_location_detected")}: ${res.formatted}`);
    } catch {
      notify?.(t("location_detect_failed") || "Could not detect GPS location");
    } finally {
      setDetectingLoc(false);
    }
  };

  if (step === 3 && confirmedBooking) {
    return (
      <div style={{ padding: 24, textAlign: "center", maxWidth: 480, margin: "0 auto" }}>
        <CheckCircle2 size={56} color={C.success} style={{ marginBottom: 12 }} />
        <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 6 }}>{t("booking_confirmed_label")}</div>
        <div style={{ color: C.inkSoft, marginBottom: 20 }}>{t("booking_id_label")} {confirmedBooking.id}</div>

        <Card style={{ textAlign: "left", marginBottom: 16 }}>
          <InfoRow label={t("equipment_label")} value={confirmedBooking.equipmentName} />
          <InfoRow label={t("condition_rating")} value={`${cond.overall} (${cond.score}%)`} />
          <InfoRow label={t("date_label")} value={dateLabel(confirmedBooking.date, t)} />
          <InfoRow label="Dealer Name" value={L(dealer.name, lang)} />
          <InfoRow label="Dealer Contact" value={`${dealer.contactPerson} (${dealer.phone})`} />
          <InfoRow label={t("delivery_label")} value={confirmedBooking.location} />
          <InfoRow label="Pricing Terms" value="Direct dealer hire (No per-hour price meter)" />
        </Card>

        <a
          href={`tel:${dealer.phone}`}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            padding: "12px 16px",
            background: "#059669",
            color: "#FFFFFF",
            borderRadius: 12,
            fontWeight: 800,
            fontSize: 14,
            textDecoration: "none",
            marginBottom: 10,
          }}
        >
          <Phone size={18} />
          <span>{t("call_dealer_now")}</span>
        </a>

        <SecondaryButton full onClick={() => window.print()}><FileText size={16} />{t("download_print_receipt")}</SecondaryButton>
        <PrimaryButton full style={{ marginTop: 10 }} onClick={goHome}>{t("back_to_home")}</PrimaryButton>
      </div>
    );
  }

  return (
    <div>
      <TopBar title={t("booking_tool_inquiry_title")} onBack={() => (step === 1 ? back() : setStep(step - 1))} />
      <div style={{ padding: 20, maxWidth: 520, margin: "0 auto" }}>
        <StepDots step={step} total={2} />

        {step === 1 && (
          <Card>
            <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 4, color: C.ink }}>1. Check Condition & Required Date</div>
            <div style={{ fontSize: 12.5, color: C.inkSoft, marginBottom: 14 }}>
              Confirm inspected condition before finalizing dealer request:
            </div>

            {/* Condition Summary Box */}
            <div style={{ background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 10, padding: "12px 14px", marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 800, fontSize: 13, color: "#166534" }}>{t("condition_score")}: {cond.score}%</span>
                <span style={{ fontSize: 11.5, background: "#DCFCE7", color: "#15803D", fontWeight: 700, padding: "2px 8px", borderRadius: 4 }}>
                  {cond.overall}
                </span>
              </div>
              <div style={{ fontSize: 12.5, color: "#14532D", marginTop: 4 }}>
                • {cond.windingHealth}
              </div>
              <div style={{ fontSize: 12.5, color: "#14532D", marginTop: 2 }}>
                • {cond.waterDischargeRate} · {cond.deliveryHead}
              </div>
            </div>

            <FieldRow label={t("date_label")}>
              <div style={{ display: "flex", gap: 8 }}>
                {["Today", "Tomorrow", "Day after"].map((d) => {
                  const isSel = date === d;
                  return (
                    <SecondaryButton
                      key={d}
                      active={isSel}
                      onClick={() => setDate(d)}
                      style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontWeight: isSel ? 800 : 600 }}
                    >
                      {isSel && <Check size={14} color={C.primary} />}
                      {dateLabel(d, t)}
                    </SecondaryButton>
                  );
                })}
              </div>
            </FieldRow>

            <div style={{ marginTop: 14, marginBottom: 16, display: "flex", alignItems: "flex-start", gap: 8 }}>
              <input
                type="checkbox"
                id="cond-agree"
                checked={conditionAgreed}
                onChange={(e) => setConditionAgreed(e.target.checked)}
                style={{ width: 18, height: 18, marginTop: 2, cursor: "pointer", accentColor: C.leaf }}
              />
              <label htmlFor="cond-agree" style={{ fontSize: 12.5, color: C.ink, cursor: "pointer" }}>
                I have reviewed the condition inspection details and agree to rent directly via dealer agreement.
              </label>
            </div>

            <PrimaryButton full disabled={!conditionAgreed} onClick={() => setStep(2)}>
              {t("continue")}
            </PrimaryButton>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 4, color: C.ink }}>2. Delivery / Farm Site & Dealer Request</div>
            <div style={{ fontSize: 12.5, color: C.inkSoft, marginBottom: 14 }}>
              Specify your farm location for dealer delivery or pickup:
            </div>

            <FieldRow label={t("your_farm_location")}>
              <input
                style={inputStyle}
                placeholder={t("location_placeholder")}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </FieldRow>

            <div style={{ marginTop: 6, marginBottom: 14 }}>
              <button
                type="button"
                onClick={autoDetectLoc}
                disabled={detectingLoc}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: C.leafLight,
                  color: C.primary,
                  border: `1px solid ${C.leaf}`,
                  borderRadius: 8,
                  padding: "6px 12px",
                  fontSize: 12.5,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {detectingLoc ? <Loader2 size={14} className="bhm-spin" /> : <Navigation size={14} />}
                {detectingLoc ? t("detecting_location") : t("auto_detect_location_btn")}
              </button>
            </div>

            <FieldRow label="Farmer Requirement Notes (Optional)">
              <textarea
                style={{ ...inputStyle, minHeight: 70, resize: "vertical" }}
                placeholder="e.g. Need 300ft bore cable lowering or assistance with well motor starter setup..."
                value={farmerNotes}
                onChange={(e) => setFarmerNotes(e.target.value)}
              />
            </FieldRow>

            {/* Direct Dealer Contact Box */}
            <div style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 10, padding: "12px", marginBottom: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: C.ink }}>Connecting with Dealer:</div>
              <div style={{ fontSize: 12.5, color: "#1E3A8A", fontWeight: 700, marginTop: 2 }}>{L(dealer.name, lang)}</div>
              <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 2 }}>👤 {dealer.contactPerson} · 📞 {dealer.phone}</div>
              <div style={{ fontSize: 11.5, color: "#059669", fontWeight: 700, marginTop: 4 }}>
                ℹ️ Direct negotiation & hire terms upon contact. Zero per-hour timer.
              </div>
            </div>

            <PrimaryButton full onClick={handleConfirmToolRental}>
              Confirm & Connect with Dealer
            </PrimaryButton>
          </Card>
        )}
      </div>
    </div>
  );
}

function EquipmentDetailScreen({ back, go, selectedEquipment: eq, lang }) {
  const t = useT();
  if (!eq) {
    return (
      <div>
        <TopBar title={t("title_equipment_detail")} onBack={back} />
        <div style={{ padding: 24, textAlign: "center", maxWidth: 480, margin: "0 auto" }}>
          <Tractor size={48} color={C.leaf} style={{ marginBottom: 12 }} />
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{t("no_equipment_selected")}</div>
          <div style={{ color: C.inkSoft, fontSize: 13, marginBottom: 16 }}>{t("try_different_category")}</div>
          <PrimaryButton full onClick={() => go("equipment")}>{t("title_equipment")}</PrimaryButton>
        </div>
      </div>
    );
  }
  return (
    <div>
      <TopBar title={t("title_equipment_detail")} onBack={back} />
      <div style={{ padding: 20, maxWidth: 560, margin: "0 auto" }}>
        <Card style={{ marginBottom: 16 }}>
          <div style={{ borderRadius: 14, overflow: "hidden", marginBottom: 14 }}>
            <img src={eq.image || equipmentPhoto(eq.cat, eq)} alt={L(eq.name, lang)} referrerPolicy="no-referrer" style={{ width: "100%", height: 200, objectFit: "cover", display: "block" }} />
          </div>
          <div style={{ fontWeight: 800, fontSize: 19 }}>{L(eq.name, lang)}</div>
          <div style={{ fontSize: 13.5, color: C.inkSoft, marginBottom: 8, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span>{L(eq.brand, lang)} · {L(eq.power, lang)}</span>
            <span style={{ fontSize: 12, fontWeight: 700, background: C.leafLight, color: C.primary, padding: "2px 8px", borderRadius: 6 }}>
              {getEquipmentCategoryLabel(eq.cat, t)}
            </span>
          </div>
          <div style={{ display: "flex", gap: 12, fontSize: 13, color: C.inkSoft, marginBottom: 4 }}>
            <Stars rating={eq.rating} /><span>· {eq.reviews} {t("reviews_word")}</span>
          </div>
          <div style={{ fontSize: 13, color: C.inkSoft, display: "flex", alignItems: "center", gap: 4 }}><MapPin size={13} />{L(eq.location, lang)} · {eq.distance} km {t("away")}</div>
        </Card>
        <Card style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 700, marginBottom: 10 }}>{t("specifications")}</div>
          {L(eq.specs, lang).map((s: string, i: number) => (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 6, fontSize: 13.5 }}>
              <Check size={16} color={C.leaf} style={{ marginTop: 1, flexShrink: 0 }} />{s}
            </div>
          ))}
        </Card>

        <Card style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 700, marginBottom: 10 }}>{t("owner_rental_info")}</div>
          <InfoRow label={t("owner_label")} value={L(eq.owner, lang)} />
          <InfoRow label={t("rental_price_label")} value={`${inr(eq.priceHour)}${t("per_hour")}, ${inr(eq.priceDay)}${t("per_day")}`} />
          <InfoRow label={t("security_deposit_label")} value={inr(eq.deposit)} />
          <InfoRow label={t("driver_label")} value={eq.driver ? t("driver_available_on_request") : t("driver_not_available_self")} />
        </Card>

        <PrimaryButton full onClick={() => go("equipmentBooking")}>{t("rent_now")}</PrimaryButton>
      </div>
    </div>
  );
}

function EquipmentBookingScreen({ back, selectedEquipment: eq, createEquipmentBooking, notify, goHome, lang, profile }: any) {
  const t = useT();
  const [step, setStep] = useState(1); // 1 date/time, 2 duration, 3 driver, 4 location, 5 summary, 6 payment, 7 confirmed
  const [date, setDate] = useState("Tomorrow");
  const [startTime, setStartTime] = useState("8:00 AM");
  const [duration, setDuration] = useState(4);
  const [withDriver, setWithDriver] = useState(eq?.driver ? true : false);
  const [location, setLocation] = useState(profile?.location || "");
  const [detectingLoc, setDetectingLoc] = useState(false);
  const [delivery, setDelivery] = useState(true);
  const [payMethod, setPayMethod] = useState("UPI");
  const [processing, setProcessing] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [booking, setBooking] = useState<any>(null);
  const [locError, setLocError] = useState("");

  const autoDetectBookingLoc = async () => {
    setDetectingLoc(true);
    try {
      const res = await getPreciseLocation();
      setLocation(res.formatted);
      setLocError("");
      notify?.(`${t("precise_location_detected")}: ${res.formatted}`);
    } catch {
      notify?.(t("location_detect_failed") || "Could not detect GPS location");
    } finally {
      setDetectingLoc(false);
    }
  };

  if (!eq) {
    return (
      <div>
        <TopBar title={t("title_book_equipment")} onBack={back} />
        <div style={{ padding: 24, textAlign: "center", maxWidth: 480, margin: "0 auto" }}>
          <Tractor size={48} color={C.leaf} style={{ marginBottom: 12 }} />
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{t("no_equipment_selected")}</div>
          <div style={{ color: C.inkSoft, fontSize: 13, marginBottom: 16 }}>{t("try_different_category")}</div>
          <PrimaryButton full onClick={() => go("equipment")}>{t("title_equipment")}</PrimaryButton>
        </div>
      </div>
    );
  }

  const needsAddress = withDriver || delivery;

  const driverCharge = withDriver ? 500 : 0;
  const deliveryCharge = !withDriver && delivery ? 200 : 0;
  const rentalCost = eq.priceHour * duration;
  const total = rentalCost + driverCharge + deliveryCharge + eq.deposit;

  const stepBack = () => (step === 1 ? back() : setStep(step - 1));

  const goSummary = () => {
    if (needsAddress && !location.trim()) { setLocError(t("enter_location_error")); return; }
    setLocError("");
    setStep(5);
  };

  const finishPayment = () => {
    setTimeout(() => {
      const b = createEquipmentBooking({
        equipmentName: L(eq.name, lang), equipmentCat: eq.cat, date, startTime, duration, withDriver,
        location: needsAddress ? location : "", delivery, pickupPhone: !needsAddress ? eq.ownerPhone : "",
        rentalCost, driverCharge, deliveryCharge, deposit: eq.deposit, total, payMethod,
      });
      setBooking(b);
      setProcessing(false);
      setStep(7);
      notify(t("payment_successful") || "Payment successful");
    }, 1700);
  };

  const pay = () => {
    if (payMethod === "UPI") {
      setRedirecting(true);
      setTimeout(() => {
        setRedirecting(false);
        setProcessing(true);
        finishPayment();
      }, 1600);
    } else {
      setProcessing(true);
      finishPayment();
    }
  };

  if (step === 7 && booking) {
    return (
      <div style={{ padding: 24, textAlign: "center", maxWidth: 480, margin: "0 auto" }}>
        <CheckCircle2 size={56} color={C.success} style={{ marginBottom: 12 }} />
        <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 6 }}>{t("booking_confirmed_label")}</div>
        <div style={{ color: C.inkSoft, marginBottom: 20 }}>{t("booking_id_label")} {booking.id}</div>
        <Card style={{ textAlign: "left", marginBottom: 16 }}>
          <InfoRow label={t("equipment_label")} value={booking.equipmentName} />
          <InfoRow label={t("date_time_label")} value={`${dateLabel(booking.date, t)}, ${booking.startTime}`} />
          <InfoRow label={t("duration_label")} value={`${booking.duration} ${t("hours_suffix")}`} />
          <InfoRow label={t("driver_label")} value={booking.withDriver ? t("with_driver_prefix") + (L(DRIVERS[0]?.name, lang) || "Driver") : t("self_operated")} />
          {booking.location && <InfoRow label={t("delivery_label")} value={`${t("deliver_to_prefix")} ${booking.location}`} />}
          {booking.pickupPhone && <InfoRow label={t("pickup_contact_label")} value={booking.pickupPhone} />}
          <InfoRow label={t("total_paid")} value={inr(booking.total)} />
          <InfoRow label={t("payment_status")} value={t("paid_status")} />
        </Card>
        <SecondaryButton full onClick={() => window.print()}><FileText size={16} />{t("download_print_receipt")}</SecondaryButton>
        <PrimaryButton full style={{ marginTop: 10 }} onClick={goHome}>{t("back_to_home")}</PrimaryButton>
      </div>
    );
  }

  return (
    <div>
      <TopBar title={t("title_book_equipment")} onBack={stepBack} />
      <div style={{ padding: 20, maxWidth: 520, margin: "0 auto" }}>
        <StepDots step={step} total={6} />

        {step === 1 && (
          <Card>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>{t("select_date_start_time")}</div>
            <FieldRow label={t("date_label")}>
              <div style={{ display: "flex", gap: 8 }}>
                {["Today", "Tomorrow", "Day after"].map((d) => {
                  const isSel = date === d;
                  return (
                    <SecondaryButton key={d} active={isSel} onClick={() => setDate(d)} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontWeight: isSel ? 800 : 600 }}>
                      {isSel && <Check size={14} color={C.primary} />}
                      {dateLabel(d, t)}
                    </SecondaryButton>
                  );
                })}
              </div>
            </FieldRow>
            <FieldRow label={t("start_time_label")}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {["6:00 AM", "8:00 AM", "10:00 AM", "1:00 PM", "3:00 PM"].map((tm) => {
                  const isSel = startTime === tm;
                  return (
                    <SecondaryButton key={tm} active={isSel} onClick={() => setStartTime(tm)} style={{ padding: "9px 12px", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontWeight: isSel ? 800 : 600 }}>
                      {isSel && <Check size={14} color={C.primary} />}
                      {tm}
                    </SecondaryButton>
                  );
                })}
              </div>
            </FieldRow>
            <PrimaryButton full onClick={() => setStep(2)}>{t("continue")}</PrimaryButton>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>{t("select_duration")}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
              <button onClick={() => setDuration(Math.max(1, duration - 1))} style={circleBtnStyle}>-</button>
              <div style={{ fontSize: 24, fontWeight: 800, minWidth: 70, textAlign: "center" }}>{duration}h</div>
              <button onClick={() => setDuration(Math.min(12, duration + 1))} style={circleBtnStyle}>+</button>
            </div>
            <div style={{ fontSize: 13, color: C.inkSoft, marginBottom: 16 }}>{t("estimated_rental_cost")} <b>{inr(eq.priceHour * duration)}</b></div>
            <PrimaryButton full onClick={() => setStep(3)}>{t("continue")}</PrimaryButton>
          </Card>
        )}

        {step === 3 && (
          <Card>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>{t("choose_driver_option")}</div>
            {!eq.driver && <div style={{ background: C.sky, padding: 10, borderRadius: 10, fontSize: 12.5, marginBottom: 12 }}>{t("no_driver_notice")}</div>}
            <div style={{ display: "grid", gap: 10, marginBottom: 16 }}>
              <SecondaryButton active={withDriver} onClick={() => eq.driver && setWithDriver(true)} style={{ justifyContent: "flex-start", gap: 8, fontWeight: withDriver ? 800 : 600 }}>
                {withDriver && <Check size={16} color={C.primary} />}
                {t("with_driver")} (+{inr(500)})
              </SecondaryButton>
              <SecondaryButton active={!withDriver} onClick={() => setWithDriver(false)} style={{ justifyContent: "flex-start", gap: 8, fontWeight: !withDriver ? 800 : 600 }}>
                {!withDriver && <Check size={16} color={C.primary} />}
                {t("without_driver")}
              </SecondaryButton>
            </div>
            {withDriver && (
              <Card style={{ background: C.sky, marginBottom: 16 }}>
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 999, background: C.leafLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: C.primary }}>
                    {(L(DRIVERS[0]?.name, lang) || "D").split(" ").map((w: string) => w[0]).slice(0, 2).join("")}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{L(DRIVERS[0]?.name, lang)}</div>
                    <div style={{ fontSize: 12, color: C.inkSoft }}>{L(DRIVERS[0]?.exp, lang)} {t("driver_experience_word")} · {L(DRIVERS[0]?.langs, lang)}</div>
                    <div style={{ fontSize: 12, color: C.inkSoft }}><Stars rating={DRIVERS[0]?.rating} /> · {L(DRIVERS[0]?.note, lang)}</div>
                  </div>
                  <button onClick={() => notify?.(t("calling_driver_demo"))} style={{ background: C.leaf, border: "none", borderRadius: 999, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><Phone size={16} color="#fff" /></button>
                </div>
              </Card>
            )}
            <PrimaryButton full onClick={() => setStep(4)}>{t("continue")}</PrimaryButton>
          </Card>
        )}

        {step === 4 && (
          <Card>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>{t("delivery_location")}</div>

            {withDriver && (
              <div style={{ background: C.sky, padding: 10, borderRadius: 10, fontSize: 12.5, marginBottom: 16 }}>{t("driver_delivers_note")}</div>
            )}

            {!withDriver && (
              <FieldRow label={t("equipment_delivery")}>
                <div style={{ display: "flex", gap: 8 }}>
                  <SecondaryButton active={delivery} onClick={() => setDelivery(true)} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontWeight: delivery ? 800 : 600 }}>
                    {delivery && <Check size={14} color={C.primary} />}
                    {t("deliver_to_farm")} (+{inr(200)})
                  </SecondaryButton>
                  <SecondaryButton active={!delivery} onClick={() => setDelivery(false)} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontWeight: !delivery ? 800 : 600 }}>
                    {!delivery && <Check size={14} color={C.primary} />}
                    {t("i_will_collect")}
                  </SecondaryButton>
                </div>
              </FieldRow>
            )}

            {needsAddress ? (
              <div>
                <FieldRow label={t("your_farm_location")}>
                  <input style={inputStyle} placeholder={t("location_placeholder")} value={location} onChange={(e) => { setLocation(e.target.value); setLocError(""); }} />
                </FieldRow>
                <div style={{ marginTop: 6, marginBottom: 12 }}>
                  <button
                    type="button"
                    onClick={autoDetectBookingLoc}
                    disabled={detectingLoc}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      background: C.leafLight,
                      color: C.primary,
                      border: `1px solid ${C.leaf}`,
                      borderRadius: 8,
                      padding: "6px 12px",
                      fontSize: 12.5,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {detectingLoc ? <Loader2 size={14} className="bhm-spin" /> : <Navigation size={14} />}
                    {detectingLoc ? t("detecting_location") : t("auto_detect_location_btn")}
                  </button>
                </div>
              </div>
            ) : (
              <Card style={{ background: C.sky, marginTop: 4, marginBottom: 4 }}>
                <div style={{ fontSize: 12.5, color: C.inkSoft, marginBottom: 10 }}>{t("self_pickup_note")}</div>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 999, background: C.leafLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Phone size={17} color={C.primary} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 11.5, color: C.inkSoft }}>{t("pickup_contact_label")}</div>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>{eq.ownerPhone}</div>
                  </div>
                  <a href={`tel:${eq.ownerPhone}`} style={{ background: C.leaf, border: "none", borderRadius: 999, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
                    <Phone size={16} color="#fff" />
                  </a>
                </div>
              </Card>
            )}

            {locError && <div style={{ color: C.danger, fontSize: 13, marginBottom: 10, marginTop: 8 }}>{locError}</div>}
            <PrimaryButton full onClick={goSummary} style={{ marginTop: 12 }}>{t("continue")}</PrimaryButton>
          </Card>
        )}

        {step === 5 && (
          <Card>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>{t("booking_summary")}</div>
            <InfoRow label={t("equipment_label")} value={L(eq.name, lang)} />
            <InfoRow label={t("date_time_label")} value={`${dateLabel(date, t)}, ${startTime}`} />
            <InfoRow label={t("duration_label")} value={`${duration} ${t("hours_suffix")}`} />
            <InfoRow label={t("driver_label")} value={withDriver ? L(DRIVERS[0]?.name, lang) : t("self_operated")} />
            <InfoRow label={t("delivery_label")} value={needsAddress ? `${t("deliver_to_prefix")} ${location}` : t("self_pickup_label")} />
            {!needsAddress && <InfoRow label={t("pickup_contact_label")} value={eq.ownerPhone} />}
            <div style={{ borderTop: `1px dashed ${C.border}`, margin: "12px 0" }} />
            <PriceLine label={`${t("rental_label")} (${inr(eq.priceHour)} x ${duration}h)`} value={rentalCost} />
            {withDriver && <PriceLine label={t("driver_charge_label")} value={driverCharge} />}
            {!withDriver && delivery && <PriceLine label={t("delivery_charge_label")} value={deliveryCharge} />}
            <PriceLine label={t("security_deposit_refundable")} value={eq.deposit} />
            <div style={{ borderTop: `1px solid ${C.border}`, margin: "10px 0" }} />
            <PriceLine label={t("total_label")} value={total} bold />
            <PrimaryButton full style={{ marginTop: 14 }} onClick={() => setStep(6)}>{t("proceed_to_payment")}</PrimaryButton>
          </Card>
        )}

        {step === 6 && (
          <Card>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>{t("choose_payment_method")}</div>
            <div style={{ display: "grid", gap: 10, marginBottom: 16 }}>
              {[["UPI", t("upi"), Wallet], ["Debit / Credit Card", t("debit_credit_card"), CreditCard], ["Net Banking", t("net_banking"), Building2], ["Pay on delivery (demo)", t("pay_on_delivery_demo"), IndianRupee]].map(([m, label, Icon]: any) => {
                const isSel = payMethod === m;
                return (
                  <SecondaryButton key={m} active={isSel} onClick={() => setPayMethod(m)} style={{ justifyContent: "space-between", fontWeight: isSel ? 800 : 600 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Icon size={17} />
                      {label}
                    </div>
                    {isSel && <Check size={16} color={C.primary} />}
                  </SecondaryButton>
                );
              })}
            </div>
            <div style={{ background: C.sky, padding: 12, borderRadius: 10, marginBottom: 16, display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
              <span>{t("amount_to_pay")}</span><span>{inr(total)}</span>
            </div>
            {redirecting ? (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "14px 0", background: C.leafLight, borderRadius: 12, marginBottom: 4 }}>
                <Loader2 size={18} className="spin" color={C.primary} />
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontWeight: 700, fontSize: 13.5, color: C.primary }}>{t("redirecting_upi")}</div>
                  <div style={{ fontSize: 11.5, color: C.inkSoft }}>{t("opening_app_for")} UPI {t("to_complete_payment")}</div>
                </div>
              </div>
            ) : (
              <PrimaryButton full onClick={pay} disabled={processing}>
                {processing ? <><Loader2 size={18} className="spin" />{t("processing_payment")}</> : t("pay_now")}
              </PrimaryButton>
            )}
          </Card>
        )}
      </div>
      <style>{`.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

function StepDots({ step, total }: { step: number; total: number }) {
  return (
    <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{ flex: 1, height: 5, borderRadius: 999, background: i < step ? C.leaf : C.border }} />
      ))}
    </div>
  );
}

function PriceLine({ label, value, bold }: { label: string; value: number; bold?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: bold ? 16 : 13.5, fontWeight: bold ? 800 : 500 }}>
      <span>{label}</span><span>{inr(value)}</span>
    </div>
  );
}

const circleBtnStyle = { width: 40, height: 40, borderRadius: 999, border: `1.5px solid ${C.border}`, background: "#fff", fontSize: 20, fontWeight: 800, cursor: "pointer", color: C.primary };

function MyRentalsScreen({ back, equipmentBookings, lang }: any) {
  const t = useT();
  const groups: Record<string, any[]> = {
    Upcoming: equipmentBookings.filter((b: any) => b.status === "Upcoming"),
    Active: equipmentBookings.filter((b: any) => b.status === "Active"),
    Completed: equipmentBookings.filter((b: any) => b.status === "Completed"),
    Cancelled: equipmentBookings.filter((b: any) => b.status === "Cancelled"),
  };
  return (
    <div>
      <TopBar title={t("title_my_rentals")} onBack={back} />
      <div style={{ padding: 20, maxWidth: 640, margin: "0 auto" }}>
        {equipmentBookings.length === 0 && <EmptyState icon={Tractor} title={t("no_rentals_title")} body={t("no_rentals_body")} />}
        {Object.entries(groups).map(([label, list]) => list.length > 0 && (
          <div key={label} style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: C.inkSoft, marginBottom: 8 }}>{statusLabel(label, t).toUpperCase()}</div>
            <div style={{ display: "grid", gap: 10 }}>
              {list.map((b: any) => (
                <Card key={b.id}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <div style={{ fontWeight: 700 }}>{L(b.equipmentName, lang)}</div>
                    <Badge tone={b.status === "Upcoming" ? "leaf" : "neutral"}>{statusLabel(b.status, t)}</Badge>
                  </div>
                  <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 4 }}>
                    {dateLabel(b.date, t)} · {b.startTime} · {b.duration}h · {b.withDriver ? t("with_driver") : t("self_operated")}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginTop: 6 }}>{inr(b.total)} — {t("booking_word")} {b.id}</div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MarketScreen({ back, go, selectedCrop, setSelectedCrop, setSelectedMarket, lang }: any) {
  const t = useT();
  const sorted = [...MARKETS].sort((a, b) => a.distance - b.distance);
  return (
    <div>
      <TopBar
        title={t("f_market")}
        onBack={back}
        right={
          <button
            onClick={() => go("myMarket")}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, fontWeight: 700, color: C.primary }}
          >
            {t("my_market_btn") || t("title_my_market")}
          </button>
        }
      />
      <div style={{ padding: "16px 20px 40px", maxWidth: 1100, margin: "0 auto" }}>
        {/* Real-time stock-inspired mandi terminal */}
        <div style={{ marginBottom: 24 }}>
          <MarketStockTerminal
            lang={lang}
            onBookSlot={() => go("marketSlot")}
            onSellPeer={() => go("marketSell")}
            onSelectCommodity={(com) => setSelectedCrop(com.id)}
          />
        </div>

        {/* Selected Crop Indicator Bar */}
        <div style={{ background: C.leafLight, border: `1px solid ${C.border}`, borderRadius: 12, padding: "10px 14px", marginBottom: 14, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 18 }}>🌱</span>
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: C.primary, textTransform: "uppercase" }}>{lang === "te" ? "ప్రస్తుతం ఎంచుకున్న పంట" : lang === "hi" ? "वर्तमान चयनित फसल" : "Currently Selected Crop"}</div>
              <div style={{ fontSize: 15, fontWeight: 800, color: C.primary }}>{getCropLabel(selectedCrop || "cotton", lang)}</div>
            </div>
          </div>
          <div style={{ background: C.primary, color: "#fff", fontSize: 11.5, fontWeight: 700, padding: "4px 10px", borderRadius: 6, display: "flex", alignItems: "center", gap: 4 }}>
            <Check size={12} /> {lang === "te" ? "సక్రియం" : lang === "hi" ? "सक्रिय" : "Active"}
          </div>
        </div>

        <div style={{ fontSize: 13, fontWeight: 700, color: C.inkSoft, marginBottom: 8 }}>{t("market_select_crop")}</div>
        <div style={{ marginBottom: 12 }}>
          <select
            value={selectedCrop || "cotton"}
            onChange={(e) => setSelectedCrop(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 14px",
              borderRadius: 12,
              border: `1.5px solid ${C.leaf}`,
              background: "#fff",
              fontSize: 14,
              fontWeight: 700,
              color: C.primary,
              cursor: "pointer",
              outline: "none"
            }}
          >
            {SELLABLE_CROPS.map((c) => (
              <option key={`mkt-sel-${c.key}`} value={c.key}>
                {t(c.tkey) || c.name}
              </option>
            ))}
          </select>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
          {SELLABLE_CROPS.map((c) => {
            const isSelected = selectedCrop === c.key;
            return (
              <SecondaryButton
                key={c.key}
                active={isSelected}
                onClick={() => setSelectedCrop(c.key)}
                style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
              >
                {isSelected && <Check size={14} color={C.primary} />}
                {t(c.tkey) || c.name}
              </SecondaryButton>
            );
          })}
        </div>
        <div style={{ display: "grid", gap: 12 }}>
          {sorted.map((m) => {
            const canonicalKey = getCropExtendedData(selectedCrop).key;
            const c = getMarketCropData(m, canonicalKey);
            const currentCropObj = SELLABLE_CROPS.find((item) => item.key === canonicalKey) || SELLABLE_CROPS.find((item) => item.key === selectedCrop);
            const cropName = currentCropObj ? t(currentCropObj.tkey) : getCropExtendedData(selectedCrop).name?.[lang as "te" | "hi"] || selectedCrop;
            return (
              <Card key={m.id} onClick={() => { setSelectedMarket(m); go("marketDetail"); }} style={{ cursor: "pointer" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{L(m.name, lang)}</div>
                    <div style={{ fontSize: 12.5, color: C.inkSoft, display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
                      <MapPin size={13} color={C.primary} />{L(m.location, lang)} · {m.distance} km {t("away")}
                    </div>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, background: C.leafLight, color: C.primary, padding: "3px 8px", borderRadius: 6 }}>
                    {cropName}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 12 }}>
                  <div>
                    <div style={{ fontSize: 11.5, color: C.inkSoft, fontWeight: 600 }}>{t("best_price")}</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: C.primary }}>
                      {inr(c?.price || 0)} <span style={{ fontSize: 12, fontWeight: 600, color: C.inkSoft }}>{t("per_quintal")}</span>
                    </div>
                  </div>
                  <ChevronRight size={18} color={C.inkSoft} />
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MarketDetailScreen({ back, go, selectedMarket: m, selectedCrop, setSelectedCrop, lang }: any) {
  const t = useT();
  if (!m) return <div style={{ padding: 24 }}>{t("no_market_selected")}</div>;
  const canonicalKey = getCropExtendedData(selectedCrop).key;
  const currentCropObj = SELLABLE_CROPS.find((item) => item.key === canonicalKey) || SELLABLE_CROPS.find((item) => item.key === selectedCrop);
  const cropName = currentCropObj ? t(currentCropObj.tkey) : getCropExtendedData(selectedCrop).name?.[lang as "te" | "hi"] || selectedCrop;
  const cropData = getMarketCropData(m, canonicalKey);
  const price = cropData?.price || 7200;

  // Generate 30 days historical price trend data for recharts
  const historicalData = React.useMemo(() => {
    const data = [];
    const base = price;
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dayStr = d.toLocaleDateString(lang === "te" ? "te-IN" : lang === "hi" ? "hi-IN" : "en-US", { month: "short", day: "numeric" });
      // Pseudo-random fluctuation within +/- 3.5%
      const variance = Math.sin(i * 0.5) * (base * 0.025) + ((i % 3) - 1) * (base * 0.01);
      const dayPrice = Math.round(base + variance);
      data.push({ day: dayStr, price: dayPrice });
    }
    return data;
  }, [price, lang]);

  return (
    <div>
      <TopBar title={t("title_market_detail")} onBack={back} />
      <div style={{ padding: 20, maxWidth: 600, margin: "0 auto" }}>
        {/* Quick Crop Selector in Market Detail */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 6 }}>{t("market_select_crop")}</div>
          <select
            value={selectedCrop || "cotton"}
            onChange={(e) => setSelectedCrop?.(e.target.value)}
            style={{
              width: "100%",
              padding: "9px 12px",
              borderRadius: 10,
              border: `1.5px solid ${C.leaf}`,
              background: "#fff",
              fontSize: 13.5,
              fontWeight: 700,
              color: C.primary,
              marginBottom: 10,
              cursor: "pointer"
            }}
          >
            {SELLABLE_CROPS.map((c) => (
              <option key={`mkt-det-${c.key}`} value={c.key}>
                {t(c.tkey) || c.name}
              </option>
            ))}
          </select>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {SELLABLE_CROPS.map((c) => (
              <SecondaryButton
                key={c.key}
                active={selectedCrop === c.key}
                onClick={() => setSelectedCrop?.(c.key)}
                style={{ fontSize: 12, padding: "5px 12px" }}
              >
                {t(c.tkey) || c.name}
              </SecondaryButton>
            ))}
          </div>
        </div>

        <Card style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 4 }}>{L(m.name, lang)}</div>
          <div style={{ fontSize: 13, color: C.inkSoft, display: "flex", alignItems: "center", gap: 4, marginBottom: 12 }}>
            <MapPin size={13} color={C.primary} />{L(m.location, lang)} · {m.distance} km {t("away")}
          </div>
          <div style={{ background: C.sky, borderRadius: 10, padding: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 12, color: C.inkSoft, fontWeight: 600 }}>{t("current_crop")}: <strong style={{ color: C.ink }}>{cropName}</strong></div>
              <div style={{ fontSize: 20, fontWeight: 800, color: C.primary, marginTop: 2 }}>
                {inr(price)} <span style={{ fontSize: 12, fontWeight: 600, color: C.inkSoft }}>{t("per_quintal")}</span>
              </div>
            </div>
            <div style={{ textAlign: "right", fontSize: 11.5, color: C.inkSoft }}>
              <div>Min: {inr(price - 200)}</div>
              <div>Max: {inr(price + 250)}</div>
            </div>
          </div>
        </Card>

        {/* 30-Day Historical Price Trend Chart */}
        <Card style={{ marginBottom: 20, padding: 18 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: C.ink, display: "flex", alignItems: "center", gap: 6 }}>
              <TrendingUp size={18} color={C.primary} />
              {lang === "te" ? `గత 30 రోజుల ${cropName} ధరల ట్రెండ్` : lang === "hi" ? `पिछले 30 दिनों का ${cropName} मूल्य रुझान` : `30-Day Price Trend for ${cropName}`}
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, background: C.leafLight, color: C.primary, padding: "3px 8px", borderRadius: 999 }}>
              {lang === "te" ? "మండి ట్రెండ్" : lang === "hi" ? "मंडी रुझान" : "Mandi Analytics"}
            </span>
          </div>
          <div style={{ width: "100%", height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={historicalData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: C.inkSoft }} interval={5} />
                <YAxis domain={['auto', 'auto']} tick={{ fontSize: 10, fill: C.inkSoft }} />
                <Tooltip
                  contentStyle={{ background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, fontSize: 12 }}
                  formatter={(val: any) => [`₹${val} / Q`, lang === "te" ? "ధర" : lang === "hi" ? "मूल्य" : "Price"]}
                />
                <Bar dataKey="price" fill={C.primary} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div style={{ fontSize: 14, fontWeight: 800, color: C.inkSoft, marginBottom: 10 }}>{t("choose_selling_option") || "Choose How to Sell"}</div>

        <div style={{ display: "grid", gap: 12 }}>
          {/* Option 1: Visit Market Yourself */}
          <Card onClick={() => go("marketSlot")} style={{ cursor: "pointer", border: `1.5px solid ${C.border}` }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: C.leafLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Store size={22} color={C.primary} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{t("option_visit")}</div>
                <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 2 }}>{t("option_visit_desc")}</div>
              </div>
              <ChevronRight size={18} color={C.inkSoft} />
            </div>
          </Card>

          {/* Option 2: Request Doorstep Pickup / Delivery */}
          <Card onClick={() => go("marketPickup")} style={{ cursor: "pointer", border: `1.5px solid ${C.border}` }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "#fef3c7", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Truck size={22} color="#b45309" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{t("option_pickup")}</div>
                <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 2 }}>{t("option_pickup_desc")}</div>
              </div>
              <ChevronRight size={18} color={C.inkSoft} />
            </div>
          </Card>

          {/* Option 3: Sell Directly to Dealers & Buyers */}
          <Card onClick={() => go("marketSell")} style={{ cursor: "pointer", border: `1.5px solid ${C.border}` }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "#e0e7ff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Handshake size={22} color="#4338ca" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{t("option_peer")}</div>
                <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 2 }}>{t("option_peer_desc")}</div>
              </div>
              <ChevronRight size={18} color={C.inkSoft} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function MarketSlotBookingScreen({ back, go, goHome, selectedMarket: m, selectedCrop, createMarketBooking, lang }: any) {
  const t = useT();
  const [date, setDate] = useState("Today");
  const [timeSlot, setTimeSlot] = useState("8:00 AM - 10:00 AM");
  const [vehicle, setVehicle] = useState("vehicle_tractor");
  const [qty, setQty] = useState(5);
  const [passData, setPassData] = useState<any>(null);

  if (!m) return <div style={{ padding: 24 }}>{t("no_market_selected")}</div>;
  const currentCropObj = SELLABLE_CROPS.find((item) => item.key === selectedCrop);
  const cropName = currentCropObj ? t(currentCropObj.tkey) : selectedCrop;
  const price = m.crops?.[selectedCrop]?.price || 7200;
  const netValue = qty * price;

  const confirm = () => {
    const booking = createMarketBooking({
      type: "visit",
      marketName: L(m.name, lang),
      marketLocation: L(m.location, lang),
      crop: selectedCrop,
      cropName,
      qty,
      price,
      netValue,
      date,
      timeSlot,
      vehicle: t(vehicle),
      tokenNo: `TK-${Math.floor(100 + Math.random() * 900)}`,
    });
    setPassData(booking);
  };

  if (passData) {
    return (
      <div>
        <TopBar title={t("mandi_pass_title") || "Mandi Gate Entry Pass"} onBack={goHome} />
        <div style={{ padding: 20, maxWidth: 520, margin: "0 auto", textAlign: "center" }}>
          <CheckCircle2 size={52} color={C.success} style={{ margin: "0 auto 12px" }} />
          <div style={{ fontWeight: 800, fontSize: 19, marginBottom: 4 }}>{t("booking_confirmed")}</div>
          <div style={{ fontSize: 13, color: C.inkSoft, marginBottom: 16 }}>{t("mandi_pass_title")}</div>

          <Card style={{ textAlign: "left", background: "#f8fafc", border: `1.5px solid ${C.primary}`, marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: `1px dashed ${C.border}`, paddingBottom: 10, marginBottom: 10 }}>
              <div>
                <div style={{ fontSize: 11.5, color: C.inkSoft, fontWeight: 700 }}>{t("token_no")}</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: C.primary }}>{passData.tokenNo || "TK-482"}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11.5, color: C.inkSoft }}>Pass ID</div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{passData.id}</div>
              </div>
            </div>

            <InfoRow label={t("title_market")} value={passData.marketName} />
            <InfoRow label={t("date_label")} value={dateLabel(passData.date, t)} />
            <InfoRow label={t("time_label")} value={passData.timeSlot} />
            <InfoRow label={t("current_crop")} value={`${passData.cropName} (${passData.qty} ${t("quantity_quintals") || "q"})`} />
            <InfoRow label={t("vehicle_type_label")} value={passData.vehicle} />
            <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 8, marginTop: 8 }}>
              <InfoRow label={t("estimated_value")} value={inr(passData.netValue)} />
            </div>
          </Card>

          <SecondaryButton full onClick={() => window.print()} style={{ marginBottom: 10 }}>
            <FileText size={16} />{t("download_print_receipt")}
          </SecondaryButton>
          <div style={{ display: "flex", gap: 10 }}>
            <SecondaryButton full onClick={() => go("myMarket")}>{t("my_market_btn") || t("title_my_market")}</SecondaryButton>
            <PrimaryButton full onClick={goHome}>{t("back_to_home")}</PrimaryButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <TopBar title={t("title_market_slot")} onBack={back} />
      <div style={{ padding: 20, maxWidth: 520, margin: "0 auto" }}>
        <Card style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 800, fontSize: 16 }}>{L(m.name, lang)}</div>
          <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 2 }}>{cropName} · {inr(price)} / {t("per_quintal")}</div>
        </Card>

        <Card style={{ marginBottom: 16 }}>
          <FieldRow label={t("date_label")}>
            <div style={{ display: "flex", gap: 8 }}>
              {["Today", "Tomorrow", "Day after"].map((d) => (
                <SecondaryButton key={d} active={date === d} onClick={() => setDate(d)} style={{ flex: 1 }}>
                  {dateLabel(d, t)}
                </SecondaryButton>
              ))}
            </div>
          </FieldRow>

          <FieldRow label={t("time_label")}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {["8:00 AM - 10:00 AM", "10:00 AM - 12:00 PM", "1:00 PM - 3:00 PM", "3:00 PM - 5:00 PM"].map((tm) => (
                <SecondaryButton key={tm} active={timeSlot === tm} onClick={() => setTimeSlot(tm)} style={{ fontSize: 12, padding: "8px 10px" }}>
                  {tm}
                </SecondaryButton>
              ))}
            </div>
          </FieldRow>

          <FieldRow label={t("vehicle_type_label")}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                { key: "vehicle_tractor", icon: Tractor },
                { key: "vehicle_truck", icon: Truck },
                { key: "vehicle_auto", icon: Car },
                { key: "vehicle_bullcart", icon: CircleDot || Store },
              ].map(({ key, icon: Icon }) => (
                <SecondaryButton key={key} active={vehicle === key} onClick={() => setVehicle(key)} style={{ fontSize: 12, padding: "8px 10px", justifyContent: "flex-start" }}>
                  <Icon size={15} />{t(key)}
                </SecondaryButton>
              ))}
            </div>
          </FieldRow>

          <FieldRow label={t("quantity_quintals")}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={circleBtnStyle}>-</button>
              <input
                style={{ ...inputStyle, width: 80, textAlign: "center", fontWeight: 700, fontSize: 16 }}
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              />
              <button onClick={() => setQty(qty + 1)} style={circleBtnStyle}>+</button>
              <span style={{ fontSize: 13, color: C.inkSoft, fontWeight: 600 }}>{t("per_quintal")?.replace("/", "") || "Quintals"}</span>
            </div>
          </FieldRow>

          <div style={{ background: C.sky, borderRadius: 10, padding: 12, margin: "16px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13.5, fontWeight: 700 }}>{t("estimated_value")}:</span>
            <strong style={{ fontSize: 18, color: C.primary }}>{inr(netValue)}</strong>
          </div>

          <PrimaryButton full onClick={confirm}>{t("confirm_booking")}</PrimaryButton>
        </Card>
      </div>
    </div>
  );
}

function MarketPickupScreen({ back, go, goHome, selectedMarket: m, selectedCrop, createMarketBooking, profile, notify, lang }: any) {
  const t = useT();
  const [date, setDate] = useState("Tomorrow");
  const [location, setLocation] = useState(profile?.location || "Warangal Farm Plot #14");
  const [phone, setPhone] = useState(profile?.phone || "9876543210");
  const [qty, setQty] = useState(8);
  const [detectingLoc, setDetectingLoc] = useState(false);
  const [doneData, setDoneData] = useState<any>(null);

  if (!m) return <div style={{ padding: 24 }}>{t("no_market_selected")}</div>;
  const currentCropObj = SELLABLE_CROPS.find((item) => item.key === selectedCrop);
  const cropName = currentCropObj ? t(currentCropObj.tkey) : selectedCrop;
  const price = m.crops?.[selectedCrop]?.price || 7200;
  const grossValue = qty * price;
  const transportFee = Math.max(300, qty * 50);
  const netPayout = grossValue - transportFee;

  const handleDetectLoc = async () => {
    setDetectingLoc(true);
    try {
      const res = await getPreciseLocation();
      setLocation(res.formatted);
      notify?.(`${t("precise_location_detected")}: ${res.formatted}`);
    } catch {
      notify?.(t("location_detect_failed") || "Could not detect GPS location");
    } finally {
      setDetectingLoc(false);
    }
  };

  const confirm = () => {
    const booking = createMarketBooking({
      type: "pickup",
      marketName: L(m.name, lang),
      crop: selectedCrop,
      cropName,
      qty,
      price,
      grossValue,
      transportFee,
      netValue: netPayout,
      date,
      location,
      phone,
    });
    setDoneData(booking);
  };

  if (doneData) {
    return (
      <div>
        <TopBar title={t("title_market_pickup")} onBack={goHome} />
        <div style={{ padding: 20, maxWidth: 520, margin: "0 auto", textAlign: "center" }}>
          <CheckCircle2 size={52} color={C.success} style={{ margin: "0 auto 12px" }} />
          <div style={{ fontWeight: 800, fontSize: 19, marginBottom: 4 }}>{t("pickup_booking")}</div>
          <div style={{ fontSize: 13, color: C.inkSoft, marginBottom: 16 }}>{t("booking_id_label")} {doneData.id}</div>

          <Card style={{ textAlign: "left", marginBottom: 16 }}>
            <InfoRow label={t("delivery_location")} value={doneData.location} />
            <InfoRow label={t("date_label")} value={dateLabel(doneData.date, t)} />
            <InfoRow label={t("current_crop")} value={`${doneData.cropName} · ${doneData.qty} q`} />
            <InfoRow label={t("title_market")} value={doneData.marketName} />
            <InfoRow label={t("contact_number")} value={doneData.phone} />
            <div style={{ borderTop: `1px dashed ${C.border}`, margin: "10px 0" }} />
            <InfoRow label={t("estimated_value")} value={inr(doneData.grossValue)} />
            <InfoRow label={t("transport_fee")} value={`-${inr(doneData.transportFee)}`} />
            <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 6 }}>
              <InfoRow label={t("net_payable")} value={inr(doneData.netValue)} />
            </div>
          </Card>

          <div style={{ display: "flex", gap: 10 }}>
            <SecondaryButton full onClick={() => go("myMarket")}>{t("my_market_btn") || t("title_my_market")}</SecondaryButton>
            <PrimaryButton full onClick={goHome}>{t("back_to_home")}</PrimaryButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <TopBar title={t("title_market_pickup")} onBack={back} />
      <div style={{ padding: 20, maxWidth: 540, margin: "0 auto" }}>
        <Card style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 800, fontSize: 16 }}>{L(m.name, lang)}</div>
          <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 2 }}>{cropName} · {inr(price)} / {t("per_quintal")}</div>
        </Card>

        <Card style={{ marginBottom: 16 }}>
          <FieldRow label={t("pickup_address")}>
            <input style={inputStyle} value={location} onChange={(e) => setLocation(e.target.value)} placeholder={t("location_placeholder")} />
          </FieldRow>
          <div style={{ marginTop: 4, marginBottom: 12 }}>
            <button
              type="button"
              onClick={handleDetectLoc}
              disabled={detectingLoc}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: C.leafLight,
                color: C.primary,
                border: `1px solid ${C.leaf}`,
                borderRadius: 8,
                padding: "6px 12px",
                fontSize: 12.5,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {detectingLoc ? <Loader2 size={14} className="bhm-spin" /> : <Navigation size={14} />}
              {detectingLoc ? t("detecting_location") : t("auto_detect_location_btn")}
            </button>
          </div>

          <FieldRow label={t("date_label")}>
            <div style={{ display: "flex", gap: 8 }}>
              {["Today", "Tomorrow", "Day after"].map((d) => (
                <SecondaryButton key={d} active={date === d} onClick={() => setDate(d)} style={{ flex: 1 }}>
                  {dateLabel(d, t)}
                </SecondaryButton>
              ))}
            </div>
          </FieldRow>

          <FieldRow label={t("quantity_quintals")}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={circleBtnStyle}>-</button>
              <input
                style={{ ...inputStyle, width: 80, textAlign: "center", fontWeight: 700, fontSize: 16 }}
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              />
              <button onClick={() => setQty(qty + 1)} style={circleBtnStyle}>+</button>
              <span style={{ fontSize: 13, color: C.inkSoft, fontWeight: 600 }}>{t("per_quintal")?.replace("/", "") || "Quintals"}</span>
            </div>
          </FieldRow>

          <FieldRow label={t("contact_number")}>
            <input style={inputStyle} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile number" />
          </FieldRow>

          <div style={{ background: C.sky, borderRadius: 10, padding: 12, margin: "16px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
              <span>{t("estimated_value")}:</span>
              <span>{inr(grossValue)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: C.inkSoft, marginBottom: 6 }}>
              <span>{t("transport_fee")}:</span>
              <span>-{inr(transportFee)}</span>
            </div>
            <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 6, display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 15 }}>
              <span>{t("net_payable")}:</span>
              <span style={{ color: C.primary }}>{inr(netPayout)}</span>
            </div>
          </div>

          <PrimaryButton full onClick={confirm}>{t("request_pickup_btn")}</PrimaryButton>
        </Card>
      </div>
    </div>
  );
}

function MarketSellPeerScreen({ back, go, goHome, selectedCrop, setSelectedCrop, createMarketBooking, createCropListing, cropListings, notify, profile, lang }: any) {
  const t = useT();
  const [activeTab, setActiveTab] = useState("dealers"); // "dealers", "listCrop", "myListings"
  const [sellModalBuyer, setSellModalBuyer] = useState<any>(null);
  const [sellQty, setSellQty] = useState(5);

  // Form for posting listing
  const [listCrop, setListCrop] = useState(selectedCrop || "cotton");
  const [listQty, setListQty] = useState("10");
  const [listPrice, setListPrice] = useState("7400");
  const [listLocation, setListLocation] = useState(profile?.location || "Warangal");
  const [listPhone, setListPhone] = useState(profile?.phone || "9876543210");
  const [detectingGps, setDetectingGps] = useState(false);

  const filteredBuyers = PEER_BUYERS.filter((b) => b.crop.toLowerCase() === selectedCrop?.toLowerCase() || b.crop.toLowerCase() === "all");
  const buyersToShow = filteredBuyers.length > 0 ? filteredBuyers : PEER_BUYERS;

  const handleSellToDealer = () => {
    if (!sellModalBuyer) return;
    const netValue = sellQty * sellModalBuyer.priceOffer;
    createMarketBooking({
      type: "dealer",
      marketName: L(sellModalBuyer.name, lang),
      buyerName: L(sellModalBuyer.name, lang),
      crop: sellModalBuyer.crop,
      cropName: capitalize(sellModalBuyer.crop),
      qty: sellQty,
      price: sellModalBuyer.priceOffer,
      netValue,
      date: "Today",
      phone: sellModalBuyer.phone,
    });
    notify(t("dealer_sale_booking") || "Sale confirmed with dealer");
    setSellModalBuyer(null);
  };

  const handlePostListing = () => {
    const currentCropObj = SELLABLE_CROPS.find((item) => item.key === listCrop);
    const cropName = currentCropObj ? t(currentCropObj.tkey) : listCrop;
    createCropListing({
      crop: listCrop,
      cropName,
      qty: Number(listQty) || 10,
      price: Number(listPrice) || 7000,
      location: listLocation,
      phone: listPhone,
    });
    notify(t("listing_created"));
    setActiveTab("myListings");
  };

  const handleDetectGPS = async () => {
    setDetectingGps(true);
    try {
      const res = await getPreciseLocation();
      setListLocation(res.formatted);
      notify?.(`${t("precise_location_detected")}: ${res.formatted}`);
    } catch {
      notify?.(t("location_detect_failed") || "Could not detect GPS location");
    } finally {
      setDetectingGps(false);
    }
  };

  return (
    <div>
      <TopBar
        title={t("title_market_sell")}
        onBack={back}
        right={
          <button
            onClick={() => go("myMarket")}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, fontWeight: 700, color: C.primary }}
          >
            {t("my_market_btn") || t("title_my_market")}
          </button>
        }
      />
      <div style={{ padding: 20, maxWidth: 680, margin: "0 auto" }}>
        {/* Tab Navigator */}
        <div style={{ display: "flex", gap: 8, background: "#e8ede7", padding: 4, borderRadius: 12, marginBottom: 16 }}>
          <button
            onClick={() => setActiveTab("dealers")}
            style={{
              flex: 1, padding: "8px 10px", borderRadius: 8, border: "none", fontSize: 12.5, fontWeight: 700, cursor: "pointer",
              background: activeTab === "dealers" ? "#fff" : "transparent",
              color: activeTab === "dealers" ? C.primary : C.inkSoft,
              boxShadow: activeTab === "dealers" ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
            }}
          >
            {t("dealers_tab") || "Dealers & Buyers"}
          </button>
          <button
            onClick={() => setActiveTab("listCrop")}
            style={{
              flex: 1, padding: "8px 10px", borderRadius: 8, border: "none", fontSize: 12.5, fontWeight: 700, cursor: "pointer",
              background: activeTab === "listCrop" ? "#fff" : "transparent",
              color: activeTab === "listCrop" ? C.primary : C.inkSoft,
              boxShadow: activeTab === "listCrop" ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
            }}
          >
            {t("list_crop_tab") || "Post Crop Listing"}
          </button>
          <button
            onClick={() => setActiveTab("myListings")}
            style={{
              flex: 1, padding: "8px 10px", borderRadius: 8, border: "none", fontSize: 12.5, fontWeight: 700, cursor: "pointer",
              background: activeTab === "myListings" ? "#fff" : "transparent",
              color: activeTab === "myListings" ? C.primary : C.inkSoft,
              boxShadow: activeTab === "myListings" ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
            }}
          >
            {t("my_listings_tab") || "My Listings"} ({cropListings.length})
          </button>
        </div>

        {/* Tab 1: Dealers & Verified Buyers */}
        {activeTab === "dealers" && (
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.inkSoft, marginBottom: 10 }}>{t("nearby_buyer_requests")}</div>
            <div style={{ display: "grid", gap: 12 }}>
              {buyersToShow.map((b) => (
                <Card key={b.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 15 }}>{L(b.name, lang)}</div>
                      <div style={{ fontSize: 12.5, color: C.inkSoft, display: "flex", alignItems: "center", gap: 4, marginTop: 3 }}>
                        <MapPin size={13} color={C.primary} />{L(b.location, lang)} · {b.distance} km {t("away")}
                      </div>
                    </div>
                    {b.verified && (
                      <span style={{ fontSize: 11.5, fontWeight: 700, background: "#dbeafe", color: "#1e40af", padding: "3px 8px", borderRadius: 6, display: "inline-flex", alignItems: "center", gap: 3 }}>
                        <ShieldCheck size={13} />{t("verified_buyer")}
                      </span>
                    )}
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, background: C.sky, padding: 10, borderRadius: 10 }}>
                    <div>
                      <div style={{ fontSize: 11.5, color: C.inkSoft }}>Buying: <strong>{capitalize(b.crop)}</strong> ({b.qty})</div>
                      <div style={{ fontSize: 17, fontWeight: 800, color: C.primary, marginTop: 2 }}>
                        {inr(b.priceOffer)} <span style={{ fontSize: 11.5, fontWeight: 600, color: C.inkSoft }}>{t("per_quintal")}</span>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <a
                        href={`tel:${b.phone}`}
                        style={{
                          background: "#fff",
                          border: `1px solid ${C.border}`,
                          borderRadius: 8,
                          padding: "7px 10px",
                          display: "flex",
                          alignItems: "center",
                          gap: 4,
                          fontSize: 12,
                          fontWeight: 700,
                          color: C.ink,
                          textDecoration: "none",
                        }}
                      >
                        <Phone size={14} color={C.primary} /> {t("call_dealer") || "Call"}
                      </a>
                      <PrimaryButton
                        onClick={() => { setSellModalBuyer(b); setSellQty(5); }}
                        style={{ fontSize: 12, padding: "7px 12px" }}
                      >
                        {t("sell_to_dealer_btn") || "Sell to Dealer"}
                      </PrimaryButton>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Post Crop Listing */}
        {activeTab === "listCrop" && (
          <Card>
            <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 14 }}>{t("list_your_crop")}</div>
            <FieldRow label={t("current_crop")}>
              <select style={inputStyle} value={listCrop} onChange={(e) => setListCrop(e.target.value)}>
                {SELLABLE_CROPS.map((c) => (
                  <option key={c.key} value={c.key}>{t(c.tkey) || c.name}</option>
                ))}
              </select>
            </FieldRow>

            <FieldRow label={t("quantity_quintals")}>
              <input style={inputStyle} type="number" value={listQty} onChange={(e) => setListQty(e.target.value)} placeholder="e.g. 10" />
            </FieldRow>

            <FieldRow label={t("expected_price")}>
              <input style={inputStyle} type="number" value={listPrice} onChange={(e) => setListPrice(e.target.value)} placeholder={t("expected_price_placeholder") || "e.g. 7400"} />
            </FieldRow>

            <FieldRow label={t("pickup_address")}>
              <input style={inputStyle} value={listLocation} onChange={(e) => setListLocation(e.target.value)} />
            </FieldRow>
            <div style={{ marginTop: 4, marginBottom: 12 }}>
              <button
                type="button"
                onClick={handleDetectGPS}
                disabled={detectingGps}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: C.leafLight,
                  color: C.primary,
                  border: `1px solid ${C.leaf}`,
                  borderRadius: 8,
                  padding: "6px 12px",
                  fontSize: 12.5,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {detectingGps ? <Loader2 size={14} className="bhm-spin" /> : <Navigation size={14} />}
                {detectingGps ? t("detecting_location") : t("auto_detect_location_btn")}
              </button>
            </div>

            <FieldRow label={t("contact_number")}>
              <input style={inputStyle} value={listPhone} onChange={(e) => setListPhone(e.target.value)} />
            </FieldRow>

            <PrimaryButton full onClick={handlePostListing} style={{ marginTop: 14 }}>
              {t("create_listing")}
            </PrimaryButton>
          </Card>
        )}

        {/* Tab 3: My Active Listings */}
        {activeTab === "myListings" && (
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.inkSoft, marginBottom: 10 }}>{t("my_listings_tab") || "My Active Listings"}</div>
            {cropListings.length === 0 ? (
              <EmptyState icon={Store} title={t("no_market_activity")} body="" />
            ) : (
              <div style={{ display: "grid", gap: 10 }}>
                {cropListings.map((l: any) => (
                  <Card key={l.id}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: 15 }}>{l.cropName}</div>
                        <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 3 }}>
                          {l.qty} {t("quantity_quintals") || "quintals"} · {inr(l.price)} / {t("per_quintal")}
                        </div>
                        <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 2 }}>
                          {l.location} · {l.phone}
                        </div>
                      </div>
                      <Badge tone="leaf">{statusLabel(l.status || "Active", t)}</Badge>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal for selling directly to dealer */}
      {sellModalBuyer && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <Card style={{ maxWidth: 460, width: "100%", background: "#fff" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ fontWeight: 800, fontSize: 16 }}>{t("sell_to_dealer_btn") || "Sell to Dealer"}</div>
              <button onClick={() => setSellModalBuyer(null)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={18} /></button>
            </div>
            <div style={{ fontSize: 13, color: C.inkSoft, marginBottom: 14 }}>
              Dealer: <strong>{L(sellModalBuyer.name, lang)}</strong> · Crop: <strong>{capitalize(sellModalBuyer.crop)}</strong>
            </div>
            <InfoRow label="Offered Rate" value={`${inr(sellModalBuyer.priceOffer)} / quintal`} />
            <FieldRow label={t("quantity_quintals")}>
              <input style={inputStyle} type="number" min="1" value={sellQty} onChange={(e) => setSellQty(Math.max(1, Number(e.target.value) || 1))} />
            </FieldRow>
            <div style={{ background: C.sky, borderRadius: 10, padding: 12, margin: "14px 0", display: "flex", justifyContent: "space-between", fontWeight: 800 }}>
              <span>{t("net_payable")}:</span>
              <span style={{ color: C.primary }}>{inr(sellQty * sellModalBuyer.priceOffer)}</span>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <SecondaryButton full onClick={() => setSellModalBuyer(null)}>{t("helpline_close")}</SecondaryButton>
              <PrimaryButton full onClick={handleSellToDealer}>{t("confirm_booking")}</PrimaryButton>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

function MyMarketScreen({ back, go, marketBookings, cropListings, lang }: any) {
  const t = useT();
  const [filter, setFilter] = useState("all"); // "all", "visit", "pickup", "dealer", "listings"

  const filteredBookings = marketBookings.filter((b: any) => {
    if (filter === "all") return true;
    return b.type === filter;
  });

  return (
    <div>
      <TopBar title={t("title_my_market")} onBack={back} />
      <div style={{ padding: 20, maxWidth: 680, margin: "0 auto" }}>
        {/* Filter Pills */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 12, marginBottom: 12 }}>
          {[
            { key: "all", label: t("eqcat_all") || "All" },
            { key: "visit", label: t("visit_booking") || "Mandi Visits" },
            { key: "pickup", label: t("pickup_booking") || "Pickups" },
            { key: "dealer", label: t("dealer_sale_booking") || "Dealer Deals" },
            { key: "listings", label: t("my_listings_tab") || "Listings" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setFilter(item.key)}
              style={{
                flexShrink: 0,
                padding: "6px 14px",
                borderRadius: 999,
                border: `1.5px solid ${filter === item.key ? C.leaf : C.border}`,
                background: filter === item.key ? C.leafLight : "#fff",
                fontWeight: 700,
                fontSize: 12.5,
                cursor: "pointer",
                color: filter === item.key ? C.primary : C.inkSoft,
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {filter === "listings" ? (
          <div>
            {cropListings.length === 0 ? (
              <EmptyState icon={Store} title={t("no_market_activity")} body="" />
            ) : (
              <div style={{ display: "grid", gap: 10 }}>
                {cropListings.map((l: any) => (
                  <Card key={l.id}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ fontWeight: 800 }}>{l.cropName}</div>
                        <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 4 }}>
                          {l.qty} q · {inr(l.price)} / quintal · {l.location}
                        </div>
                      </div>
                      <Badge tone="leaf">{statusLabel(l.status || "Active", t)}</Badge>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            {filteredBookings.length === 0 ? (
              <EmptyState icon={Store} title={t("no_market_activity")} body="" />
            ) : (
              <div style={{ display: "grid", gap: 10 }}>
                {filteredBookings.map((b: any) => (
                  <Card key={b.id}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: 15 }}>{L(b.marketName, lang) || b.marketName}</div>
                        <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 4 }}>
                          {b.cropName} · {b.qty} {t("quantity_quintals") || "quintals"} · {dateLabel(b.date, t)}
                        </div>
                        {b.tokenNo && (
                          <div style={{ fontSize: 12, color: C.primary, fontWeight: 700, marginTop: 2 }}>
                            {t("token_no")}: {b.tokenNo}
                          </div>
                        )}
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <Badge tone="leaf">{statusLabel(b.status || "Upcoming", t)}</Badge>
                        <div style={{ fontWeight: 800, fontSize: 14, color: C.primary, marginTop: 6 }}>
                          {inr(b.netValue)}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function CommunityScreen({ back, communityPosts, setCommunityPosts, notify, lang, profile }) {
  const t = useT();
  const [text, setText] = useState("");
  const [selectedCat, setSelectedCat] = useState("Crops");
  const [filterCat, setFilterCat] = useState("all");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");
  const [likedPostIds, setLikedPostIds] = useState<Record<string, boolean>>({});
  const photoInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    { key: "all", label: t("eqcat_all") || "All" },
    { key: "Crops", label: t("cat_crops") || "Crops" },
    { key: "Fertilizer", label: t("cat_fertilizers") || "Fertilizers" },
    { key: "Equipment", label: t("cat_equipment") || "Equipment" },
    { key: "Market", label: t("cat_market") || "Market" },
    { key: "Pests", label: t("cat_pests") || "Pests" },
    { key: "Schemes", label: t("cat_schemes") || "Schemes" },
  ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPhotoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const publish = () => {
    if (!text.trim()) {
      notify(t("community_error_empty") || "Write something before posting.");
      return;
    }
    const newPost = {
      id: uid(),
      author: profile?.name || "You",
      loc: profile?.location || "Warangal",
      cat: selectedCat,
      text,
      photo: photoPreview,
      likes: 0,
      comments: [],
      time: t("just_now") || "just now",
    };
    setCommunityPosts((p: any) => [newPost, ...p]);
    setText("");
    setPhotoPreview(null);
    notify(t("community_post_published") || "Post published!");
  };

  const toggleLike = (postId: string) => {
    setLikedPostIds((prev) => {
      const isLiked = !!prev[postId];
      const nextLiked = !isLiked;
      setCommunityPosts((posts: any) =>
        posts.map((post: any) => {
          if (post.id === postId) {
            return {
              ...post,
              likes: Math.max(0, (post.likes || 0) + (nextLiked ? 1 : -1)),
            };
          }
          return post;
        })
      );
      return { ...prev, [postId]: nextLiked };
    });
  };

  const handleAddComment = (postId: string) => {
    if (!commentText.trim()) return;
    const commentObj = {
      author: profile?.name || "You",
      text: commentText.trim(),
    };
    setCommunityPosts((posts: any) =>
      posts.map((p: any) => {
        if (p.id === postId) {
          return {
            ...p,
            comments: [...(p.comments || []), commentObj],
          };
        }
        return p;
      })
    );
    setCommentText("");
    notify(t("community_send_btn") || "Comment added");
  };

  const handleShare = (post: any) => {
    const postBody = L(post.text, lang) || post.text;
    if (navigator.share) {
      navigator.share({
        title: "Bhumitra Community Post",
        text: `${post.author}: "${postBody}"`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(`${post.author}: "${postBody}"`);
      }
      notify(t("community_shared_demo") || "Shared to clipboard!");
    }
  };

  const filteredPosts = communityPosts.filter((p: any) => {
    if (filterCat === "all") return true;
    return (p.cat || "").toLowerCase() === filterCat.toLowerCase();
  });

  return (
    <div>
      <TopBar title={t("title_community")} onBack={back} />
      <div style={{ padding: 20, maxWidth: 640, margin: "0 auto" }}>
        
        {/* Category Filter Bar */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 12, marginBottom: 12 }}>
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setFilterCat(cat.key)}
              style={{
                flexShrink: 0,
                padding: "8px 14px",
                minHeight: 40,
                borderRadius: 8,
                border: `1px solid ${filterCat === cat.key ? C.primary : C.border}`,
                background: filterCat === cat.key ? C.primary : "#fff",
                fontWeight: 700,
                fontSize: 12.5,
                cursor: "pointer",
                color: filterCat === cat.key ? "#fff" : C.inkSoft,
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Post Creation Composer */}
        <Card style={{ marginBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 18, background: C.primary, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14 }}>
              {(profile?.name || "Y")[0]}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{profile?.name || "You"}</div>
              <div style={{ fontSize: 11.5, color: C.inkSoft }}>{profile?.location || "Warangal"}</div>
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t("community_placeholder")}
            rows={3}
            style={{ ...inputStyle, resize: "vertical", marginBottom: 12 }}
          />

          {photoPreview && (
            <div style={{ position: "relative", marginBottom: 12, borderRadius: 10, overflow: "hidden", border: `1px solid ${C.border}` }}>
              <img src={photoPreview} alt="Attached" style={{ width: "100%", maxHeight: 220, objectFit: "cover" }} />
              <button
                onClick={() => setPhotoPreview(null)}
                style={{ position: "absolute", top: 8, right: 8, background: "rgba(0,0,0,0.6)", color: "#fff", border: "none", borderRadius: 999, padding: 6, cursor: "pointer", display: "flex" }}
              >
                <X size={16} />
              </button>
            </div>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {/* Category Selector */}
              <select
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value)}
                style={{ padding: "6px 10px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 12.5, background: C.sky, fontWeight: 600, color: C.ink }}
              >
                {categories.filter((c) => c.key !== "all").map((c) => (
                  <option key={c.key} value={c.key}>{c.label}</option>
                ))}
              </select>

              {/* Attach Photo Button */}
              <button
                type="button"
                onClick={() => photoInputRef.current?.click()}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  background: C.sky,
                  border: `1px solid ${C.border}`,
                  borderRadius: 8,
                  padding: "6px 12px",
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: "pointer",
                  color: C.ink,
                }}
              >
                <Camera size={15} color={C.leaf} />
                {t("community_photo_demo") || "Photo"}
              </button>
              <input ref={photoInputRef} type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: "none" }} />
            </div>

            <PrimaryButton onClick={publish} style={{ padding: "8px 18px", fontSize: 13.5 }}>
              {t("community_post_btn")}
            </PrimaryButton>
          </div>
        </Card>

        {/* Posts Feed */}
        {filteredPosts.length === 0 ? (
          <EmptyState icon={Users} title={t("no_notifications_title") || "No posts yet"} body={t("community_placeholder") || "Be the first to share an update with other farmers."} />
        ) : (
          <div style={{ display: "grid", gap: 14 }}>
            {filteredPosts.map((p: any) => {
              const isLiked = !!likedPostIds[p.id];
              const isCommentsOpen = activeCommentPostId === p.id;
              const postTime = L(p.time, lang) || p.time;
              const postCategoryKey = `cat_${(p.cat || "").toLowerCase()}`;
              const postCatLabel = t(postCategoryKey) || p.cat || "Farming";

              const authorName = L(p.author, lang) || "Farmer";
              const authorLoc = L(p.loc, lang) || "Telangana";

              return (
                <Card key={p.id} style={{ padding: 16 }}>
                  {/* Header */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 38, height: 38, borderRadius: 19, background: C.leafLight, color: C.primary, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15 }}>
                        {(authorName || "F")[0]}
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: 14.5, color: C.ink }}>{authorName}</div>
                        <div style={{ fontSize: 12, color: C.inkSoft, display: "flex", alignItems: "center", gap: 6 }}>
                          <span>{authorLoc}</span>
                          <span>•</span>
                          <span>{postTime}</span>
                        </div>
                      </div>
                    </div>
                    <Badge tone="leaf">{postCatLabel}</Badge>
                  </div>

                  {/* Body Text */}
                  <div style={{ fontSize: 14.5, lineHeight: 1.55, color: C.ink, marginBottom: 12, whiteSpace: "pre-wrap" }}>
                    {L(p.text, lang)}
                  </div>

                  {/* Attached photo if any */}
                  {p.photo && (
                    <div style={{ marginBottom: 12, borderRadius: 10, overflow: "hidden", border: `1px solid ${C.border}` }}>
                      <img src={p.photo} alt="Post attachment" style={{ width: "100%", maxHeight: 260, objectFit: "cover" }} />
                    </div>
                  )}

                  {/* Action Bar */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `1px solid ${C.border}`, paddingTop: 10, marginTop: 4 }}>
                    <button
                      onClick={() => toggleLike(p.id)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        color: isLiked ? C.danger : C.inkSoft,
                        fontWeight: 700,
                        fontSize: 13,
                        padding: "6px 8px",
                        borderRadius: 8,
                      }}
                    >
                      <Heart size={17} fill={isLiked ? C.danger : "none"} color={isLiked ? C.danger : C.inkSoft} />
                      <span>{p.likes || 0}</span>
                    </button>

                    <button
                      onClick={() => setActiveCommentPostId(isCommentsOpen ? null : p.id)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        color: isCommentsOpen ? C.primary : C.inkSoft,
                        fontWeight: 700,
                        fontSize: 13,
                        padding: "6px 8px",
                        borderRadius: 8,
                      }}
                    >
                      <MessageCircle size={17} color={isCommentsOpen ? C.primary : C.inkSoft} />
                      <span>{(p.comments || []).length}</span>
                    </button>

                    <button
                      onClick={() => handleShare(p)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        color: C.inkSoft,
                        fontWeight: 700,
                        fontSize: 13,
                        padding: "6px 8px",
                        borderRadius: 8,
                      }}
                    >
                      <Share2 size={16} />
                      <span>{t("community_share_btn")}</span>
                    </button>
                  </div>

                  {/* Comments Expansion */}
                  {isCommentsOpen && (
                    <div style={{ marginTop: 12, borderTop: `1px dashed ${C.border}`, paddingTop: 12 }}>
                      {/* Existing comments */}
                      {(p.comments || []).length > 0 ? (
                        <div style={{ display: "grid", gap: 8, marginBottom: 12 }}>
                          {p.comments.map((c: any, cIdx: number) => (
                            <div key={cIdx} style={{ background: C.sky, borderRadius: 10, padding: "8px 12px", fontSize: 13 }}>
                              <span style={{ fontWeight: 700, color: C.ink, marginRight: 6 }}>{c.author}:</span>
                              <span style={{ color: C.inkSoft }}>{L(c.text, lang)}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div style={{ fontSize: 12.5, color: C.inkSoft, marginBottom: 10, fontStyle: "italic" }}>
                          {t("community_comment_placeholder")}
                        </div>
                      )}

                      {/* Comment Input */}
                      <div style={{ display: "flex", gap: 8 }}>
                        <input
                          style={{ ...inputStyle, padding: "8px 12px", fontSize: 13 }}
                          placeholder={t("community_comment_placeholder")}
                          value={activeCommentPostId === p.id ? commentText : ""}
                          onChange={(e) => setCommentText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleAddComment(p.id);
                          }}
                        />
                        <PrimaryButton
                          onClick={() => handleAddComment(p.id)}
                          style={{ padding: "8px 14px", fontSize: 13 }}
                        >
                          {t("community_send_btn")}
                        </PrimaryButton>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function getLocalizedList(val: any, lang: string): string[] {
  if (!val) return [];
  const localized = (val && typeof val === "object" && !Array.isArray(val)) ? (val[lang] || val.en || []) : val;
  if (Array.isArray(localized)) return localized;
  if (typeof localized === "string") return [localized];
  return [];
}

function SchemesScreen({ back, go, setSelectedScheme, schemeApps = [], lang }) {
  const t = useT();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCat, setSelectedCat] = useState("all");

  const filteredSchemes = SCHEMES.filter((s) => {
    const nameStr = (L(s.name, lang) || "").toLowerCase();
    const benefitStr = (L(s.benefit, lang) || "").toLowerCase();
    const catStr = (L(s.category, lang) || "").toLowerCase();
    const query = searchTerm.toLowerCase().trim();

    const matchesQuery = !query || nameStr.includes(query) || benefitStr.includes(query) || catStr.includes(query);
    if (!matchesQuery) return false;

    if (selectedCat === "all") return true;
    if (selectedCat === "financial" && (s.id.includes("pmkisan") || s.id.includes("rythu") || s.id.includes("kcc"))) return true;
    if (selectedCat === "insurance" && s.id.includes("pmfby")) return true;
    if (selectedCat === "equipment" && (s.id.includes("smam") || s.id.includes("kusum"))) return true;
    if (selectedCat === "soil" && (s.id.includes("soil") || s.id.includes("organic") || s.id.includes("micro"))) return true;
    return true;
  });

  const categories = [
    { id: "all", label: t("all_label") || "All Schemes" },
    { id: "financial", label: t("cat_financial") || "Direct Income / Credit" },
    { id: "insurance", label: t("cat_insurance") || "Crop Insurance" },
    { id: "equipment", label: t("cat_equipment") || "Farm Machinery & Solar" },
    { id: "soil", label: t("cat_soil_water") || "Soil & Irrigation" },
  ];

  return (
    <div>
      <TopBar title={t("title_schemes")} onBack={back} />
      <div style={{ padding: "16px 18px", maxWidth: 680, margin: "0 auto" }}>
        
        {/* Search Bar */}
        <div style={{ marginBottom: 12 }}>
          <input
            style={{ ...inputStyle, padding: "12px 14px", fontSize: 14.5 }}
            placeholder={t("search_schemes_placeholder") || "Search government schemes, subsidies, loans..."}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Category Segments */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, marginBottom: 14, scrollbarWidth: "none" }}>
          {categories.map((c) => {
            const active = selectedCat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCat(c.id)}
                style={{
                  whiteSpace: "nowrap",
                  padding: "8px 14px",
                  minHeight: 40,
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: "pointer",
                  border: `1px solid ${active ? C.primary : C.border}`,
                  background: active ? C.primary : "#fff",
                  color: active ? "#fff" : C.ink,
                  transition: "all 0.15s ease",
                }}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Official notice banner */}
        <div style={{ background: C.sky, border: `1px solid ${C.border}`, borderRadius: 12, padding: "10px 14px", marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
          <Landmark size={20} color={C.primary} style={{ flexShrink: 0 }} />
          <div style={{ fontSize: 12.5, color: C.inkSoft, lineHeight: 1.4 }}>
            {t("scheme_demo_disclaimer")}
          </div>
        </div>

        {/* Scheme List Cards */}
        <div style={{ display: "grid", gap: 14 }}>
          {filteredSchemes.map((s) => {
            const hasApplied = (schemeApps || []).some((a) => a.schemeId === s.id);
            const docsList = getLocalizedList(s.docs, lang);
            const firstThreeDocs = docsList.slice(0, 3);

            return (
              <Card
                key={s.id}
                onClick={() => { setSelectedScheme(s); go("schemeDetail"); }}
                style={{
                  cursor: "pointer",
                  transition: "transform 0.15s ease, box-shadow 0.15s ease",
                  border: hasApplied ? `1.5px solid ${C.leaf}` : `1px solid ${C.border}`,
                  background: hasApplied ? "#F7FCF8" : C.card,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {s.category && (
                      <span style={{ fontSize: 11, fontWeight: 700, color: C.primary, background: C.leafLight, padding: "2px 8px", borderRadius: 6 }}>
                        {L(s.category, lang)}
                      </span>
                    )}
                    {s.subsidyRate && (
                      <span style={{ fontSize: 11, fontWeight: 700, color: "#854D0E", background: "#FEF9C3", padding: "2px 8px", borderRadius: 6 }}>
                        {L(s.subsidyRate, lang)}
                      </span>
                    )}
                  </div>
                  {hasApplied && (
                    <Badge tone="success">
                      <Check size={12} /> {t("status_submitted")}
                    </Badge>
                  )}
                </div>

                <div style={{ fontWeight: 800, fontSize: 16, color: C.ink, lineHeight: 1.35, marginBottom: 6 }}>
                  {L(s.name, lang)}
                </div>

                <div style={{ fontSize: 13.5, fontWeight: 600, color: C.primary, marginBottom: 8 }}>
                  💰 {L(s.benefit, lang)}
                </div>

                {s.eligibility && (
                  <div style={{ fontSize: 12.5, color: C.inkSoft, marginBottom: 10, lineHeight: 1.4 }}>
                    <strong style={{ color: C.ink }}>{t("eligibility_label")}:</strong> {L(s.eligibility, lang)}
                  </div>
                )}

                {/* Key Documents Required Preview */}
                {firstThreeDocs.length > 0 && (
                  <div style={{ background: "#F8FAFC", borderRadius: 8, padding: "8px 10px", marginBottom: 12 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: C.inkSoft, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
                      📄 {t("required_documents_label")}:
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                      {firstThreeDocs.map((doc, idx) => (
                        <span key={idx} style={{ fontSize: 11.5, background: "#fff", border: `1px solid ${C.border}`, padding: "2px 6px", borderRadius: 4, color: C.ink }}>
                          {doc}
                        </span>
                      ))}
                      {docsList.length > 3 && (
                        <span style={{ fontSize: 11.5, color: C.inkSoft, padding: "2px 4px" }}>
                          +{docsList.length - 3} {t("more_label") || "more"}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid ${C.border}`, paddingTop: 10, marginTop: 4 }}>
                  <span style={{ fontSize: 12, color: C.inkSoft, fontWeight: 600 }}>
                    {L(s.department, lang)}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 13, fontWeight: 700, color: C.primary }}>
                    {t("view_details") || "View Guidelines & Apply"} <ChevronRight size={16} />
                  </span>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Direct Call Centre Help */}
        <div style={{ marginTop: 24, padding: "14px 16px", borderRadius: 14, background: C.primary, border: `1px solid ${C.primary2}`, color: "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 14.5 }}>{t("helpline_kcc_label") || "Kisan Call Centre Helpline"}</div>
            <div style={{ fontSize: 12, opacity: 0.9 }}>{t("helpline_kcc_sub") || "Toll-free agricultural support: 1800-180-1551"}</div>
          </div>
          <a
            href="tel:18001801551"
            style={{
              background: C.accent,
              color: "#fff",
              padding: "10px 14px",
              minHeight: 44,
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 700,
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: 6,
              flexShrink: 0,
            }}
          >
            <Phone size={14} /> {t("helpline_call_btn") || "Call"}
          </a>
        </div>

      </div>
    </div>
  );
}

function SchemeDetailScreen({ back, selectedScheme: s, schemeApps = [], setSchemeApps, notify, lang, profile }) {
  const t = useT();
  const [docChecked, setDocChecked] = useState<{ [key: number]: boolean }>({});
  const [applied, setApplied] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!s) return <div style={{ padding: 24 }}>{t("no_scheme_selected")}</div>;

  const existingApp = (schemeApps || []).find((a) => a.schemeId === s.id);
  const isAlreadyApplied = applied || !!existingApp;

  const docsList = getLocalizedList(s.docs, lang);
  const stepsList = getLocalizedList(s.whatToDo, lang);

  const toggleDoc = (idx: number) => {
    setDocChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(docChecked).filter(Boolean).length;
  const totalDocs = docsList.length;

  const apply = () => {
    setSubmitting(true);
    const appId = `SCH-${Math.floor(100000 + Math.random() * 900000)}`;
    const newRecord = {
      schemeId: s.id,
      name: L(s.name, lang),
      appId,
      status: "Submitted",
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      farmerName: profile?.name || "Farmer",
      location: profile?.location || "Telangana",
    };
    
    setTimeout(() => {
      setSchemeApps((a) => [newRecord, ...(a || [])]);
      setApplied(true);
      setSubmitting(false);
      notify(`${t("application_submitted_toast")} (${appId})`);
    }, 400);
  };

  return (
    <div>
      <TopBar title={t("title_scheme_detail") || "Government Scheme Details"} onBack={back} />
      <div style={{ padding: "16px 18px", maxWidth: 640, margin: "0 auto", paddingBottom: 80 }}>
        
        {/* Main Scheme Overview Card */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
            {s.category && (
              <span style={{ fontSize: 11.5, fontWeight: 700, color: C.primary, background: C.leafLight, padding: "3px 8px", borderRadius: 6 }}>
                {L(s.category, lang)}
              </span>
            )}
            {s.subsidyRate && (
              <span style={{ fontSize: 11.5, fontWeight: 700, color: "#854D0E", background: "#FEF9C3", padding: "3px 8px", borderRadius: 6 }}>
                {L(s.subsidyRate, lang)}
              </span>
            )}
            {isAlreadyApplied && (
              <Badge tone="success">
                <Check size={12} /> {t("status_submitted")}
              </Badge>
            )}
          </div>

          <div style={{ fontWeight: 800, fontSize: 18, color: C.ink, lineHeight: 1.35, marginBottom: 8 }}>
            {L(s.name, lang)}
          </div>

          {s.department && (
            <div style={{ fontSize: 12.5, color: C.inkSoft, marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
              <Building2 size={15} color={C.primary} />
              <span>{L(s.department, lang)}</span>
            </div>
          )}

          {/* Direct Benefit Highlight Box */}
          <div style={{ background: C.leafLight, border: `1.5px solid ${C.leaf}`, borderRadius: 12, padding: "12px 14px", marginTop: 6 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: C.primary, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 2 }}>
              {t("benefit_label") || "Financial & Support Benefit"}
            </div>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.primary, lineHeight: 1.35 }}>
              💰 {L(s.benefit, lang)}
            </div>
          </div>
        </Card>

        {/* Section 1: Uses & Benefits to Farmer */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: C.leafLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Sprout size={18} color={C.primary} />
            </div>
            <div style={{ fontWeight: 800, fontSize: 15.5, color: C.ink }}>
              {t("scheme_uses_label") || "Uses & Benefits for Farmers"}
            </div>
          </div>

          <div style={{ fontSize: 14, color: C.ink, lineHeight: 1.55, background: "#FAFBF9", padding: "12px 14px", borderRadius: 10, border: `1px solid ${C.border}` }}>
            {L(s.uses, lang) || L(s.benefit, lang)}
          </div>
        </Card>

        {/* Section 2: Eligibility Criteria */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: C.sky, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ShieldCheck size={18} color={C.primary} />
            </div>
            <div style={{ fontWeight: 800, fontSize: 15.5, color: C.ink }}>
              {t("eligibility_label") || "Eligibility Criteria"}
            </div>
          </div>

          <div style={{ fontSize: 14, color: C.ink, lineHeight: 1.5, background: "#F8FAFC", padding: "12px 14px", borderRadius: 10, border: `1px solid ${C.border}` }}>
            {L(s.eligibility, lang) || "All eligible small, marginal and registered landholding farmers."}
          </div>
        </Card>

        {/* Section 3: What Should We Do? (Step-by-Step How to Apply) */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "#FEF3C7", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ClipboardList size={18} color="#B45309" />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15.5, color: C.ink }}>
                {t("scheme_what_to_do") || "What Should We Do?"}
              </div>
              <div style={{ fontSize: 12, color: C.inkSoft }}>
                {t("scheme_how_to_apply") || "Step-by-Step Application Guide"}
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gap: 10 }}>
            {stepsList.map((step, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  gap: 12,
                  padding: "10px 12px",
                  borderRadius: 10,
                  background: "#fff",
                  border: `1px solid ${C.border}`,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 999,
                    background: C.primary,
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: 13,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: 1,
                  }}
                >
                  {idx + 1}
                </div>
                <div style={{ fontSize: 13.5, color: C.ink, lineHeight: 1.45, flex: 1 }}>
                  {step}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Section 4: What is Needed? (Required Documents Checklist) */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: "#EDE9FE", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <FileCheck size={18} color="#6D28D9" />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 15.5, color: C.ink }}>
                  {t("scheme_what_needed") || "What is Needed?"}
                </div>
                <div style={{ fontSize: 12, color: C.inkSoft }}>
                  {t("required_documents_label") || "Required Documents Checklist"}
                </div>
              </div>
            </div>

            {totalDocs > 0 && (
              <span style={{ fontSize: 12, fontWeight: 700, color: checkedCount === totalDocs ? C.primary : C.inkSoft, background: checkedCount === totalDocs ? C.leafLight : C.sky, padding: "3px 8px", borderRadius: 6 }}>
                {checkedCount}/{totalDocs} {t("ready_label") || "Ready"}
              </span>
            )}
          </div>

          {/* Ready hint */}
          <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 10, lineHeight: 1.35 }}>
            {t("scheme_docs_ready_hint")}
          </div>

          {/* Interactive Checkbox List */}
          <div style={{ display: "grid", gap: 8 }}>
            {docsList.map((doc, idx) => {
              const isChecked = !!docChecked[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleDoc(idx)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "10px 12px",
                    borderRadius: 10,
                    background: isChecked ? "#F0FDF4" : "#fff",
                    border: `1.5px solid ${isChecked ? C.leaf : C.border}`,
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{ color: isChecked ? C.primary : C.inkSoft, display: "flex", flexShrink: 0 }}>
                    {isChecked ? <CheckSquare size={20} color={C.primary} /> : <Square size={20} color={C.inkSoft} />}
                  </div>
                  <span style={{ fontSize: 13.5, fontWeight: isChecked ? 700 : 500, color: isChecked ? C.primary : C.ink, lineHeight: 1.35, textDecoration: isChecked ? "none" : "none" }}>
                    {doc}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Section 5: Official Links & Helpline */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 800, fontSize: 14.5, color: C.ink, marginBottom: 10 }}>
            {t("official_contacts_title") || "Official Portal & Helpline"}
          </div>

          <div style={{ display: "grid", gap: 10 }}>
            {s.portal && (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", borderRadius: 10, background: C.sky, border: `1px solid ${C.border}` }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: C.inkSoft, textTransform: "uppercase" }}>
                    {t("scheme_official_portal")}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.primary, marginTop: 2 }}>
                    {s.portal.replace("https://", "").replace("http://", "")}
                  </div>
                </div>
                <a
                  href={s.portal}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    padding: "7px 12px",
                    borderRadius: 8,
                    background: C.primary,
                    color: "#fff",
                    fontSize: 12,
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  <span>{t("visit_portal_btn")}</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            )}

            {s.helpline && (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", borderRadius: 10, background: "#FFFBEB", border: `1px solid #FDE68A` }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#92400E", textTransform: "uppercase" }}>
                    {t("scheme_helpline")}
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 800, color: "#92400E", marginTop: 2 }}>
                    📞 {s.helpline}
                  </div>
                </div>
                <a
                  href={`tel:${s.helpline.split("/")[0].trim()}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    padding: "7px 12px",
                    borderRadius: 8,
                    background: "#D97706",
                    color: "#fff",
                    fontSize: 12,
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  <Phone size={13} />
                  <span>{t("helpline_call_btn") || "Call Helpline"}</span>
                </a>
              </div>
            )}
          </div>
        </Card>

        {/* Section 6: Application Submission / Active Status Tracker */}
        {isAlreadyApplied ? (
          <Card style={{ border: `1.5px solid ${C.leaf}`, background: "#F0FDF4" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <CheckCircle2 size={22} color={C.primary} />
              <div style={{ fontWeight: 800, fontSize: 16, color: C.primary }}>
                {t("application_submitted_toast")}
              </div>
            </div>
            <div style={{ fontSize: 13, color: C.inkSoft, marginBottom: 12 }}>
              {t("app_tracking_ref") || "Application Reference"}: <strong style={{ color: C.ink }}>{existingApp?.appId || "SCH-829104"}</strong>
            </div>

            {/* Tracking Status Steps */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, textAlign: "center", marginTop: 10 }}>
              <div style={{ background: C.leafLight, padding: "8px 4px", borderRadius: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: C.primary }}>1. {t("status_submitted")}</div>
                <div style={{ fontSize: 10, color: C.inkSoft }}>✓ {t("completed_label") || "Completed"}</div>
              </div>
              <div style={{ background: "#FEF3C7", padding: "8px 4px", borderRadius: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#92400E" }}>2. {t("status_in_review") || "AEO Verification"}</div>
                <div style={{ fontSize: 10, color: "#92400E" }}>⏳ {t("in_progress") || "In Progress"}</div>
              </div>
              <div style={{ background: "#F1F5F9", padding: "8px 4px", borderRadius: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: C.inkSoft }}>3. {t("status_dbt_disbursed") || "DBT Transfer"}</div>
                <div style={{ fontSize: 10, color: C.inkSoft }}>{t("pending_label") || "Pending"}</div>
              </div>
            </div>
          </Card>
        ) : (
          <div>
            <PrimaryButton full onClick={apply} disabled={submitting}>
              {submitting ? (
                <><Loader2 size={18} className="bhm-spin" /> {t("submitting_application") || "Submitting..."}</>
              ) : (
                <><Check size={18} /> {t("apply_now_btn")}</>
              )}
            </PrimaryButton>
          </div>
        )}

      </div>
    </div>
  );
}

function NotificationsScreen({ back, notifications, setNotifications }) {
  const t = useT();
  return (
    <div>
      <TopBar title={t("title_notifications")} onBack={back} />
      <div style={{ padding: 20, maxWidth: 560, margin: "0 auto" }}>
        {notifications.map((n) => (
          <Card key={n.id} style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 13.5 }}>{n.text}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

const DEFAULT_FARMER_PROFILE = {
  name: "Ramesh Naik",
  phone: "9848012345",
  passbookId: "PB-TS-89421",
  surveyNo: "Survey #14/2",
  khataNo: "Khata #428",
  location: "Hanamkonda, Warangal, Telangana",
  village: "Hanamkonda Rural",
  farmSize: "3.5 acres",
  crops: ["Cotton", "Chickpea"],
  soilType: "Deep Black Regur Soil",
  soilHealth: OFFICIAL_LAND_RECORDS[0].soilHealth,
  seedType: OFFICIAL_LAND_RECORDS[0].seedType,
  cropGrowth: OFFICIAL_LAND_RECORDS[0].cropGrowth,
  eligibleSchemes: OFFICIAL_LAND_RECORDS[0].eligibleSchemes,
  cropHistory: OFFICIAL_LAND_RECORDS[0].cropHistory,
  aadhaarVerified: true,
  landPassbook: {
    passbookId: "PB-TS-89421",
    surveyNo: "Survey #14/2",
    khataNo: "Khata #428",
    area: "3.5 acres",
    owner: "Ramesh Naik",
    village: "Hanamkonda Rural",
    regDate: "14-Aug-2021",
  },
  language: "తెలుగు",
  gpsCoords: "17.9689° N, 79.5941° E",
  gpsAccuracy: 12,
  cattleStatus: "have",
  cattleCategories: ["cow", "sheep"],
};

export const POPULAR_CROPS_ITEMS = ALL_CROPS_CATALOG.map((c) => ({
  key: c.key,
  label: c.names,
  category: c.category,
  icon: c.icon,
  typicalYield: c.typicalYield,
}));

export const SOIL_TYPES_ITEMS = [
  { key: "Black soil (Regur)", label: { en: "Black soil (Regur)", te: "నల్లరేగడి నేల (రేగర్)", hi: "काली मिट्टी (रेगुर)" } },
  { key: "Red soil", label: { en: "Red soil", te: "ఎర్ర నేల", hi: "लाल मिट्टी" } },
  { key: "Alluvial soil", label: { en: "Alluvial soil", te: "వరి / ఒండ్రు నేల", hi: "जलोढ़ मिट्टी" } },
  { key: "Sandy loam", label: { en: "Sandy loam", te: "ఇసుక నేల / గరప నేల", hi: "बलुई दोमट मिट्टी" } },
  { key: "Clay loam", label: { en: "Clay loam", te: "బంకమట్టి నేల", hi: "चिकनी दोमट मिट्टी" } },
  { key: "Laterite soil", label: { en: "Laterite soil", te: "లేటరైట్ నేల", hi: "लेटराइट मिट्टी" } },
];

export function getCropLabel(cropName: string, lang: string): string {
  if (!cropName) return "";
  const match = ALL_CROPS_CATALOG.find(
    (c) =>
      c.key.toLowerCase() === cropName.toLowerCase() ||
      c.names.en.toLowerCase() === cropName.toLowerCase() ||
      c.names.te.includes(cropName) ||
      c.names.hi.includes(cropName) ||
      cropName.toLowerCase().includes(c.key.toLowerCase()) ||
      c.names.te.toLowerCase().includes(cropName.toLowerCase()) ||
      c.names.hi.toLowerCase().includes(cropName.toLowerCase())
  );
  if (match) return match.names[lang as "te" | "hi"] || match.names.en;
  return cropName;
}

export function getSoilLabel(soilName: string, lang: string): string {
  if (!soilName) return "";
  const match = SOIL_TYPES_ITEMS.find((s) => s.key.toLowerCase() === soilName.toLowerCase() || soilName.toLowerCase().includes(s.key.toLowerCase()));
  if (match) return match.label[lang as "te" | "hi"] || match.label.en;
  return soilName;
}

const POPULAR_CROPS_LIST = POPULAR_CROPS_ITEMS.map((c) => c.key);
const SOIL_TYPES_LIST = SOIL_TYPES_ITEMS.map((s) => s.key);

function ProfileScreen({
  profile,
  setProfile,
  selectedCrop,
  setSelectedCrop,
  equipmentBookings = [],
  expertBookings = [],
  cropPlans = [],
  schemeApps = [],
  marketBookings = [],
  cropListings = [],
  go,
  setSelectedScheme,
  setSelectedEquipment,
  setSelectedExpert,
  lang,
  setLang,
  notify
}: any) {
  const t = useT();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(profile);
  const [profileCropCategory, setProfileCropCategory] = useState<string>("all");
  const [detectingGps, setDetectingGps] = useState(false);
  const [activeTab, setActiveTab] = useState<"schemes" | "rentals" | "experts" | "plans" | "market">("schemes");
  const [showSwitchPassbook, setShowSwitchPassbook] = useState(false);
  const [switchPassbookInput, setSwitchPassbookInput] = useState(profile.passbookId || "PB-TS-89421");
  const [switchPhoneInput, setSwitchPhoneInput] = useState(profile.phone || "9848012345");
  const [switchError, setSwitchError] = useState("");
  const [switchLoading, setSwitchLoading] = useState(false);

  useEffect(() => {
    setForm(profile);
    setSwitchPassbookInput(profile.passbookId || "PB-TS-89421");
    setSwitchPhoneInput(profile.phone || "9848012345");
  }, [profile]);

  const handleSwitchPassbook = () => {
    if (!switchPassbookInput.trim()) {
      setSwitchError(lang === "te" ? "దయచేసి పట్టాదారు పాస్‌బుక్ నంబర్ నమోదు చేయండి" : lang === "hi" ? "कृपया भूमि पासबुक नंबर दर्ज करें" : "Please enter Land Passbook number");
      return;
    }
    const cleanPh = switchPhoneInput.replace(/\D/g, "");
    if (cleanPh.length < 10) {
      setSwitchError(lang === "te" ? "దయచేసి పాస్‌బుక్‌లో నమోదైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి" : lang === "hi" ? "कृपया पासबुक में पंजीकृत 10 अंकों का मोबाइल नंबर दर्ज करें" : "Please enter 10-digit registered phone number");
      return;
    }
    setSwitchError("");
    setSwitchLoading(true);
    setTimeout(() => {
      const ver = verifyLandPassbookWithPhone(switchPassbookInput, cleanPh);
      if (!ver.success || !ver.record) {
        setSwitchError(
          ver.error || (lang === "te" ? "మొబైల్ నంబర్ ఈ భూమి పాస్‌బుక్‌తో సరిపోలడం లేదు" : lang === "hi" ? "मोबाइल नंबर इस भूमि पासबुक से मेल नहीं खाता" : "Phone number does not match registered phone on Land Passbook")
        );
        setSwitchLoading(false);
        return;
      }
      const rec = ver.record;
      const farmerName = rec.farmerName[lang as "te" | "hi"] || rec.name;
      const updated = {
        ...profile,
        name: farmerName,
        phone: rec.phone,
        passbookId: rec.passbookId,
        surveyNo: rec.surveyNo,
        khataNo: rec.khataNo,
        farmSize: rec.farmSize,
        village: L(rec.village, lang),
        location: L(rec.location, lang),
        soilType: L(rec.soilType, lang),
        soilHealth: rec.soilHealth,
        crops: rec.crops,
        seedType: rec.seedType,
        cropGrowth: rec.cropGrowth,
        eligibleSchemes: rec.eligibleSchemes,
        cropHistory: rec.cropHistory,
        aadhaarVerified: true,
        landPassbook: {
          passbookId: rec.passbookId,
          surveyNo: rec.surveyNo,
          khataNo: rec.khataNo,
          area: rec.farmSize,
          owner: farmerName,
          village: L(rec.village, lang),
          regDate: "14-Aug-2021",
        },
      };
      setProfile(updated);
      setForm(updated);
      safeLocalSet("bhm_profile", JSON.stringify(updated));
      safeLocalSet("bhm_phone", rec.phone);
      setSwitchLoading(false);
      setShowSwitchPassbook(false);
      notify?.(lang === "te" ? "భూమి రికార్డులు విజయవంతంగా అప్‌డేట్ చేయబడ్డాయి!" : lang === "hi" ? "भूमि रिकॉर्ड व प्रोफ़ाइल सफलतापूर्वक अपडेट हो गए!" : "Land records & profile successfully updated!");
    }, 50);
  };

  const autoDetectProfileLocation = async () => {
    setDetectingGps(true);
    try {
      const res = await getPreciseLocation();
      const updated = {
        ...form,
        location: res.formatted,
        gpsCoords: res.coordsText,
        gpsAccuracy: res.accuracy,
      };
      setForm(updated);
      setProfile(updated);
      safeLocalSet("bhm_profile", JSON.stringify(updated));
      notify?.(`${t("precise_location_detected")}: ${res.formatted}`);
    } catch {
      notify?.(t("location_detect_failed") || "Could not detect GPS location");
    } finally {
      setDetectingGps(false);
    }
  };

  const handleSave = () => {
    if (!form.name?.trim()) {
      notify?.(t("enter_name_error") || "Please enter your name");
      return;
    }
    if (!form.crops || form.crops.length === 0) {
      notify?.(t("select_at_least_one_crop") || "Please select at least one crop");
      return;
    }
    setProfile(form);
    safeLocalSet("bhm_profile", JSON.stringify(form));

    if (form.crops && form.crops.length > 0 && typeof setSelectedCrop === "function") {
      const firstCropKey = getCropExtendedData(form.crops[0]).key;
      setSelectedCrop(firstCropKey);
    }

    setEditing(false);
    notify?.(t("save") || "Saved successfully");
  };

  const handleRestoreDefaults = () => {
    const defaultData = {
      ...DEFAULT_FARMER_PROFILE,
      language: LANGUAGES.find((l) => l.code === lang)?.native || "English",
    };
    setForm(defaultData);
    setProfile(defaultData);
    safeLocalSet("bhm_profile", JSON.stringify(defaultData));
    setEditing(false);
    notify?.(t("profile_restored_defaults") || "Profile restored to defaults");
  };

  const isCropSelected = (cropKey: string) => {
    const currentCrops = form?.crops || [];
    return currentCrops.some((c: string) => c.toLowerCase() === cropKey.toLowerCase());
  };

  const toggleCropSelection = (cropName: string) => {
    const currentCrops = form?.crops || [];
    const exists = currentCrops.some((c: string) => c.toLowerCase() === cropName.toLowerCase());
    if (exists) {
      if (currentCrops.length > 1) {
        setForm({ ...form, crops: currentCrops.filter((c: string) => c.toLowerCase() !== cropName.toLowerCase()) });
      } else {
        notify?.(t("select_at_least_one_crop") || "Please keep at least one crop.");
      }
    } else {
      setForm({ ...form, crops: [...currentCrops, cropName] });
    }
  };

  // Farmer category computation
  const acresNum = parseFloat(form.farmSize) || 3.5;
  const holdingCategory = acresNum <= 2.5 
    ? (lang === "te" ? "సన్నకారు రైతు (Marginal Farmer < 2.5 Ac)" : lang === "hi" ? "सीमांत किसान (Marginal < 2.5 Ac)" : "Marginal Farmer (< 2.5 Acres)")
    : acresNum <= 5.0 
    ? (lang === "te" ? "చిన్న రైతు (Small Farmer 2.5 - 5 Ac)" : lang === "hi" ? "लघु किसान (Small Farmer 2.5 - 5 Ac)" : "Small Farmer (2.5 - 5.0 Acres)")
    : (lang === "te" ? "మధ్యతరహా రైతు (Medium/Large Farmer > 5 Ac)" : lang === "hi" ? "मध्यम/बड़ा किसान (> 5 Ac)" : "Medium/Large Farmer (> 5.0 Acres)");

  return (
    <div>
      <TopBar
        title={t("title_profile")}
        onBack={null}
        right={
          <button
            onClick={() => { if (editing) handleSave(); else setEditing(true); }}
            style={{
              background: editing ? C.primary : C.leafLight,
              border: `1px solid ${C.leaf}`,
              color: editing ? "#fff" : C.primary,
              fontWeight: 800,
              fontSize: 13,
              padding: "5px 12px",
              borderRadius: 8,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            {editing ? <Check size={14} /> : <Wrench size={14} />}
            {editing ? t("save") : t("edit")}
          </button>
        }
      />
      <div style={{ padding: "16px 18px", maxWidth: 640, margin: "0 auto", paddingBottom: 80 }}>
        
        {/* Profile Card Header with Verified Farmer Badge */}
        <Card style={{ marginBottom: 16, background: `linear-gradient(180deg, #FFFFFF 0%, #F8FAF7 100%)`, border: `1.5px solid ${C.border}` }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  background: `linear-gradient(135deg, ${C.primary}, ${C.leaf})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  color: "#fff",
                  fontSize: 22,
                  boxShadow: "0 4px 10px rgba(23, 58, 46, 0.2)",
                  flexShrink: 0,
                }}
              >
                {(profile.name || "Farmer").split(" ").map((w: string) => w[0]).slice(0, 2).join("").toUpperCase()}
              </div>

              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                  <span style={{ fontWeight: 800, fontSize: 19, color: C.ink, lineHeight: 1.3 }}>
                    {profile.name || "Ramesh Naik"}
                  </span>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 3,
                      background: C.leafLight,
                      color: C.primary,
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "2px 7px",
                      borderRadius: 6,
                    }}
                  >
                    <ShieldCheck size={13} /> {t("profile_verified_badge")}
                  </span>
                </div>

                <div style={{ fontSize: 13, color: C.inkSoft, marginTop: 4, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: C.primary, fontWeight: 700 }}>
                    <Phone size={13} /> {profile.phone ? `+91 ${profile.phone}` : "+91 9876543210"}
                  </span>
                  <span>•</span>
                  <span style={{ fontSize: 12, color: C.inkSoft }}>
                    ID: <strong style={{ color: C.ink }}>BHM-{profile.phone ? profile.phone.slice(-4) : "8291"}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Farmer Activity Summary Numbers */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 16 }}>
          <button
            type="button"
            onClick={() => setActiveTab("schemes")}
            style={{
              background: activeTab === "schemes" ? C.leafLight : "#fff",
              border: `1.5px solid ${activeTab === "schemes" ? C.leaf : C.border}`,
              borderRadius: 12,
              padding: "10px 4px",
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, color: C.primary }}>{schemeApps.length}</div>
            <div style={{ fontSize: 11, color: activeTab === "schemes" ? C.primary : C.inkSoft, fontWeight: 700, marginTop: 2 }}>{t("f_schemes")}</div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("rentals")}
            style={{
              background: activeTab === "rentals" ? C.leafLight : "#fff",
              border: `1.5px solid ${activeTab === "rentals" ? C.leaf : C.border}`,
              borderRadius: 12,
              padding: "10px 4px",
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, color: C.primary }}>{equipmentBookings.length}</div>
            <div style={{ fontSize: 11, color: activeTab === "rentals" ? C.primary : C.inkSoft, fontWeight: 700, marginTop: 2 }}>{t("nav_rent")}</div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("experts")}
            style={{
              background: activeTab === "experts" ? C.leafLight : "#fff",
              border: `1.5px solid ${activeTab === "experts" ? C.leaf : C.border}`,
              borderRadius: 12,
              padding: "10px 4px",
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, color: C.primary }}>{expertBookings.length}</div>
            <div style={{ fontSize: 11, color: activeTab === "experts" ? C.primary : C.inkSoft, fontWeight: 700, marginTop: 2 }}>{t("f_expert")}</div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("plans")}
            style={{
              background: activeTab === "plans" ? C.leafLight : "#fff",
              border: `1.5px solid ${activeTab === "plans" ? C.leaf : C.border}`,
              borderRadius: 12,
              padding: "10px 4px",
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, color: C.primary }}>{cropPlans.length}</div>
            <div style={{ fontSize: 11, color: activeTab === "plans" ? C.primary : C.inkSoft, fontWeight: 700, marginTop: 2 }}>{t("f_rotation")}</div>
          </button>
        </div>

        {/* Section: Official Land Passbook & Revenue Records Card */}
        <Card style={{ marginBottom: 16, background: `linear-gradient(135deg, #F0FDF4 0%, #FFFFFF 100%)`, border: `1.5px solid ${C.leaf}` }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: C.primary, display: "flex", alignItems: "center", gap: 6 }}>
              <span>🛡️</span> {lang === "te" ? "అధికారిక పట్టాదారు పాస్‌బుక్ & రెవెన్యూ రికార్డు" : lang === "hi" ? "आधिकारिक पट्टादार पासबुक एवं राजस्व रिकॉर्ड" : "Official Land Passbook & Revenue Records"}
            </div>
            <span style={{ fontSize: 11.5, background: C.leaf, color: "#fff", padding: "3px 10px", borderRadius: 999, fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }}>
              <Check size={13} /> {lang === "te" ? "ధరణి / RoR ధృవీకరించబడింది" : lang === "hi" ? "धरणी / RoR सत्यापित" : "Dharani / RoR Verified"}
            </span>
          </div>

          <div style={{ fontSize: 13, color: C.inkSoft, marginBottom: 12 }}>
            {lang === "te"
              ? "భూమి పాస్‌బుక్ ద్వారా ధృవీకరించబడిన వివరాలు మరియు నమోదైన మొబైల్ నంబర్ లింక్ చేయబడ్డాయి:"
              : lang === "hi"
              ? "भूमि पासबुक द्वारा सत्यापित विवरण एवं पंजीकृत मोबाइल नंबर सक्रिय रूप से जुड़े हैं:"
              : "Details retrieved and verified against official Land Passbook and registered mobile:"}
          </div>

          <div style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px 14px", marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, paddingBottom: 6, borderBottom: `1px solid ${C.border}` }}>
              <span style={{ fontWeight: 800, fontSize: 14, color: C.primary }}>
                🌾 {lang === "te" ? "భూమి & పట్టా వివరాలు" : lang === "hi" ? "भूमि व पट्टा विवरण" : "Land & Title Particulars"}
              </span>
              <span style={{ fontSize: 11, background: C.leafLight, color: C.primary, padding: "2px 8px", borderRadius: 6, fontWeight: 800 }}>
                {profile.passbookId || profile.landPassbook?.passbookId || "PB-TS-89421"}
              </span>
            </div>

            <div style={{ fontSize: 13, color: C.ink, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <div>
                <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "రైతు / పట్టాదారు" : lang === "hi" ? "किसान / पट्टादार" : "Pattadar / Owner"}</span>
                <div style={{ fontWeight: 800, color: C.primary, marginTop: 1 }}>{profile.name}</div>
              </div>
              <div>
                <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "నమోదైన మొబైల్" : lang === "hi" ? "पंजीकृत मोबाइल" : "Registered Mobile"}</span>
                <div style={{ fontWeight: 800, color: "#065F46", marginTop: 1, display: "flex", alignItems: "center", gap: 4 }}>
                  <span>🔒 +91 {profile.phone}</span>
                </div>
              </div>
              <div>
                <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "సర్వే & ఖాతా" : lang === "hi" ? "सर्वे व खाता" : "Survey & Khata"}</span>
                <div style={{ fontWeight: 700, color: C.ink, marginTop: 1 }}>
                  {profile.surveyNo || profile.landPassbook?.surveyNo || "Survey #14/2"}, {profile.khataNo || profile.landPassbook?.khataNo || "Khata #428"}
                </div>
              </div>
              <div>
                <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "భూమి విస్తీర్ణం" : lang === "hi" ? "भूमि रकबा" : "Extent / Area"}</span>
                <div style={{ fontWeight: 800, color: C.ink, marginTop: 1 }}>{profile.farmSize || profile.landPassbook?.area || "3.5 acres"}</div>
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "గ్రామం & చిరునామా" : lang === "hi" ? "गाँव व स्थान" : "Village & Location"}</span>
                <div style={{ fontWeight: 700, color: C.ink, marginTop: 1 }}>
                  📍 {profile.village ? `${profile.village}, ` : ""}{profile.location || "Telangana"}
                </div>
              </div>
            </div>
          </div>

          {/* Toggle Switch Passbook Drawer */}
          <div>
            <button
              type="button"
              onClick={() => { setShowSwitchPassbook(!showSwitchPassbook); setSwitchError(""); }}
              style={{
                background: showSwitchPassbook ? "#FEF3C7" : C.leafLight,
                border: `1px solid ${showSwitchPassbook ? "#F59E0B" : C.leaf}`,
                color: showSwitchPassbook ? "#B45309" : C.primary,
                borderRadius: 8,
                padding: "7px 12px",
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <Wrench size={13} />
              {showSwitchPassbook
                ? (lang === "te" ? "రద్దు చేయండి" : lang === "hi" ? "बदलाव रद्द करें" : "Cancel Passbook Change")
                : (lang === "te" ? "మరొక భూమి పాస్‌బుక్ & నంబర్‌తో మార్చండి" : lang === "hi" ? "अन्य भूमि पासबुक बदलें / सत्यापित करें" : "Switch / Re-verify Land Passbook")}
            </button>

            {showSwitchPassbook && (
              <div style={{ marginTop: 12, background: "#fff", border: `1.5px solid ${C.leaf}`, borderRadius: 12, padding: 14 }}>
                <div style={{ fontSize: 12.5, fontWeight: 800, color: C.primary, marginBottom: 8 }}>
                  🔄 {lang === "te" ? "మరొక భూమి పాస్‌బుక్ & నమోదైన మొబైల్ నమోదు చేయండి:" : lang === "hi" ? "अन्य भूमि पासबुक व पंजीकृत मोबाइल नंबर दर्ज करें:" : "Enter Another Land Passbook & Registered Mobile Number:"}
                </div>

                {/* 1-Click Samples */}
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                  {[
                    { id: "PB-TS-89421", ph: "9848012345", name: "Ramesh Naik", crop: "Cotton", loc: "Warangal" },
                    { id: "PB-TS-45912", ph: "9440156789", name: "Venkat Reddy", crop: "Paddy", loc: "Nalgonda" },
                    { id: "PB-TS-73120", ph: "9014288990", name: "Lakshmi Devi", crop: "Chilli", loc: "Karimnagar" },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSwitchPassbookInput(s.id);
                        setSwitchPhoneInput(s.ph);
                        setSwitchError("");
                      }}
                      style={{
                        padding: "5px 8px",
                        borderRadius: 6,
                        border: "1px solid #D1D5DB",
                        background: switchPassbookInput === s.id ? C.leafLight : "#F9FAFB",
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: "pointer",
                        color: C.ink,
                      }}
                    >
                      ⚡ {s.id} ({s.name})
                    </button>
                  ))}
                </div>

                <div style={{ display: "grid", gap: 8, marginBottom: 10 }}>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: C.inkSoft, marginBottom: 3 }}>
                      {lang === "te" ? "పట్టాదారు పాస్‌బుక్ నంబర్" : lang === "hi" ? "पट्टादार पासबुक नंबर" : "Land Passbook Number"}
                    </div>
                    <input
                      style={inputStyle}
                      value={switchPassbookInput}
                      placeholder="PB-TS-89421"
                      onChange={(e) => { setSwitchPassbookInput(e.target.value.toUpperCase()); setSwitchError(""); }}
                    />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: C.inkSoft, marginBottom: 3 }}>
                      {lang === "te" ? "పాస్‌బుక్‌లో నమోదైన 10 అంకెల మొబైల్" : lang === "hi" ? "पासबुक में पंजीकृत 10 अंकों का मोबाइल" : "Registered Phone in Passbook"}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", border: `1.5px solid ${C.border}`, borderRadius: 10, overflow: "hidden", background: "#fff" }}>
                      <div style={{ padding: "8px 10px", background: C.sky, fontWeight: 700, fontSize: 13, color: C.inkSoft, borderRight: `1.5px solid ${C.border}` }}>+91</div>
                      <input
                        style={{ ...inputStyle, border: "none", borderRadius: 0, padding: "8px 10px" }}
                        value={switchPhoneInput}
                        maxLength={10}
                        placeholder="9848012345"
                        onChange={(e) => { setSwitchPhoneInput(e.target.value.replace(/\D/g, "").slice(0, 10)); setSwitchError(""); }}
                      />
                    </div>
                  </div>
                </div>

                {switchError && (
                  <div style={{ color: C.danger, fontSize: 12, marginBottom: 8 }}>
                    ⚠️ {switchError}
                  </div>
                )}

                <PrimaryButton full disabled={switchLoading} onClick={handleSwitchPassbook}>
                  {switchLoading ? <Loader2 size={15} className="bhm-spin" /> : <Check size={15} />}
                  {switchLoading
                    ? (lang === "te" ? "ధృవీకరిస్తోంది..." : lang === "hi" ? "सत्यापन जारी..." : "Verifying...")
                    : (lang === "te" ? "ధృవీకరించి ప్రొఫైల్ అప్‌డేట్ చేయండి" : lang === "hi" ? "सत्यापित करें व प्रोफ़ाइल अपडेट करें" : "Verify & Update Profile Records")}
                </PrimaryButton>
              </div>
            )}
          </div>
        </Card>

        {/* Section: Eligible Government Schemes (Auto-linked) */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, borderBottom: `1px solid ${C.border}`, paddingBottom: 8 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: C.primary, display: "flex", alignItems: "center", gap: 6 }}>
              <span>🏛️</span>
              <span>{lang === "te" ? "అర్హత గల ప్రభుత్వ పథకాలు (భూమి రికార్డులతో లింక్)" : lang === "hi" ? "पात्र सरकारी योजनाएं (भूमि रिकॉर्ड से लिंक)" : "Eligible Govt Schemes (Auto-Linked via Passbook)"}</span>
            </div>
            <span style={{ fontSize: 11, background: C.leafLight, color: C.primary, padding: "2px 8px", borderRadius: 6, fontWeight: 800 }}>
              ✓ 100% DBT {lang === "te" ? "ధృవీకరించబడింది" : lang === "hi" ? "सत्यापित" : "Verified"}
            </span>
          </div>

          <div style={{ fontSize: 12.5, color: C.inkSoft, marginBottom: 12 }}>
            {lang === "te"
              ? "భూమి పట్టాదారు రికార్డుల ప్రకారం మీ ఖాతాకు నేరుగా అర్హత పొందిన అధికారిక ప్రభుత్వ పథకాలు:"
              : lang === "hi"
              ? "इस भूमि पासबुक से स्वतः लिंक की गई आधिकारिक सरकारी कल्याण और सब्सिडी योजनाएं:"
              : "Official government welfare and subsidy schemes auto-linked to this Land Passbook:"}
          </div>

          <div style={{ display: "grid", gap: 8 }}>
            {(profile.eligibleSchemes && profile.eligibleSchemes.length > 0 ? profile.eligibleSchemes : OFFICIAL_LAND_RECORDS[0].eligibleSchemes).map((s: any, idx: number) => {
              const sName = typeof s === "string" ? s : L(s.name, lang);
              const sBenefit = s.benefit ? L(s.benefit, lang) : (lang === "te" ? "నేరుగా DBT జమ" : lang === "hi" ? "सीधा DBT लाभ" : "Direct DBT Credit");
              const sStatus = s.status ? L(s.status, lang) : (lang === "te" ? "యాక్టివ్ లబ్ధిదారు" : lang === "hi" ? "सक्रिय लाभार्थी" : "Active Beneficiary");
              const sRef = s.referenceNo || `PMK-TS-${idx + 1}092`;
              return (
                <div
                  key={idx}
                  style={{
                    background: "#F8FAF7",
                    border: `1px solid ${C.border}`,
                    borderRadius: 10,
                    padding: "10px 12px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                    <div style={{ fontWeight: 800, fontSize: 13.5, color: C.ink }}>
                      {sName}
                    </div>
                    <span style={{ fontSize: 10.5, background: C.leafLight, color: C.primary, fontWeight: 800, padding: "2px 7px", borderRadius: 4, whiteSpace: "nowrap" }}>
                      ✓ {sStatus}
                    </span>
                  </div>
                  <div style={{ fontSize: 12.5, color: C.primary, fontWeight: 700, marginTop: 3 }}>
                    💰 {sBenefit}
                  </div>
                  <div style={{ fontSize: 11, color: C.inkSoft, marginTop: 3, display: "flex", justifyContent: "space-between" }}>
                    <span>{lang === "te" ? "సూచన:" : lang === "hi" ? "संदर्भ:" : "Ref:"} <strong style={{ fontFamily: "monospace", color: C.ink }}>{sRef}</strong></span>
                    <span style={{ color: "#065F46", fontWeight: 700 }}>{lang === "te" ? "ఆధార్ DBT లింక్" : lang === "hi" ? "आधार DBT लिंक" : "Aadhaar DBT Linked"}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Section: Official Registered Seed Type (Auto-Recorded) */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, borderBottom: `1px solid ${C.border}`, paddingBottom: 8 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: C.primary, display: "flex", alignItems: "center", gap: 6 }}>
              <span>🌱</span>
              <span>{lang === "te" ? "నమోదైన విత్తన రకం & ధృవీకరణ" : lang === "hi" ? "पंजीकृत बीज किस्म एवं प्रमाणन" : "Registered Seed Type & Certification"}</span>
            </div>
            <span style={{ fontSize: 11, background: "#ECFDF5", color: "#065F46", border: "1px solid #A7F3D0", padding: "2px 8px", borderRadius: 6, fontWeight: 800 }}>
              📜 TSSOCA Certified
            </span>
          </div>

          <div style={{ fontSize: 12.5, color: C.inkSoft, marginBottom: 12 }}>
            {lang === "te"
              ? "వ్యవసాయ శాఖ అధికారిక విత్తన రికార్డులలో నమోదైన వివరాలు (స్వయంచాలకంగా పొందబడినవి):"
              : lang === "hi"
              ? "कृषि विभाग के आधिकारिक बीज रजिस्टर से स्वतः दर्ज किस्म व प्रमाणन विवरण:"
              : "Official variety and seed certification data auto-recorded from Agriculture Department register:"}
          </div>

          {(() => {
            const st = profile.seedType || OFFICIAL_LAND_RECORDS[0].seedType;
            return (
              <div style={{ background: "#F8FAF7", border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px 14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 8, paddingBottom: 8, borderBottom: `1px solid ${C.border}` }}>
                  <div>
                    <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "పంట & విత్తన రకం" : lang === "hi" ? "फसल व बीज किस्म" : "Crop & Variety Name"}</span>
                    <div style={{ fontSize: 15, fontWeight: 800, color: C.primary, marginTop: 1 }}>
                      {st.varietyName}
                    </div>
                    <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 1 }}>
                      {L(st.cropName, lang)}
                    </div>
                  </div>
                  <span style={{ fontSize: 11, background: C.leaf, color: "#fff", fontWeight: 800, padding: "3px 8px", borderRadius: 6 }}>
                    {st.sowingDate ? `${lang === "te" ? "విత్తిన తేదీ:" : lang === "hi" ? "बुवाई:" : "Sown:"} ${st.sowingDate}` : (lang === "te" ? "ఖరీఫ్ 2026" : lang === "hi" ? "खरीफ 2026" : "Kharif 2026")}
                  </span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 12.5 }}>
                  <div>
                    <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "విత్తన సంస్థ" : lang === "hi" ? "बीज कंपनी / एजेंसी" : "Seed Company / Agency"}</span>
                    <div style={{ fontWeight: 700, color: C.ink, marginTop: 1 }}>{st.seedCompany}</div>
                  </div>
                  <div>
                    <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "లాట్ నంబర్" : lang === "hi" ? "बीज लॉट नंबर" : "Seed Lot Number"}</span>
                    <div style={{ fontWeight: 700, color: C.ink, marginTop: 1, fontFamily: "monospace" }}>{st.lotNumber}</div>
                  </div>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "ధృవీకరణ స్థితి" : lang === "hi" ? "सरकारी प्रमाणन" : "Govt Certification"}</span>
                    <div style={{ fontWeight: 700, color: "#065F46", marginTop: 1, display: "flex", alignItems: "center", gap: 4 }}>
                      <CheckCircle2 size={13} color="#059669" />
                      {st.certification}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </Card>

        {/* Section: Recorded Crop Growth & Vigor Meter */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, borderBottom: `1px solid ${C.border}`, paddingBottom: 8 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: C.primary, display: "flex", alignItems: "center", gap: 6 }}>
              <span>📈</span>
              <span>{lang === "te" ? "పంట ఎదుగుదల రికార్డు (e-Crop ఫీల్డ్ ఇన్‌స్పెక్షన్)" : lang === "hi" ? "फसल वृद्धि रिकॉर्ड (e-Crop निरीक्षण)" : "Recorded Crop Growth (e-Crop Inspection)"}</span>
            </div>
            <span style={{ fontSize: 11, background: C.leafLight, color: C.primary, padding: "2px 8px", borderRadius: 6, fontWeight: 800 }}>
              e-Crop Active
            </span>
          </div>

          <div style={{ fontSize: 12.5, color: C.inkSoft, marginBottom: 12 }}>
            {lang === "te"
              ? "వ్యవసాయ విస్తరణ అధికారి (AEO) అధికారిక సర్వేలో నమోదైన పంట ఎదుగుదల కొలతలు:"
              : lang === "hi"
              ? "कृषि विस्तार अधिकारी (AEO) द्वारा प्रमाणित फसल वृद्धि व विकास चरण रिकॉर्ड:"
              : "Biometric and growth stage records authenticated by Agriculture Extension Officer (AEO):"}
          </div>

          {(() => {
            const cg = profile.cropGrowth || OFFICIAL_LAND_RECORDS[0].cropGrowth;
            const progressPct = Math.min(100, Math.round(((cg.daysElapsed || 72) / (cg.totalDays || 150)) * 100));
            return (
              <div style={{ background: "#F8FAF7", border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px 14px" }}>
                <div style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                    <span style={{ fontWeight: 800, fontSize: 13.5, color: C.primary }}>
                      {L(cg.currentStage, lang)}
                    </span>
                    <span style={{ fontSize: 12, fontWeight: 800, color: C.primary }}>
                      {cg.daysElapsed} / {cg.totalDays} {lang === "te" ? "రోజులు" : lang === "hi" ? "दिन" : "Days"} ({progressPct}%)
                    </span>
                  </div>

                  {/* Growth Progress Bar */}
                  <div style={{ width: "100%", height: 10, background: "#E5E7EB", borderRadius: 999, overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${progressPct}%`,
                        height: "100%",
                        background: `linear-gradient(90deg, #10B981 0%, #059669 100%)`,
                        borderRadius: 999,
                        transition: "width 0.4s ease",
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 12.5, marginTop: 8 }}>
                  <div style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 10px" }}>
                    <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "మొక్క ఎత్తు" : lang === "hi" ? "पौधे की ऊंचाई" : "Plant Height"}</span>
                    <div style={{ fontWeight: 800, fontSize: 14, color: C.ink, marginTop: 2 }}>📏 {cg.heightCm} cm</div>
                  </div>
                  <div style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 10px" }}>
                    <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "ఆరోగ్య సూచిక" : lang === "hi" ? "फसल स्वास्थ्य स्कोर" : "Crop Health Score"}</span>
                    <div style={{ fontWeight: 800, fontSize: 14, color: "#059669", marginTop: 2 }}>💚 {cg.healthScore}% ({lang === "te" ? "అత్యుత్తమం" : lang === "hi" ? "उत्तम" : "Optimal"})</div>
                  </div>
                  <div style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 10px", gridColumn: "1 / -1" }}>
                    <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "అంచనా కోత సమయం" : lang === "hi" ? "अनुमानित कटाई समय" : "Estimated Harvest Window"}</span>
                    <div style={{ fontWeight: 700, color: C.primary, marginTop: 2 }}>📅 {L(cg.estimatedHarvest, lang)}</div>
                  </div>
                  <div style={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 10px", gridColumn: "1 / -1" }}>
                    <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "నీటి యాజమాన్యం & తేమ" : lang === "hi" ? "सिंचाई व नमी" : "Irrigation & Moisture"}</span>
                    <div style={{ fontWeight: 700, color: C.ink, marginTop: 2 }}>💧 {L(cg.irrigationStatus, lang)}</div>
                  </div>
                </div>
              </div>
            );
          })()}
        </Card>

        {/* Section: Official Recorded Previous Crops (Auto-Recorded From Official Data) */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, borderBottom: `1px solid ${C.border}`, paddingBottom: 8 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: C.primary, display: "flex", alignItems: "center", gap: 6 }}>
              <span>📜</span>
              <span>{lang === "te" ? "గత పంటల రికార్డులు (డేటా ఆధారంగా స్వయంచాలకంగా)" : lang === "hi" ? "पिछली फसलों का रिकॉर्ड (बिना मैन्युअल प्रविष्टि)" : "Previous Crop Records (Auto-Recorded From Data)"}</span>
            </div>
            <span style={{ fontSize: 11, background: C.leafLight, color: C.primary, padding: "2px 8px", borderRadius: 6, fontWeight: 800 }}>
              e-Crop Archive
            </span>
          </div>

          <div style={{ fontSize: 12.5, color: C.inkSoft, marginBottom: 12 }}>
            ⚡ {lang === "te"
              ? "ప్రభుత్వ e-పంట అధికారిక డేటాబేస్ నుండి స్వయంచాలకంగా నమోదు చేయబడిన మునుపటి పంటల చరిత్ర (మాన్యువల్ ఎంట్రీ అవసరం లేకుండా):"
              : lang === "hi"
              ? "सरकारी e-Crop आर्काइव से बिना मैन्युअल प्रविष्टि के स्वतः प्राप्त पिछला फसल इतिहास:"
              : "Recorded automatically from official government e-Crop archive without manual entry:"}
          </div>

          <div style={{ display: "grid", gap: 8 }}>
            {(profile.cropHistory && profile.cropHistory.length > 0) ? (
              profile.cropHistory.map((h: any, idx: number) => (
                <div
                  key={idx}
                  style={{
                    background: "#F8FAF7",
                    border: `1px solid ${C.border}`,
                    borderRadius: 10,
                    padding: "10px 12px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                    <div style={{ fontWeight: 800, fontSize: 13.5, color: C.ink }}>
                      🌾 {L(h.cropName, lang)} {h.variety && <span style={{ fontWeight: 600, color: C.inkSoft, fontSize: 12 }}>({h.variety})</span>}
                    </div>
                    <span style={{ fontSize: 11, background: C.leafLight, color: C.primary, fontWeight: 800, padding: "2px 7px", borderRadius: 4 }}>
                      {L(h.season, lang)}
                    </span>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6, fontSize: 12 }}>
                    <span style={{ color: "#065F46", fontWeight: 700 }}>
                      📈 {lang === "te" ? "దిగుబడి" : lang === "hi" ? "उपज" : "Yield"}: <strong>{L(h.yield, lang)}</strong>
                    </span>
                    <span style={{ color: C.inkSoft }}>
                      🪨 {lang === "te" ? "నేల ఆరోగ్యం" : lang === "hi" ? "मृदा स्वास्थ्य" : "Soil Health"}: <strong>{L(h.soilHealth, lang)}</strong>
                    </span>
                  </div>

                  <div style={{ fontSize: 11, color: C.inkSoft, marginTop: 4, borderTop: "1px dashed rgba(0,0,0,0.06)", paddingTop: 4 }}>
                    ✓ {h.recordedDate || "Govt e-Crop Records"}
                  </div>
                </div>
              ))
            ) : (
              <div
                style={{
                  background: "#FFF1F2",
                  border: "1px solid #FDA4AF",
                  borderRadius: 10,
                  padding: "12px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#E11D48", display: "inline-block", flexShrink: 0 }}></span>
                <span style={{ color: "#BE123C", fontWeight: 700, fontSize: 13 }}>
                  {lang === "te"
                    ? "సమాచారం అందుబాటులో లేదు / నమోదు కాలేదు"
                    : lang === "hi"
                    ? "जानकारी उपलब्ध नहीं है / दर्ज नहीं है"
                    : "Information not available / not recorded"}
                </span>
              </div>
            )}
          </div>
        </Card>

        {/* Section: Official Soil Health Card Parameters */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, borderBottom: `1px solid ${C.border}`, paddingBottom: 8 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: C.primary, display: "flex", alignItems: "center", gap: 6 }}>
              <span>🪨</span>
              <span>{lang === "te" ? "భూసార పరీక్ష రికార్డు (సాయిల్ హెల్త్ కార్డ్)" : lang === "hi" ? "मृदा स्वास्थ्य कार्ड रिकॉर्ड" : "Soil Health Card Parameters"}</span>
            </div>
            <span style={{ fontSize: 11, background: C.leafLight, color: C.primary, padding: "2px 8px", borderRadius: 6, fontWeight: 800 }}>
              SHC Valid
            </span>
          </div>

          <div style={{ fontSize: 12.5, color: C.inkSoft, marginBottom: 12 }}>
            {lang === "te"
              ? "భూసార ఆరోగ్య పథకం కింద మీ పట్టాదారు సర్వే నంబర్ ఆధారంగా పొందిన పరీక్ష ఫలితాలు:"
              : lang === "hi"
              ? "भूमि सर्वे व खाता रिकॉर्ड से मैप की गई आधिकारिक प्रयोगशाला मृदा जांच रिपोर्ट:"
              : "Official laboratory soil test report mapped to Land Survey & Khata records:"}
          </div>

          {(() => {
            const sh = profile.soilHealth || OFFICIAL_LAND_RECORDS[0].soilHealth;
            return (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 12.5 }}>
                <div style={{ background: "#F8FAF7", border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 10px" }}>
                  <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "నేల రకం" : lang === "hi" ? "मिट्टी का प्रकार" : "Soil Type"}</span>
                  <div style={{ fontWeight: 800, color: C.primary, marginTop: 2 }}>{getSoilLabel(profile.soilType, lang)}</div>
                </div>
                <div style={{ background: "#F8FAF7", border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 10px" }}>
                  <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "pH విలువ" : lang === "hi" ? "pH मान" : "pH Value"}</span>
                  <div style={{ fontWeight: 800, color: "#065F46", marginTop: 2 }}>pH {sh.ph || 6.8} ({lang === "te" ? "సరైనది" : lang === "hi" ? "उत्तम" : "Optimal"})</div>
                </div>
                <div style={{ background: "#F8FAF7", border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 10px" }}>
                  <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "నత్రజని (N)" : lang === "hi" ? "नाइट्रोजन (N)" : "Nitrogen (N)"}</span>
                  <div style={{ fontWeight: 700, color: C.ink, marginTop: 2 }}>{sh.nitrogen || (lang === "te" ? "మధ్యస్థం (240 kg/ha)" : lang === "hi" ? "मध्यम (240 kg/ha)" : "Medium (240 kg/ha)")}</div>
                </div>
                <div style={{ background: "#F8FAF7", border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 10px" }}>
                  <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "భాస్వరం (P)" : lang === "hi" ? "फॉस्फोरस (P)" : "Phosphorus (P)"}</span>
                  <div style={{ fontWeight: 700, color: C.ink, marginTop: 2 }}>{sh.phosphorus || (lang === "te" ? "మధ్యస్థం (18 kg/ha)" : lang === "hi" ? "मध्यम (18 kg/ha)" : "Medium (18 kg/ha)")}</div>
                </div>
                <div style={{ background: "#F8FAF7", border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 10px" }}>
                  <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "పొటాష్ (K)" : lang === "hi" ? "पोटाश (K)" : "Potassium (K)"}</span>
                  <div style={{ fontWeight: 700, color: C.ink, marginTop: 2 }}>{sh.potassium || (lang === "te" ? "అధికం (310 kg/ha)" : lang === "hi" ? "अधिक (310 kg/ha)" : "High (310 kg/ha)")}</div>
                </div>
                <div style={{ background: "#F8FAF7", border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 10px" }}>
                  <span style={{ fontSize: 11, color: C.inkSoft, textTransform: "uppercase", fontWeight: 700 }}>{lang === "te" ? "సేంద్రీయ కర్బనం" : lang === "hi" ? "जैविक कार्बन" : "Organic Carbon"}</span>
                  <div style={{ fontWeight: 700, color: C.ink, marginTop: 2 }}>{sh.organicCarbon || (lang === "te" ? "0.62% (మంచిది)" : lang === "hi" ? "0.62% (अच्छा)" : "0.62% (Good)")}</div>
                </div>
              </div>
            );
          })()}
        </Card>

        {/* Edit Form Mode */}
        {editing ? (
          <Card style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 14, display: "flex", alignItems: "center", gap: 6, color: C.primary }}>
              <Wrench size={18} /> {t("profile_edit_title")}
            </div>

            <FieldRow label={t("farmer_name") || "Farmer Full Name"}>
              <input
                style={inputStyle}
                value={form.name || ""}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </FieldRow>

            <FieldRow label={t("contact_number") || "Phone Number"}>
              <input
                style={inputStyle}
                value={form.phone || ""}
                onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/[^0-9]/g, "") })}
              />
            </FieldRow>

            <FieldRow label={t("farm_size") || "Farm Land Size"}>
              <input
                style={inputStyle}
                value={form.farmSize || ""}
                onChange={(e) => setForm({ ...form, farmSize: e.target.value })}
                placeholder="e.g. 3.5 acres"
              />
            </FieldRow>

            <FieldRow label={t("soil_type") || "Soil Type"}>
              <select
                style={inputStyle}
                value={form.soilType || SOIL_TYPES_LIST[0]}
                onChange={(e) => setForm({ ...form, soilType: e.target.value })}
              >
                {SOIL_TYPES_ITEMS.map((st) => (
                  <option key={st.key} value={st.key}>
                    {st.label[lang as "te" | "hi"] || st.label.en}
                  </option>
                ))}
              </select>
            </FieldRow>

            <FieldRow label={t("select_crops_label") || (lang === "te" ? "సాగు చేస్తున్న పంటలు" : lang === "hi" ? "उगाई जाने वाली फसलें" : "Grown / Cultivated Crops")}>
              {/* Category tabs for profile crops selection in selected language */}
              <div style={{ display: "flex", gap: 5, overflowX: "auto", paddingBottom: 6, marginBottom: 8, scrollbarWidth: "none" }}>
                {CROP_CATEGORIES.map((cat) => {
                  const isActive = profileCropCategory === cat.id;
                  const label = cat.label[lang as "te" | "hi"] || cat.label.en;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setProfileCropCategory(cat.id)}
                      style={{
                        background: isActive ? C.primary : "#F0F4EF",
                        color: isActive ? "#fff" : C.ink,
                        border: `1px solid ${isActive ? C.primary : "transparent"}`,
                        borderRadius: 16,
                        padding: "3px 9px",
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                        display: "flex",
                        alignItems: "center",
                        gap: 3,
                        flexShrink: 0,
                      }}
                    >
                      <span>{cat.icon}</span>
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, maxHeight: 220, overflowY: "auto", padding: 2 }}>
                {POPULAR_CROPS_ITEMS
                  .filter((c) => profileCropCategory === "all" || c.category === profileCropCategory)
                  .map((cropItem) => {
                    const selected = isCropSelected(cropItem.key);
                    const cropName = cropItem.label[lang as "te" | "hi"] || cropItem.label.en;
                    return (
                      <SecondaryButton
                        key={cropItem.key}
                        active={selected}
                        onClick={() => toggleCropSelection(cropItem.key)}
                        style={{ padding: "8px 12px", flex: "1 1 calc(46% - 8px)", fontSize: 12.5, display: "flex", alignItems: "center", gap: 6 }}
                      >
                        <span>{cropItem.icon}</span>
                        <span>{cropName}</span>
                      </SecondaryButton>
                    );
                  })}
              </div>
            </FieldRow>

            <FieldRow label={t("location_section_title") || "Farm Location"}>
              <input
                style={inputStyle}
                value={form.location || ""}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </FieldRow>

            <div style={{ marginTop: 10 }}>
              <button
                type="button"
                onClick={autoDetectProfileLocation}
                disabled={detectingGps}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: C.leafLight,
                  color: C.primary,
                  border: `1px solid ${C.leaf}`,
                  borderRadius: 8,
                  padding: "8px 14px",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: "pointer",
                  width: "100%",
                  justifyContent: "center",
                }}
              >
                {detectingGps ? <Loader2 size={15} className="bhm-spin" /> : <Navigation size={15} />}
                {detectingGps ? t("detecting_location") : t("auto_detect_location_btn")}
              </button>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              <SecondaryButton full onClick={() => { setForm(profile); setEditing(false); }}>
                {t("cancel") || "Cancel"}
              </SecondaryButton>
              <PrimaryButton full onClick={handleSave}>
                <Check size={16} /> {t("save") || "Save Profile"}
              </PrimaryButton>
            </div>
          </Card>
        ) : (
          <>
            {/* Section 1: Land & Agricultural Specifications */}
            <Card style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, borderBottom: `1px solid ${C.border}`, paddingBottom: 8 }}>
                <div style={{ fontWeight: 800, fontSize: 15, color: C.ink, display: "flex", alignItems: "center", gap: 6 }}>
                  <Sprout size={18} color={C.primary} />
                  {t("profile_section_land")}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    style={{
                      background: C.leafLight,
                      border: `1px solid ${C.leaf}`,
                      color: C.primary,
                      fontSize: 11.5,
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: 6,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 4
                    }}
                  >
                    <Wrench size={12} /> {t("edit") || "Edit"}
                  </button>
                  <span style={{ fontSize: 11.5, background: C.leafLight, color: C.primary, fontWeight: 700, padding: "2px 8px", borderRadius: 6 }}>
                    {profile.farmSize}
                  </span>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
                <div style={{ background: "#F8FAF7", padding: "10px 12px", borderRadius: 10, border: `1px solid ${C.border}` }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: C.inkSoft, textTransform: "uppercase" }}>
                    {t("farm_size")}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: C.primary, marginTop: 2 }}>
                    🌾 {profile.farmSize}
                  </div>
                  <div style={{ fontSize: 11, color: C.inkSoft, marginTop: 2 }}>
                    {holdingCategory}
                  </div>
                </div>

                <div style={{ background: "#F8FAF7", padding: "10px 12px", borderRadius: 10, border: `1px solid ${C.border}` }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: C.inkSoft, textTransform: "uppercase" }}>
                    {t("soil_type")}
                  </div>
                  <div style={{ fontSize: 14.5, fontWeight: 800, color: C.ink, marginTop: 2 }}>
                    🪨 {getSoilLabel(profile.soilType, lang)}
                  </div>
                  <div style={{ fontSize: 11, color: C.primary, fontWeight: 600, marginTop: 2 }}>
                    {t("profile_irrigation_val")}
                  </div>
                </div>
              </div>

              {/* Cultivated Crops Chips */}
              <div style={{ background: "#FFFFFF", borderRadius: 10, border: `1px solid ${C.border}`, padding: "10px 12px" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>
                  🌱 {t("profile_active_crops")} ({lang === "te" ? "ఫారం చూడటానికి నొక్కండి" : lang === "hi" ? "विवरण देखने हेतु क्लिक करें" : "Click to view Farm Hub"}):
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {(profile.crops || ["Cotton", "Chickpea"]).map((crop: string) => {
                    const itemKey = getCropExtendedData(crop).key;
                    const isSelected = selectedCrop === itemKey;
                    return (
                      <button
                        key={crop}
                        type="button"
                        onClick={() => {
                          setSelectedCrop?.(itemKey);
                          notify?.(`${t("crop_selected") || "Selected"}: ${getCropLabel(crop, lang)}`);
                          go("crop");
                        }}
                        style={{
                          background: isSelected ? "rgba(16, 185, 129, 0.14)" : C.leafLight,
                          color: C.primary,
                          border: `1.5px solid ${isSelected ? C.leaf : C.border}`,
                          fontSize: 13,
                          fontWeight: isSelected ? 800 : 700,
                          padding: "8px 14px",
                          borderRadius: 10,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          cursor: "pointer",
                          transition: "all 0.15s ease",
                          boxShadow: isSelected ? "0 4px 14px rgba(16, 185, 129, 0.18)" : "none",
                        }}
                      >
                        <CheckCircle2 size={14} color={C.primary} />
                        {getCropLabel(crop, lang)}
                        {isSelected && <span style={{ fontSize: 10.5, fontWeight: 800, background: C.leafLight, color: C.primary, padding: "1px 6px", borderRadius: 4 }}>{lang === "te" ? "ఎంచుకోబడింది" : lang === "hi" ? "चयनित" : "Selected"}</span>}
                        <span style={{ fontSize: 11, opacity: 0.7 }}>→</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Card>

            {/* Section 2: Farm Location & Live GPS Geolocation */}
            <Card style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, borderBottom: `1px solid ${C.border}`, paddingBottom: 8 }}>
                <div style={{ fontWeight: 800, fontSize: 15, display: "flex", alignItems: "center", gap: 6, color: C.ink }}>
                  <MapPin size={18} color={C.primary} />
                  {t("profile_section_location")}
                </div>
                {profile.gpsAccuracy && (
                  <span style={{ fontSize: 11, background: C.leafLight, color: C.primary, padding: "2px 8px", borderRadius: 6, fontWeight: 700 }}>
                    {t("gps_accuracy_label")?.replace("{acc}", String(profile.gpsAccuracy)) || `±${profile.gpsAccuracy}m`}
                  </span>
                )}
              </div>

              <div style={{ marginBottom: 12 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: C.ink, marginBottom: 4, lineHeight: 1.4 }}>
                  📍 {profile.location}
                </div>
                {profile.gpsCoords && (
                  <div style={{ fontSize: 12.5, color: C.inkSoft, display: "flex", alignItems: "center", gap: 6, background: C.sky, padding: "6px 10px", borderRadius: 8 }}>
                    <Navigation size={13} color={C.primary} />
                    <span><strong style={{ color: C.ink }}>GPS:</strong> {profile.gpsCoords}</span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={autoDetectProfileLocation}
                disabled={detectingGps}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: C.leafLight,
                  color: C.primary,
                  border: `1px solid ${C.leaf}`,
                  borderRadius: 8,
                  padding: "8px 14px",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: "pointer",
                  width: "100%",
                  justifyContent: "center",
                }}
              >
                {detectingGps ? <Loader2 size={15} className="bhm-spin" /> : <Navigation size={15} />}
                {detectingGps ? t("detecting_location") : t("auto_detect_location_btn")}
              </button>
            </Card>

            {/* Section 3: All Selected Activities & Bookings History */}
            <Card style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ fontWeight: 800, fontSize: 15, color: C.ink, display: "flex", alignItems: "center", gap: 6 }}>
                  <FileCheck size={18} color={C.primary} />
                  {t("profile_section_activity")}
                </div>
              </div>

              {/* Subtabs */}
              <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 6, marginBottom: 12, scrollbarWidth: "none" }}>
                {[
                  { id: "schemes", label: t("tab_my_schemes"), count: schemeApps.length },
                  { id: "rentals", label: t("tab_my_rentals"), count: equipmentBookings.length },
                  { id: "experts", label: t("tab_my_experts"), count: expertBookings.length },
                  { id: "plans", label: t("tab_my_plans"), count: cropPlans.length },
                  { id: "market", label: t("tab_my_market"), count: marketBookings.length + cropListings.length },
                ].map((tb) => {
                  const active = activeTab === tb.id;
                  return (
                    <button
                      key={tb.id}
                      type="button"
                      onClick={() => setActiveTab(tb.id as any)}
                      style={{
                        padding: "5px 10px",
                        borderRadius: 8,
                        border: `1px solid ${active ? C.leaf : C.border}`,
                        background: active ? C.primary : "#fff",
                        color: active ? "#fff" : C.ink,
                        fontSize: 12,
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                        cursor: "pointer",
                      }}
                    >
                      {tb.label} ({tb.count})
                    </button>
                  );
                })}
              </div>

              {/* Tab 1: Schemes */}
              {activeTab === "schemes" && (
                <div>
                  {schemeApps.length === 0 ? (
                    <div style={{ padding: "16px 10px", textAlign: "center", color: C.inkSoft, fontSize: 13 }}>
                      {t("no_records_in_category")}
                    </div>
                  ) : (
                    <div style={{ display: "grid", gap: 10 }}>
                      {schemeApps.map((app: any, idx: number) => (
                        <div
                          key={idx}
                          onClick={() => {
                            const foundScheme = SCHEMES.find((s) => s.id === app.schemeId);
                            if (foundScheme && setSelectedScheme && go) {
                              setSelectedScheme(foundScheme);
                              go("schemeDetail");
                            }
                          }}
                          style={{
                            padding: "10px 12px",
                            borderRadius: 10,
                            background: "#F8FAF7",
                            border: `1px solid ${C.border}`,
                            cursor: "pointer",
                          }}
                        >
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                            <div style={{ fontWeight: 800, fontSize: 14, color: C.ink }}>
                              {app.name}
                            </div>
                            <span style={{ fontSize: 11, background: C.leafLight, color: C.primary, fontWeight: 700, padding: "2px 6px", borderRadius: 4 }}>
                              {app.status ? statusLabel(app.status, t) : (lang === "te" ? "సమర్పించబడింది" : lang === "hi" ? "जमा किया गया" : "Submitted")}
                            </span>
                          </div>
                          <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 4, display: "flex", justifyContent: "space-between" }}>
                            <span>{lang === "te" ? "సూచన:" : lang === "hi" ? "संदर्भ:" : "Ref:"} <strong>{app.appId || "SCH-1002"}</strong></span>
                            <span>{app.date || statusLabel("Active", t)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Machinery Rentals */}
              {activeTab === "rentals" && (
                <div>
                  {equipmentBookings.length === 0 ? (
                    <div style={{ padding: "16px 10px", textAlign: "center", color: C.inkSoft, fontSize: 13 }}>
                      {t("no_records_in_category")}
                    </div>
                  ) : (
                    <div style={{ display: "grid", gap: 10 }}>
                      {equipmentBookings.map((bk: any, idx: number) => (
                        <div key={idx} style={{ padding: "10px 12px", borderRadius: 10, background: "#F8FAF7", border: `1px solid ${C.border}` }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                            <div style={{ fontWeight: 800, fontSize: 14, color: C.ink }}>
                              🚜 {bk.equipmentName || (t("nav_rent"))}
                            </div>
                            <span style={{ fontSize: 11, background: C.accentLight, color: "#854D0E", fontWeight: 700, padding: "2px 6px", borderRadius: 4 }}>
                              {statusLabel(bk.status || "Upcoming", t)}
                            </span>
                          </div>
                          <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 4 }}>
                            {lang === "te" ? "సూచన:" : lang === "hi" ? "संदर्भ:" : "Ref:"} <strong>{bk.id || `EQ-${idx+1}`}</strong> · {bk.durationHours ? `${bk.durationHours} ${lang === "te" ? "గంటలు" : lang === "hi" ? "घंटे" : "hrs"}` : (lang === "te" ? "1 రోజు" : lang === "hi" ? "1 दिन" : "1 Day")} · ₹{bk.totalCost || 2200}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 3: Expert Consultations */}
              {activeTab === "experts" && (
                <div>
                  {expertBookings.length === 0 ? (
                    <div style={{ padding: "16px 10px", textAlign: "center", color: C.inkSoft, fontSize: 13 }}>
                      {t("no_records_in_category")}
                    </div>
                  ) : (
                    <div style={{ display: "grid", gap: 10 }}>
                      {expertBookings.map((exp: any, idx: number) => (
                        <div key={idx} style={{ padding: "10px 12px", borderRadius: 10, background: "#F8FAF7", border: `1px solid ${C.border}` }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                            <div style={{ fontWeight: 800, fontSize: 14, color: C.ink }}>
                              👨‍⚕️ {exp.expertName || t("f_expert")}
                            </div>
                            <span style={{ fontSize: 11, background: C.leafLight, color: C.primary, fontWeight: 700, padding: "2px 6px", borderRadius: 4 }}>
                              {exp.status ? statusLabel(exp.status, t) : (lang === "te" ? "నిర్ధారించబడింది" : lang === "hi" ? "पुष्ट" : "Confirmed")}
                            </span>
                          </div>
                          <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 4 }}>
                            📅 {dateLabel(exp.date || "Tomorrow", t)} · ⏰ {exp.time || "10:00 AM"} · ₹{exp.fee || 200}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 4: Crop Plans */}
              {activeTab === "plans" && (
                <div>
                  {cropPlans.length === 0 ? (
                    <div style={{ padding: "16px 10px", textAlign: "center", color: C.inkSoft, fontSize: 13 }}>
                      {t("no_records_in_category")}
                    </div>
                  ) : (
                    <div style={{ display: "grid", gap: 10 }}>
                      {cropPlans.map((cp: any, idx: number) => (
                        <div key={idx} style={{ padding: "10px 12px", borderRadius: 10, background: "#F8FAF7", border: `1px solid ${C.border}` }}>
                          <div style={{ fontWeight: 800, fontSize: 14, color: C.ink }}>
                            🌱 {cp.cropName || cp.crop || t("f_rotation")}
                          </div>
                          <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 4 }}>
                            {cp.season || (lang === "te" ? "ఖరీఫ్" : lang === "hi" ? "खरीफ" : "Kharif")} · {cp.acreage || profile.farmSize} · {cp.soilType || getSoilLabel(profile.soilType, lang)}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 5: Market Activity */}
              {activeTab === "market" && (
                <div>
                  {(marketBookings.length === 0 && cropListings.length === 0) ? (
                    <div style={{ padding: "16px 10px", textAlign: "center", color: C.inkSoft, fontSize: 13 }}>
                      {t("no_records_in_category")}
                    </div>
                  ) : (
                    <div style={{ display: "grid", gap: 10 }}>
                      {marketBookings.map((mb: any, idx: number) => (
                        <div key={`mb-${idx}`} style={{ padding: "10px 12px", borderRadius: 10, background: "#F8FAF7", border: `1px solid ${C.border}` }}>
                          <div style={{ fontWeight: 800, fontSize: 14, color: C.ink }}>
                            🏪 {mb.marketName || t("f_market")}
                          </div>
                          <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 4 }}>
                            {lang === "te" ? "పాస్:" : lang === "hi" ? "पास:" : "Pass:"} <strong>{mb.token || "TKN-410"}</strong> · {getCropLabel(mb.crop, lang)} ({mb.qty} q) · {dateLabel(mb.date, t)}
                          </div>
                        </div>
                      ))}
                      {cropListings.map((cl: any, idx: number) => (
                        <div key={`cl-${idx}`} style={{ padding: "10px 12px", borderRadius: 10, background: "#FFFBEB", border: `1px solid #FDE68A` }}>
                          <div style={{ fontWeight: 800, fontSize: 14, color: "#92400E" }}>
                            📦 {getCropLabel(cl.crop, lang)} ({cl.qty} {lang === "te" ? "క్వింటాళ్ళు" : lang === "hi" ? "क्विंटल" : "quintals"})
                          </div>
                          <div style={{ fontSize: 12, color: "#78350F", marginTop: 4 }}>
                            ₹{cl.price}/q · {lang === "te" ? "ఫోన్:" : lang === "hi" ? "फ़ोन:" : "Contact:"} {cl.phone}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </Card>
          </>
        )}

        {/* Livestock & Cattle Preferences */}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, borderBottom: `1px solid ${C.border}`, paddingBottom: 8 }}>
            <div style={{ fontWeight: 800, fontSize: 15, display: "flex", alignItems: "center", gap: 6, color: C.ink }}>
              <span>🐄</span>
              <span>{t("cattle_preference_title") || "Livestock & Animal Husbandry"}</span>
            </div>
            <span
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                padding: "3px 8px",
                borderRadius: 6,
                background: profile.cattleStatus === "not_interested" ? "#fee2e2" : profile.cattleStatus === "future" ? "#fef3c7" : C.leafLight,
                color: profile.cattleStatus === "not_interested" ? "#b91c1c" : profile.cattleStatus === "future" ? "#b45309" : C.primary,
              }}
            >
              {profile.cattleStatus === "not_interested"
                ? `🚫 ${t("cattle_option_not_interested")}`
                : profile.cattleStatus === "future"
                ? `🔮 ${t("cattle_option_future")}`
                : `🐄 ${t("cattle_option_have")}`}
            </span>
          </div>

          <div style={{ fontSize: 13, color: C.inkSoft, marginBottom: 12, lineHeight: 1.4 }}>
            {profile.cattleStatus === "not_interested"
              ? (t("cattle_feature_hidden_notice") || "Cattle feature is currently excluded from your dashboard.")
              : profile.cattleStatus === "future"
              ? (t("cattle_option_future_desc") || "Planning livestock purchase, breed guide & NABARD subsidies.")
              : (t("cattle_option_have_desc") || "Active livestock, veterinary care, vaccination schedules & milk tracker.")}
          </div>

          {profile.cattleStatus === "not_interested" ? (
            <button
              type="button"
              onClick={() => {
                const updated = { ...profile, cattleStatus: "have", cattleCategories: ["cow", "sheep"] };
                setProfile(updated);
                safeLocalSet("bhm_profile", JSON.stringify(updated));
                notify?.(t("preference_saved") || "Livestock feature re-enabled!");
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                background: C.primary,
                color: "#fff",
                border: "none",
                borderRadius: 8,
                padding: "8px 14px",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                width: "100%",
              }}
            >
              <Check size={14} />
              {t("re_enable_cattle_btn") || "Re-enable Cattle Feature"}
            </button>
          ) : (
            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                onClick={() => go("cattle")}
                style={{
                  flex: 1,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  background: C.leafLight,
                  color: C.primary,
                  border: `1px solid ${C.leaf}`,
                  borderRadius: 8,
                  padding: "8px 12px",
                  fontSize: 12.5,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                <span>🐄</span>
                <span>{t("title_cattle_hub") || "Open Cattle Hub"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const updated = { ...profile, cattleStatus: "not_interested" };
                  setProfile(updated);
                  safeLocalSet("bhm_profile", JSON.stringify(updated));
                  notify?.(t("preference_saved") || "Cattle feature hidden from dashboard.");
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 4,
                  background: "#fff",
                  color: "#b91c1c",
                  border: "1px solid #fca5a5",
                  borderRadius: 8,
                  padding: "8px 12px",
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                <X size={14} />
                <span>{t("cattle_option_not_interested")}</span>
              </button>
            </div>
          )}
        </Card>

        {/* Language Preference */}
        <Card style={{ marginBottom: 16 }}>
          <FieldRow label={t("language_label") || "App Language"}>
            <select style={inputStyle} value={lang} onChange={(e) => setLang(e.target.value)}>
              {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.native}</option>)}
            </select>
          </FieldRow>
        </Card>

        {/* Profile Action Buttons */}
        <div style={{ display: "grid", gap: 10 }}>
          <button
            type="button"
            onClick={handleRestoreDefaults}
            style={{
              padding: "11px 16px",
              borderRadius: 10,
              border: `1px solid ${C.border}`,
              background: "#fff",
              color: C.inkSoft,
              fontWeight: 700,
              fontSize: 13.5,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <Wrench size={15} />
            {t("profile_restore_defaults_btn") || "Restore Default Profile"}
          </button>

          <SecondaryButton full onClick={() => { safeLocalSet("bhm_loggedIn", "0"); window.location.reload(); }}>
            {t("logout")}
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
}
