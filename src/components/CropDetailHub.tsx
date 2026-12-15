/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from "react";
import {
  Sprout, Tractor, Wrench, ShieldCheck, Landmark, FlaskConical,
  Star, MapPin, Phone, ArrowLeft, Package, Check, BarChart3,
  TrendingUp, AlertTriangle, ShieldAlert, CheckSquare, Store,
  ArrowUpRight, Bug, Calculator, ChevronRight
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from "recharts";
import { EQUIPMENT, SCHEMES } from "../data";
import { useT } from "../translations";
import { getCropExtendedData, ALL_CROPS_REGISTRY, CropDetailInfo } from "../cropsData";
import { getCropImage } from "../data/visualAssets";
import { SpeakButton } from "./SpeakButton";

interface CropDetailHubProps {
  profile?: any;
  selectedCrop?: string;
  onSelectCrop?: (crop: string) => void;
  setSelectedCrop?: (crop: string) => void;
  onBack?: () => void;
  back?: () => void;
  go: (screen: string) => void;
  notify?: (msg: string) => void;
  lang: string;
}

const INPUT_DOSAGE_PER_ACRE: Record<string, { seedKg: number; ureaBags: number; dapBags: number; mopBags: number; bioKg: number; seedCostPerKg: number }> = {
  cotton: { seedKg: 2.25, ureaBags: 2.0, dapBags: 1.0, mopBags: 0.8, bioKg: 25, seedCostPerKg: 860 },
  paddy: { seedKg: 24, ureaBags: 2.2, dapBags: 1.2, mopBags: 0.7, bioKg: 30, seedCostPerKg: 58 },
  chilli: { seedKg: 0.12, ureaBags: 2.5, dapBags: 1.5, mopBags: 1.2, bioKg: 40, seedCostPerKg: 32000 },
  chickpea: { seedKg: 30, ureaBags: 0.4, dapBags: 1.0, mopBags: 0.4, bioKg: 15, seedCostPerKg: 95 },
  maize: { seedKg: 8, ureaBags: 2.0, dapBags: 1.0, mopBags: 0.6, bioKg: 20, seedCostPerKg: 280 },
  groundnut: { seedKg: 45, ureaBags: 0.4, dapBags: 1.0, mopBags: 0.5, bioKg: 20, seedCostPerKg: 115 },
  soybean: { seedKg: 28, ureaBags: 0.4, dapBags: 1.0, mopBags: 0.4, bioKg: 15, seedCostPerKg: 88 },
  turmeric: { seedKg: 800, ureaBags: 2.0, dapBags: 1.5, mopBags: 1.5, bioKg: 50, seedCostPerKg: 52 },
};

export function CropDetailHub({
  profile,
  selectedCrop,
  onSelectCrop,
  setSelectedCrop,
  onBack,
  back,
  go,
  notify,
  lang,
}: CropDetailHubProps) {
  const t = useT(lang);
  const L = (v: any) => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] || v.en) : v;
  const localizeLevel = (val: any, fallback: string) => {
    const raw = String(val || fallback).trim();
    const low = raw.toLowerCase();
    if (low === "low") return lang === "te" ? "తక్కువ" : lang === "hi" ? "कम" : "Low";
    if (low === "medium") return lang === "te" ? "మధ్యస్థం" : lang === "hi" ? "मध्यम" : "Medium";
    if (low === "adequate") return lang === "te" ? "సరిపడా" : lang === "hi" ? "पर्याप्त" : "Adequate";
    if (low === "high") return lang === "te" ? "అధికం" : lang === "hi" ? "उच्च" : "High";
    return raw;
  };
  const [activeTab, setActiveTab] = useState<"guide" | "mandi" | "precautions" | "schemes" | "equipment">("guide");

  // Parse default acres from farmer profile
  const defaultAcres = useMemo(() => {
    const parsed = parseFloat(String(profile?.farmSize || "3.5"));
    return !isNaN(parsed) && parsed > 0 ? parsed : 3.5;
  }, [profile?.farmSize]);
  const [calcAcres, setCalcAcres] = useState<number>(defaultAcres);

  const userCrops: string[] = (profile?.crops && profile.crops.length > 0) ? profile.crops : ["Cotton", "Chickpea"];
  const [activeCropKey, setActiveCropKey] = useState<string>(() => {
    if (selectedCrop) return getCropExtendedData(selectedCrop).key;
    if (userCrops[0]) return getCropExtendedData(userCrops[0]).key;
    return "cotton";
  });

  useEffect(() => {
    if (selectedCrop) {
      const ext = getCropExtendedData(selectedCrop);
      if (ext && ext.key !== activeCropKey) {
        setActiveCropKey(ext.key);
      }
    }
  }, [selectedCrop]);

  const cropInfo: CropDetailInfo = getCropExtendedData(activeCropKey);
  const cropDisplayName = L(cropInfo.name) || cropInfo.name?.en || activeCropKey;

  const handleSelectCrop = (cropKey: string) => {
    const ext = getCropExtendedData(cropKey);
    const key = ext?.key || cropKey;
    setActiveCropKey(key);
    onSelectCrop?.(key);
    setSelectedCrop?.(key);
    notify?.(`${lang === "te" ? "ఎంచుకున్న పంట" : lang === "hi" ? "चुनी गई फसल" : "Selected"}: ${L(ext.name) || key}`);
  };

  const handleBack = () => {
    if (typeof onBack === "function") onBack();
    else if (typeof back === "function") back();
    else go("home");
  };

  const cropSchemes = SCHEMES.filter((sc) => cropInfo.recommendedSchemes?.includes(sc.id));
  const heavyEquipment = EQUIPMENT.slice(0, 4);

  const numericPrice = useMemo(() => {
    const raw = String(cropInfo.marketRate || "7450").replace(/[^0-9]/g, "");
    return parseInt(raw, 10) || 7450;
  }, [cropInfo.marketRate]);

  const stockMetrics = useMemo(() => ({
    currentPrice: numericPrice,
    high24h: Math.round(numericPrice * 1.035),
    low24h: Math.round(numericPrice * 0.965),
    changePercent: "+2.46%",
    volumeBags: Math.round(numericPrice * 0.22) + 1100,
    momentum: lang === "te" ? "సానుకూల డిమాండ్ ▲" : lang === "hi" ? "मजबूत मांग ▲" : "Bullish Demand ▲",
  }), [numericPrice, lang]);

  const regionalMandis = useMemo(() => [
    { name: lang === "te" ? "ఖమ్మం వ్యవసాయ మార్కెట్" : lang === "hi" ? "खम्मम कृषि मंडी" : "Khammam Agri Yard", price: numericPrice + 190, dist: 45, trend: "+3.1%" },
    { name: lang === "te" ? "వరంగల్ ఎనుమాముల APMC" : lang === "hi" ? "वरंगल एनुमामुला APMC" : "Warangal Enumamula APMC", price: numericPrice + 120, dist: 14, trend: "+1.8%" },
    { name: lang === "te" ? "ఆదిలాబాద్ ప్రధాన మండి" : lang === "hi" ? "आदिलाबाद मुख्य मंडी" : "Adilabad Main Mandi", price: numericPrice, dist: 18, trend: "+2.4%" },
    { name: lang === "te" ? "నిజామాబాద్ APMC" : lang === "hi" ? "निज़ामाबाद APMC" : "Nizamabad APMC", price: numericPrice - 80, dist: 32, trend: "-0.5%" },
  ], [numericPrice, lang]);

  const seedSpecs = useMemo(() => {
    const key = cropInfo.key;
    if (key === "cotton") {
      return {
        variety: lang === "te" ? "Bt Cotton-II (బొల్గార్డ్ II హైబ్రిడ్)" : lang === "hi" ? "बीटी कॉटन-II (बोलगार्ड II)" : "Bt Cotton-II (Bollgard II Hybrid)",
        seedRate: lang === "te" ? "2.25 కిలోలు / ఎకరా" : lang === "hi" ? "2.25 किग्रा / एकड़" : "2.25 kg / acre",
        spacing: "90 cm × 45 cm",
        treatment: lang === "te" ? "ట్రైకోడెర్మా + ఇమిడాక్లోప్రిడ్ (5g/kg)" : lang === "hi" ? "ट्राइकोडर्मा + इमिडाक्लोप्रिड (5 ग्राम/किग्रा)" : "Trichoderma Viride + Imidacloprid (5g/kg)",
      };
    }
    if (key === "chilli") {
      return {
        variety: lang === "te" ? "తేజ US-341 / సింజెంటా 5531" : lang === "hi" ? "तेजा US-341 / सिंजेंटा 5531" : "Teja US-341 / Syngenta 5531",
        seedRate: lang === "te" ? "100 గ్రాములు / ఎకరా (నారుమడి)" : lang === "hi" ? "100 ग्राम / एकड़ (नर्सरी)" : "100 g / acre (Nursery)",
        spacing: "60 cm × 45 cm",
        treatment: lang === "te" ? "సూడోమోనాస్ ఫ్లోరోసెన్స్ 10g/kg" : lang === "hi" ? "सुडोमोनास फ्लोरेसेंस 10 ग्राम/किग्रा" : "Pseudomonas fluorescens 10g/kg",
      };
    }
    if (key === "paddy") {
      return {
        variety: lang === "te" ? "తెలంగాణ సోనా (RNR 15048) / BPT 5204" : lang === "hi" ? "तेलंगाना सोना (RNR 15048) / बीपीटी 5204" : "Telangana Sona (RNR 15048) / BPT 5204",
        seedRate: lang === "te" ? "24 కిలోలు / ఎకరా" : lang === "hi" ? "24 किग्रा / एकड़" : "24 kg / acre",
        spacing: "15 cm × 10 cm",
        treatment: lang === "te" ? "కార్బెండజిమ్ 2g/kg + ఉప్పు నీటి శుద్ధి" : lang === "hi" ? "कार्बेंडाजिम 2 ग्राम/किग्रा बीज उपचार" : "Carbendazim 2g/kg + Brine Dip Test",
      };
    }
    return {
      variety: lang === "te" ? "ధృవీకరించిన అధిక దిగుబడి హైబ్రిడ్" : lang === "hi" ? "प्रमाणित उच्च उपज किस्म" : "Certified High-Yield Variety",
      seedRate: lang === "te" ? "15 - 25 కిలోలు / ఎకరా" : lang === "hi" ? "15 - 25 किग्रा / एकड़" : "15 - 25 kg / acre",
      spacing: "45 cm × 20 cm",
      treatment: lang === "te" ? "జీవామృతం / ట్రైకోడెర్మా శుద్ధి" : lang === "hi" ? "जीवामृत / ट्राइकोडर्मा उपचार" : "Jeevamrut / Trichoderma Treatment",
    };
  }, [cropInfo.key, lang]);

  // Dynamic Seed, NPK Bags & Budget Calculation for farmer's acreage
  const inputBudget = useMemo(() => {
    const profileDosage = INPUT_DOSAGE_PER_ACRE[cropInfo.key] || { seedKg: 14, ureaBags: 1.5, dapBags: 1.0, mopBags: 0.5, bioKg: 20, seedCostPerKg: 180 };
    const seedKg = +(profileDosage.seedKg * calcAcres).toFixed(2);
    const ureaBags = Math.max(1, Math.ceil(profileDosage.ureaBags * calcAcres));
    const dapBags = Math.max(1, Math.ceil(profileDosage.dapBags * calcAcres));
    const mopBags = Math.max(1, Math.ceil(profileDosage.mopBags * calcAcres));
    const bioKg = Math.round(profileDosage.bioKg * calcAcres);
    const seedCost = Math.round(seedKg * profileDosage.seedCostPerKg);
    const fertCost = ureaBags * 266 + dapBags * 1350 + mopBags * 1650;
    const totalCost = seedCost + fertCost;
    return { seedKg, ureaBags, dapBags, mopBags, bioKg, seedCost, fertCost, totalCost };
  }, [cropInfo.key, calcAcres]);

  // Dynamic Soil Health values from farmer profile
  const sh = profile?.soilHealth || {};

  const tabList = [
    { key: "guide" as const, label: lang === "te" ? "సాగు & లెక్క" : lang === "hi" ? "खेती व लागत" : "Guide & Planner", icon: Sprout },
    { key: "mandi" as const, label: lang === "te" ? "మండి ధరలు" : lang === "hi" ? "मंडी भाव" : "Mandi Prices", icon: TrendingUp },
    { key: "precautions" as const, label: lang === "te" ? "జాగ్రత్తలు" : lang === "hi" ? "सावधानियां" : "Safety & Pests", icon: ShieldAlert },
    { key: "schemes" as const, label: lang === "te" ? "పథకాలు" : lang === "hi" ? "योजनाएं" : "Subsidies", icon: Landmark },
    { key: "equipment" as const, label: lang === "te" ? "యంత్రాలు" : lang === "hi" ? "मशीनरी" : "Machinery", icon: Tractor },
  ];

  return (
    <div className="px-4 sm:px-6 py-4 max-w-5xl mx-auto pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <button
          type="button"
          onClick={handleBack}
          aria-label="Back"
          className="w-10 h-10 rounded-xl bg-white border border-[#E2DFD5] flex items-center justify-center text-[#18221B] hover:border-[#143D2B] cursor-pointer flex-shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 min-w-0">
          <div className="text-xs font-bold text-[#2E6F4E]">
            {lang === "te" ? "రైతు పంటల సమాచార కేంద్రం" : lang === "hi" ? "किसान फसल सलाह केंद्र" : "Crop Operations Hub"}
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#18221B] truncate flex items-center gap-2">
            <span>{cropInfo.emoji}</span>
            <span>{cropDisplayName}</span>
          </h1>
        </div>
        <button
          type="button"
          onClick={() => go("pest")}
          className="min-h-[40px] px-3 bg-white border border-[#E2DFD5] rounded-xl text-xs font-bold text-[#143D2B] hover:border-[#143D2B] flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <Bug className="w-4 h-4 text-[#C86D14]" />
          <span>{lang === "te" ? "ఆకు స్కాన్" : lang === "hi" ? "रोग स्कैन" : "Scan Leaf"}</span>
        </button>
      </div>

      {/* Clean Unified Crop Switcher Bar */}
      <div className="bg-white border border-[#E2DFD5] rounded-2xl p-4 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <img
              src={getCropImage(cropInfo.key)}
              alt={cropDisplayName}
              className="w-14 h-14 rounded-xl object-cover border border-[#E2DFD5] flex-shrink-0"
            />
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#566358]">
                {lang === "te" ? "ప్రస్తుతం ఎంచుకున్న పంట" : lang === "hi" ? "चयनित फसल" : "Active Crop"}
              </div>
              <div className="text-base font-extrabold text-[#143D2B]">
                {cropInfo.emoji} {cropDisplayName} ·{" "}
                <span className="font-mono tabular-nums">
                  ₹{numericPrice.toLocaleString("en-IN")}/{lang === "te" ? "క్విం" : lang === "hi" ? "क्विं" : "Q"}
                </span>
              </div>
            </div>
          </div>

          <select
            value={cropInfo.key}
            onChange={(e) => handleSelectCrop(e.target.value)}
            aria-label="Select crop"
            className="h-10 px-3 rounded-xl border border-[#143D2B]/30 bg-[#F5F3EC] text-sm font-bold text-[#143D2B] cursor-pointer focus:outline-none"
          >
            <optgroup label={lang === "te" ? "మీ ప్రొఫైల్ పంటలు" : lang === "hi" ? "आपकी प्रोफ़ाइल फसलें" : "Your Farm Crops"}>
              {userCrops.map((c) => {
                const item = getCropExtendedData(c);
                return (
                  <option key={`opt-${item.key}`} value={item.key}>
                    {item.emoji} {L(item.name)}
                  </option>
                );
              })}
            </optgroup>
            <optgroup label={lang === "te" ? "ఇతర పంటలు" : lang === "hi" ? "अन्य फसलें" : "All Crops"}>
              {Object.values(ALL_CROPS_REGISTRY).map((c) => (
                <option key={`all-${c.key}`} value={c.key}>
                  {c.emoji} {L(c.name)}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        {/* Fast Switch Buttons */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {Object.values(ALL_CROPS_REGISTRY).map((regCrop) => {
            const active = regCrop.key === cropInfo.key;
            const isUserCrop = userCrops.some((uc) => getCropExtendedData(uc).key === regCrop.key);
            return (
              <button
                key={regCrop.key}
                type="button"
                onClick={() => handleSelectCrop(regCrop.key)}
                className={`min-h-[40px] pl-1.5 pr-3 py-1 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer flex items-center gap-2 transition-colors ${
                  active
                    ? "bg-[#143D2B] text-white"
                    : isUserCrop
                    ? "bg-[#E6F2EA] text-[#143D2B] border border-[#2E6F4E]/30"
                    : "bg-[#F5F3EC] text-[#566358] border border-[#E2DFD5] hover:text-[#18221B]"
                }`}
              >
                <img
                  src={getCropImage(regCrop.key)}
                  alt={L(regCrop.name)}
                  className="w-6 h-6 rounded-lg object-cover flex-shrink-0"
                />
                <span>{L(regCrop.name)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="grid grid-cols-5 gap-1 bg-[#E8E5DA] p-1 rounded-xl mb-5 overflow-x-auto">
        {tabList.map((tab) => {
          const active = activeTab === tab.key;
          const IconComp = tab.icon;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`min-h-[44px] px-2 py-2 rounded-lg text-[11px] sm:text-xs font-bold flex flex-col sm:flex-row items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
                active ? "bg-white text-[#143D2B] shadow-xs" : "text-[#566358] hover:text-[#18221B]"
              }`}
            >
              <IconComp className="w-4 h-4 flex-shrink-0" />
              <span className="truncate max-w-full">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: CULTIVATION GUIDE & PER-ACRE INPUT COST CALCULATOR */}
      {activeTab === "guide" && (
        <div className="flex flex-col gap-5">
          {/* Interactive Per-Acre Seed & Fertilizer Budget Planner */}
          <div className="bg-white border border-[#143D2B]/25 rounded-2xl p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2DFD5]">
              <div>
                <h2 className="text-base font-extrabold text-[#143D2B] flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-[#C86D14]" />
                  <span>
                    {lang === "te"
                      ? "విత్తనాలు & ఎరువుల ఖర్చు లెక్క (ఎకరాల వారీగా)"
                      : lang === "hi"
                      ? "बीज व खाद मात्रा एवं लागत कैलकुलेटर"
                      : "Per-Acre Seed, Fertilizer & Input Budget Planner"}
                  </span>
                </h2>
                <p className="text-xs text-[#566358] mt-0.5">
                  {lang === "te"
                    ? `${cropDisplayName} సాగుకు అవసరమైన సంచులు & అంచనా పెట్టుబడి`
                    : lang === "hi"
                    ? `${cropDisplayName} की खेती हेतु आवश्यक बैग व अनुमानित लागत`
                    : `Exact seed weight, fertilizer bags & govt-rate budget for ${cropDisplayName}`}
                </p>
              </div>

              <div className="flex items-center gap-2 bg-[#F5F3EC] p-1.5 rounded-xl border border-[#E2DFD5]">
                <button
                  type="button"
                  onClick={() => setCalcAcres((a) => Math.max(0.5, +(a - 0.5).toFixed(1)))}
                  className="w-9 h-9 rounded-lg bg-white border border-[#E2DFD5] font-extrabold text-[#18221B] cursor-pointer"
                >
                  -
                </button>
                <span className="px-2 text-sm font-extrabold text-[#143D2B] font-mono tabular-nums whitespace-nowrap">
                  {calcAcres} {lang === "te" ? "ఎకరాలు" : lang === "hi" ? "एकड़" : "Acres"}
                </span>
                <button
                  type="button"
                  onClick={() => setCalcAcres((a) => Math.min(50, +(a + 0.5).toFixed(1)))}
                  className="w-9 h-9 rounded-lg bg-white border border-[#E2DFD5] font-extrabold text-[#18221B] cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 py-4 border-b border-[#E2DFD5]">
              <div>
                <div className="text-[11px] font-semibold text-[#566358]">
                  {lang === "te" ? "విత్తనాలు" : lang === "hi" ? "बीज मात्रा" : "Total Seed"}
                </div>
                <div className="text-lg font-black text-[#18221B] font-mono tabular-nums mt-0.5">
                  {inputBudget.seedKg} kg
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#566358]">
                  {lang === "te" ? "యూరియా (45kg)" : lang === "hi" ? "यूरिया (45kg)" : "Urea (45kg bags)"}
                </div>
                <div className="text-lg font-black text-[#143D2B] font-mono tabular-nums mt-0.5">
                  {inputBudget.ureaBags} {lang === "te" ? "బస్తాలు" : lang === "hi" ? "बैग" : "bags"}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#566358]">
                  {lang === "te" ? "డిఎపి (50kg)" : lang === "hi" ? "डीएपी (50kg)" : "DAP (50kg bags)"}
                </div>
                <div className="text-lg font-black text-[#143D2B] font-mono tabular-nums mt-0.5">
                  {inputBudget.dapBags} {lang === "te" ? "బస్తాలు" : lang === "hi" ? "बैग" : "bags"}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#566358]">
                  {lang === "te" ? "పొటాష్ MOP" : lang === "hi" ? "पोटाश MOP" : "MOP (50kg bags)"}
                </div>
                <div className="text-lg font-black text-[#143D2B] font-mono tabular-nums mt-0.5">
                  {inputBudget.mopBags} {lang === "te" ? "బస్తాలు" : lang === "hi" ? "बैग" : "bags"}
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-[11px] font-semibold text-[#566358]">
                  {lang === "te" ? "అంచనా ఇన్‌పుట్ ఖర్చు" : lang === "hi" ? "अनुमानित खर्च" : "Est. Input Budget"}
                </div>
                <div className="text-lg font-black text-[#C86D14] font-mono tabular-nums mt-0.5">
                  ₹{inputBudget.totalCost.toLocaleString("en-IN")}
                </div>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[#566358]">
                {lang === "te"
                  ? `విత్తనాలు: ₹${inputBudget.seedCost.toLocaleString("en-IN")} · ఎరువులు: ₹${inputBudget.fertCost.toLocaleString("en-IN")}`
                  : lang === "hi"
                  ? `बीज: ₹${inputBudget.seedCost.toLocaleString("en-IN")} · खाद: ₹${inputBudget.fertCost.toLocaleString("en-IN")}`
                  : `Seed: ₹${inputBudget.seedCost.toLocaleString("en-IN")} · Govt-MRP Fertilizers: ₹${inputBudget.fertCost.toLocaleString("en-IN")}`}
              </span>
              <button
                type="button"
                onClick={() => go("fertilizer")}
                className="font-bold text-[#143D2B] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>{lang === "te" ? "ఎరువుల స్టోర్‌కి వెళ్ళండి" : lang === "hi" ? "खाद स्टोर खोलें" : "Order Fertilizers"}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Seed Variety & Soil Health Unified Card */}
          <div className="bg-white border border-[#E2DFD5] rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2DFD5]">
              <h2 className="text-base font-extrabold text-[#18221B] flex items-center gap-2">
                <Package className="w-5 h-5 text-[#143D2B]" />
                <span>
                  {lang === "te" ? `${cropDisplayName} విత్తన & నేల వివరాలు` : lang === "hi" ? `${cropDisplayName} बीज व मिट्टी विवरण` : `${cropDisplayName} Seed & Soil Matrix`}
                </span>
              </h2>
              <button
                type="button"
                onClick={() => go("soil")}
                className="text-xs font-bold text-[#143D2B] hover:underline cursor-pointer flex items-center gap-1"
              >
                <FlaskConical className="w-3.5 h-3.5" />
                <span>{lang === "te" ? "నేల పరీక్ష ల్యాబ్స్" : lang === "hi" ? "मिट्टी जांच लैब" : "Soil Labs"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4 border-b border-[#E2DFD5]">
              <div>
                <div className="text-[11px] font-bold text-[#566358] uppercase">
                  {lang === "te" ? "విత్తన రకం" : lang === "hi" ? "बीज किस्म" : "Variety / Hybrid"}
                </div>
                <div className="text-sm font-extrabold text-[#143D2B] mt-1">{seedSpecs.variety}</div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#566358] uppercase">
                  {lang === "te" ? "నాటు దూరం" : lang === "hi" ? "रोपाई दूरी" : "Plant Spacing"}
                </div>
                <div className="text-sm font-extrabold text-[#18221B] font-mono tabular-nums mt-1">{seedSpecs.spacing}</div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#566358] uppercase">
                  {lang === "te" ? "ఎకరా మోతాదు" : lang === "hi" ? "बीज दर" : "Seed Rate"}
                </div>
                <div className="text-sm font-extrabold text-[#18221B] font-mono tabular-nums mt-1">{seedSpecs.seedRate}</div>
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#566358] uppercase">
                  {lang === "te" ? "విత్తన శుద్ధి" : lang === "hi" ? "बीज उपचार" : "Seed Treatment"}
                </div>
                <div className="text-xs font-bold text-[#15803D] mt-1">{seedSpecs.treatment}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div>
                <div className="text-[11px] font-semibold text-[#566358]">
                  {lang === "te" ? "మీ భూమి pH విలువ" : lang === "hi" ? "आपकी मिट्टी pH" : "Passbook Soil pH"}
                </div>
                <div className="text-sm font-extrabold text-[#143D2B] font-mono tabular-nums mt-0.5">
                  pH {sh.ph || "6.8"} · {lang === "te" ? "అనుకూలం" : lang === "hi" ? "अनुकूल" : "Optimal"}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#566358]">
                  {lang === "te" ? "సేంద్రీయ కార్బన్" : lang === "hi" ? "जैविक कार्बन" : "Organic Carbon"}
                </div>
                <div className="text-sm font-extrabold text-[#18221B] font-mono tabular-nums mt-0.5">
                  {sh.organicCarbon || (lang === "te" ? "0.62% (మధ్యస్థం)" : lang === "hi" ? "0.62% (मध्यम)" : "0.62% (Moderate)")}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#566358]">
                  {lang === "te" ? "NPK పోషకాల స్థితి" : lang === "hi" ? "NPK पोषक स्थिति" : "NPK Status"}
                </div>
                <div className="text-xs font-bold text-[#18221B] mt-0.5">
                  N: {localizeLevel(sh.nitrogen, "Medium")} · P: {localizeLevel(sh.phosphorus, "Adequate")} · K: {localizeLevel(sh.potassium, "High")}
                </div>
              </div>
            </div>
          </div>

          {/* Growth Stages Chart */}
          <div className="bg-white border border-[#E2DFD5] rounded-2xl p-5">
            <h2 className="text-base font-extrabold text-[#18221B] flex items-center gap-2 mb-1">
              <BarChart3 className="w-5 h-5 text-[#143D2B]" />
              <span>
                {lang === "te" ? `${cropDisplayName} ఎదుగుదల & పోషకాల చార్ట్` : lang === "hi" ? `${cropDisplayName} वृद्धि व पोषक चार्ट` : `${cropDisplayName} Growth Stages & Nutrient Demand`}
              </span>
            </h2>
            <p className="text-xs text-[#566358] mb-4">
              {lang === "te" ? "దశలవారీ N, P, K మరియు నీటి అవసరం (%)" : lang === "hi" ? "चरणबद्ध N, P, K और जल आवश्यकता (%)" : "Nitrogen (N), Phosphorus (P), Potassium (K) & Water demand across stages"}
            </p>
            <div className="w-full h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={cropInfo.growthChartData.map((pt) => ({
                    stage: L(pt.stage),
                    Nitrogen: pt.Nitrogen,
                    Phosphorus: pt.Phosphorus,
                    Potassium: pt.Potassium,
                    Water: pt.Water,
                  }))}
                  margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2DFD5" vertical={false} />
                  <XAxis dataKey="stage" tick={{ fontSize: 11, fill: "#566358" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#566358" }} />
                  <Tooltip
                    contentStyle={{ background: "#FFFFFF", borderRadius: 10, border: "1px solid #E2DFD5", fontSize: 12 }}
                    formatter={(value: any, name: any) => [`${value}%`, name]}
                  />
                  <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
                  <Bar dataKey="Nitrogen" name={lang === "te" ? "నత్రజని (N)" : lang === "hi" ? "नाइट्रोजन (N)" : "Nitrogen (N)"} fill="#143D2B" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Phosphorus" name={lang === "te" ? "భాస్వరం (P)" : lang === "hi" ? "फास्फोरस (P)" : "Phosphorus (P)"} fill="#C86D14" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Potassium" name={lang === "te" ? "పొటాష్ (K)" : lang === "hi" ? "पोटाश (K)" : "Potassium (K)"} fill="#2E6F4E" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Water" name={lang === "te" ? "నీరు" : lang === "hi" ? "जल मांग" : "Water"} fill="#64748B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Step-by-Step Cultivation Guide */}
          <div className="bg-white border border-[#E2DFD5] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E2DFD5] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sprout className="w-5 h-5 text-[#143D2B]" />
                <h2 className="text-base font-extrabold text-[#18221B]">
                  {lang === "te" ? `${cropDisplayName} దశలవారీ సాగు మార్గదర్శి` : lang === "hi" ? `${cropDisplayName} चरणबद्ध खेती गाइड` : `${cropDisplayName} Step-by-Step Cultivation Guide`}
                </h2>
              </div>
              <SpeakButton
                text={cropInfo.stages.map((st: any) => `${L(st.step)}: ${L(st.desc)}`).join(" ")}
                lang={lang}
                id={`crop-guide-speak-${cropInfo.key}`}
                compact
              />
            </div>
            <div className="divide-y divide-[#E2DFD5]">
              {cropInfo.stages.map((st: any, idx: number) => (
                <div key={idx} className="p-4 sm:px-5 flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-lg bg-[#143D2B] text-white text-xs font-extrabold flex items-center justify-center flex-shrink-0 font-mono mt-0.5">
                    {idx + 1}
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-[#18221B]">{L(st.step)}</div>
                    <div className="text-xs sm:text-sm text-[#566358] leading-relaxed mt-1">{L(st.desc)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MANDI PRICES */}
      {activeTab === "mandi" && (
        <div className="flex flex-col gap-5">
          <div className="bg-[#143D2B] text-white rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                {lang === "te" ? "ప్రస్తుత మండి ధర" : lang === "hi" ? "वर्तमान मंडी भाव" : "Live Mandi Benchmark"}
              </span>
              <span className="text-xs font-bold text-emerald-300">{stockMetrics.momentum}</span>
            </div>

            <div className="text-3xl sm:text-4xl font-black font-mono tabular-nums">
              ₹{stockMetrics.currentPrice.toLocaleString("en-IN")}
              <span className="text-sm font-sans font-medium text-stone-300 ml-1">
                / {lang === "te" ? "క్వింటాల్" : lang === "hi" ? "क्विंटल" : "Quintal"}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 mt-4 border-t border-white/15 font-mono tabular-nums text-xs">
              <div>
                <div className="text-stone-300 text-[11px] font-sans">{lang === "te" ? "నేటి మార్పు" : lang === "hi" ? "आज का बदलाव" : "24h Change"}</div>
                <div className="font-extrabold text-emerald-300 text-sm">{stockMetrics.changePercent}</div>
              </div>
              <div>
                <div className="text-stone-300 text-[11px] font-sans">{lang === "te" ? "గరిష్టం" : lang === "hi" ? "उच्चतम" : "24h High"}</div>
                <div className="font-extrabold text-sm">₹{stockMetrics.high24h.toLocaleString("en-IN")}</div>
              </div>
              <div>
                <div className="text-stone-300 text-[11px] font-sans">{lang === "te" ? "కనిష్టం" : lang === "hi" ? "न्यूनतम" : "24h Low"}</div>
                <div className="font-extrabold text-sm">₹{stockMetrics.low24h.toLocaleString("en-IN")}</div>
              </div>
              <div>
                <div className="text-stone-300 text-[11px] font-sans">{lang === "te" ? "రాకలు" : lang === "hi" ? "आवक" : "Arrivals"}</div>
                <div className="font-extrabold text-sm">{stockMetrics.volumeBags.toLocaleString("en-IN")} {lang === "te" ? "క్విం" : lang === "hi" ? "क्विं" : "Q"}</div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#E2DFD5] rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E2DFD5] flex items-center gap-2">
              <Store className="w-4 h-4 text-[#143D2B]" />
              <h3 className="text-sm font-extrabold text-[#18221B]">
                {lang === "te" ? `${cropDisplayName} సమీప APMC ధరలు` : lang === "hi" ? `${cropDisplayName} नजदीकी मंडी भाव` : `Regional APMC Rates for ${cropDisplayName}`}
              </h3>
            </div>
            <div className="divide-y divide-[#E2DFD5]">
              {regionalMandis.map((rm, idx) => (
                <div key={idx} className="px-5 py-3.5 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-[#18221B]">{rm.name}</div>
                    <div className="text-xs text-[#566358] flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{rm.dist} {lang === "te" ? "కి.మీ" : lang === "hi" ? "किमी" : "km"}</span>
                    </div>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <div className="text-base font-extrabold text-[#143D2B]">
                      ₹{rm.price.toLocaleString("en-IN")}/{lang === "te" ? "క్విం" : lang === "hi" ? "क्विं" : "Q"}
                    </div>
                    <div className={`text-xs font-bold ${rm.trend.startsWith("+") ? "text-emerald-700" : "text-rose-700"}`}>
                      {rm.trend}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-[#E2DFD5] bg-[#FAF9F5]">
              <button
                type="button"
                onClick={() => go("market")}
                className="w-full min-h-[44px] bg-[#C86D14] hover:bg-[#AD5C0D] text-white font-extrabold text-sm rounded-xl flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{lang === "te" ? "పూర్తి మండి & అమ్మకం తెరవండి" : lang === "hi" ? "पूर्ण मंडी व बिक्री खोलें" : "Open Full Mandi Terminal & Sell"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PRECAUTIONS & SAFETY */}
      {activeTab === "precautions" && (
        <div className="flex flex-col gap-4">
          <div className="bg-[#FFFBEB] border border-[#F59E0B]/40 rounded-2xl p-4 sm:p-5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#B45309] flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-extrabold text-[#92400E]">
                {lang === "te" ? `${cropDisplayName} వాతావరణ జాగ్రత్తలు` : lang === "hi" ? `${cropDisplayName} मौसम सावधानियां` : `${cropDisplayName} Weather & Drainage Advisory`}
              </h3>
              <p className="text-xs sm:text-sm text-[#78350F] mt-1 leading-relaxed">
                {lang === "te"
                  ? "వర్ష సూచన సమయంలో పొలంలో నీరు నిలవకుండా డ్రైనేజీ కాలువలు శుభ్రం చేయండి. తడి ఆకులపై పిచికారీ చేయవద్దు."
                  : lang === "hi"
                  ? "बारिश के पूर्वानुमान के समय खेत में जल निकासी व्यवस्था ठीक रखें। गीली पत्तियों पर छिड़काव न करें।"
                  : "Keep field drainage furrows clear ahead of heavy showers. Avoid foliar pesticide sprays during rain forecasts or high wind speeds."}
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#E2DFD5] rounded-2xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2DFD5] mb-3">
              <h3 className="text-base font-extrabold text-[#18221B] flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-[#B91C1C]" />
                <span>{lang === "te" ? "సస్యరక్షణ & పురుగుల హెచ్చరిక" : lang === "hi" ? "कीट व रोग चेतावनी" : "Active Pest & Disease Precautions"}</span>
              </h3>
              <div className="flex items-center gap-2">
                <SpeakButton
                  text={L(cropInfo.pestAlert)}
                  lang={lang}
                  id={`crop-pest-speak-${cropInfo.key}`}
                  compact
                />
                <button
                  type="button"
                  onClick={() => go("pest")}
                  className="text-xs font-bold text-[#B91C1C] hover:underline cursor-pointer"
                >
                  {lang === "te" ? "AI స్కాన్ చేయండి →" : lang === "hi" ? "AI स्कैन करें →" : "Run AI Leaf Scan →"}
                </button>
              </div>
            </div>

            <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3.5 mb-4 text-xs sm:text-sm text-[#7F1D1D] font-medium leading-relaxed">
              <strong className="font-extrabold text-[#991B1B] block mb-0.5">
                {lang === "te" ? "ప్రధాన హెచ్చరిక:" : lang === "hi" ? "मुख्य चेतावनी:" : "Field Alert:"}
              </strong>
              {L(cropInfo.pestAlert)}
            </div>

            <div className="divide-y divide-[#E2DFD5]">
              {[
                lang === "te"
                  ? "వారానికి ఒకసారి ఆకుల వెనుక భాగంలో రసం పీల్చే పురుగులను తనిఖీ చేయండి."
                  : lang === "hi"
                  ? "हफ्ते में एक बार पत्तियों के नीचे रस चूसने वाले कीटों की जांच करें।"
                  : "Inspect leaf undersides weekly for early aphids, jassids, or whiteflies.",
                lang === "te"
                  ? "ఎకరానికి 15 పసుపు, నీలం రంగు జిగురు అట్టలు (Sticky Traps) అమర్చండి."
                  : lang === "hi"
                  ? "प्रति एकड़ 15 पीले और नीले चिपचिपे ट्रैप लगाएं।"
                  : "Install 15 yellow/blue sticky traps per acre across field wind direction.",
              ].map((tip, i) => (
                <div key={i} className="py-3 flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#18221B]">
                  <CheckSquare className="w-4 h-4 text-[#143D2B] flex-shrink-0" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SCHEMES */}
      {activeTab === "schemes" && (
        <div className="flex flex-col gap-3">
          {cropSchemes.map((sc) => (
            <div key={sc.id} className="bg-white border border-[#E2DFD5] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#2E6F4E] mb-1">
                  {L(sc.subsidyRate)}
                </div>
                <h3 className="text-base font-extrabold text-[#18221B]">{L(sc.name)}</h3>
                <p className="text-xs sm:text-sm text-[#566358] mt-1">{L(sc.benefit)}</p>
              </div>
              <button
                type="button"
                onClick={() => go("schemes")}
                className="min-h-[42px] px-4 bg-[#143D2B] text-white text-xs font-bold rounded-xl whitespace-nowrap cursor-pointer flex-shrink-0"
              >
                {lang === "te" ? "వివరాలు & దరఖాస్తు" : lang === "hi" ? "विवरण व आवेदन" : "View & Apply"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* TAB 5: EQUIPMENT */}
      {activeTab === "equipment" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {heavyEquipment.map((eq) => (
            <div key={eq.id} className="bg-white border border-[#E2DFD5] rounded-2xl p-4 flex gap-3.5 items-center">
              <img src={eq.image} alt={L(eq.name)} className="w-20 h-20 rounded-xl object-cover flex-shrink-0 border border-[#E2DFD5]" />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-extrabold text-[#18221B] truncate">{L(eq.name)}</h3>
                <div className="text-xs text-[#566358] mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span className="truncate">
                    {L(eq.location)} · {eq.distance} {lang === "te" ? "కి.మీ" : lang === "hi" ? "किमी" : "km"}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm font-extrabold text-[#143D2B] font-mono tabular-nums">
                    ₹{eq.priceHour}{t("per_hour")}
                  </span>
                  <button
                    type="button"
                    onClick={() => go("equipment")}
                    className="min-h-[34px] px-3 bg-[#143D2B] text-white text-xs font-bold rounded-lg cursor-pointer"
                  >
                    {lang === "te" ? "బుక్ చేయండి" : lang === "hi" ? "बुक करें" : "Rent"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
