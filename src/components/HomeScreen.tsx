/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import {
  Sprout,
  Tractor,
  FlaskConical,
  Landmark,
  Award,
  Store,
  Stethoscope,
  ShieldCheck,
  Bug,
  Bot,
  Users,
  User,
  Bell,
  MapPin,
  Navigation,
  Loader2,
  Mic,
  Calendar,
  TrendingUp,
  AlertTriangle,
  ChevronDown,
  X,
  Droplets,
  Wind,
  CloudRain,
  Sun,
  ArrowRight,
  Clock,
  AlertCircle,
  Trash2,
  RotateCcw,
  CheckCircle2,
  SprayCan,
  Calculator,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { C } from "../data";
import { useT } from "../translations";
import { ALL_CROPS_REGISTRY } from "../cropsData";
import { OFFICIAL_LAND_RECORDS } from "../data/landRecordsData";
import { fetchAgroWeather, WeatherData } from "../services/weatherService";
import { MarketStockTerminal } from "./MarketStockTerminal";
import { BhumitraLogo } from "./BhumitraLogo";
import { getPreciseLocation } from "../utils/geolocation";
import { FARMER_VISUAL_SHORTCUTS, getCropImage } from "../data/visualAssets";
import { SpeakButton } from "./SpeakButton";

interface HomeScreenProps {
  profile: any;
  setProfile: (p: any) => void;
  notify?: (msg: string) => void;
  go: (screen: string) => void;
  unreadCount: number;
  equipmentBookings: any[];
  cropPlans: any[];
  lang: string;
  onOpenLiveVoice?: () => void;
  onOpenMaps?: () => void;
  selectedCrop?: string;
  setSelectedCrop?: (crop: string) => void;
  ALL_CROPS_CATALOG: any[];
  CropListSelectorModal: any;
  formatHistorySeason: (s: string, l: string) => string;
  formatHistoryCropName: (n: string, l: string) => string;
  formatHistoryYield: (y: string, l: string) => string;
  formatHistorySoilHealth: (sh: string, l: string) => string;
  dateLabel: (d: any, t: any) => string;
  statusLabel: (st: any, t: any) => string;
  getCropLabel: (c: string, l: string) => string;
  safeLocalSet: (k: string, v: string) => void;
}

export function HomeScreen({
  profile,
  setProfile,
  notify,
  go,
  unreadCount,
  equipmentBookings,
  lang,
  onOpenLiveVoice,
  onOpenMaps,
  selectedCrop,
  setSelectedCrop,
  ALL_CROPS_CATALOG,
  CropListSelectorModal,
  formatHistorySeason,
  formatHistoryCropName,
  formatHistoryYield,
  formatHistorySoilHealth,
  dateLabel,
  statusLabel,
  safeLocalSet,
}: HomeScreenProps) {
  const t = useT(lang);
  const [refreshingGps, setRefreshingGps] = useState(false);
  const [showYieldChart, setShowYieldChart] = useState(false);
  const [showAddCropHistoryModal, setShowAddCropHistoryModal] = useState(false);
  const [showAllCropsPicker, setShowAllCropsPicker] = useState(false);

  const [newSeason, setNewSeason] = useState("");
  const [newCropName, setNewCropName] = useState("");
  const [newYield, setNewYield] = useState("");
  const [newSoilHealth, setNewSoilHealth] = useState("");

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(true);

  const L = (obj: any) => (obj && typeof obj === "object" ? obj[lang] || obj.en : obj);

  const currentCropKey = (selectedCrop || profile?.crops?.[0] || "cotton").toLowerCase();
  const cropInfo = ALL_CROPS_REGISTRY[currentCropKey] || ALL_CROPS_REGISTRY.cotton;

  const fallbackSoil = OFFICIAL_LAND_RECORDS[0]?.soilHealth || {
    ph: 7.2,
    nitrogen: "180",
    phosphorus: "28",
    potassium: "240",
    organicCarbon: "0.54%",
  };
  const activeSoilHealth = profile?.soilHealth || fallbackSoil;
  const activeSoilPh = Number(activeSoilHealth.ph ?? 7.2);
  const soilOptimal = activeSoilPh >= 6.0 && activeSoilPh <= 7.8;
  const activeSoilTypeLabel = profile?.soilType
    ? typeof profile.soilType === "object"
      ? profile.soilType[lang] || profile.soilType.en
      : profile.soilType
    : lang === "te"
    ? "నల్ల రేగడి నేల"
    : lang === "hi"
    ? "काली रेगुर मिट्टी"
    : "Black Regur Soil";

  // Live Crop Growth metrics dynamically read from Land Passbook profile
  const cropGrowth = profile?.cropGrowth || OFFICIAL_LAND_RECORDS[0]?.cropGrowth || {
    daysElapsed: 68,
    totalDays: 160,
    healthScore: 92,
    currentStage: cropInfo.currentStage,
  };
  const growthDaysElapsed = Number(cropGrowth.daysElapsed || 68);
  const growthTotalDays = Number(cropGrowth.totalDays || 160);
  const growthPct = Math.min(100, Math.max(5, Math.round((growthDaysElapsed / growthTotalDays) * 100)));
  const cropHealthScore = Number(cropGrowth.healthScore || 92);

  useEffect(() => {
    let isMounted = true;
    async function loadWeather() {
      setLoadingWeather(true);
      try {
        const w = await fetchAgroWeather();
        if (isMounted) setWeather(w);
      } catch (err) {
        console.error("Failed to fetch weather", err);
      } finally {
        if (isMounted) setLoadingWeather(false);
      }
    }
    loadWeather();
    return () => {
      isMounted = false;
    };
  }, [profile.location]);

  // Real-Time Field Spraying Window Advisor computed from weather station metrics
  const sprayAdvisor = useMemo(() => {
    if (!weather) {
      return {
        safe: true,
        tone: "emerald" as const,
        title: lang === "te" ? "పిచికారీకి అనుకూల సమయం" : lang === "hi" ? "छिड़काव के लिए अनुकूल समय" : "Spray Window Checking...",
        detail: lang === "te" ? "ఉదయం లేదా సాయంత్రం వేళలో మందులు పిచికారీ చేయండి." : lang === "hi" ? "सुबह या शाम को छिड़काव करें।" : "Best window: 6:30–9:30 AM or 4:30–6:30 PM.",
      };
    }
    const highWind = weather.windSpeed > 15;
    const highRain = weather.rainChance >= 45;
    if (highRain || highWind) {
      return {
        safe: false,
        tone: "danger" as const,
        title:
          lang === "te"
            ? "ఈరోజు పిచికారీ వాయిదా వేయండి"
            : lang === "hi"
            ? "आज छिड़काव स्थगित करें"
            : "Hold Spraying Today",
        detail: highRain
          ? lang === "te"
            ? `వర్ష సూచన ${weather.rainChance}% ఉంది — మందు కడిగిపోయే ప్రమాదం.`
            : lang === "hi"
            ? `${weather.rainChance}% बारिश की संभावना — दवा धुलने का खतरा।`
            : `${weather.rainChance}% rain risk — foliar spray or urea top-dressing may wash off.`
          : lang === "te"
          ? `గాలి వేగం ${weather.windSpeed} km/h ఉంది — మందు పక్క పొలాలకు కొట్టుకుపోతుంది.`
          : lang === "hi"
          ? `हवा की गति ${weather.windSpeed} km/h अधिक है — दवा उड़ सकती है।`
          : `Wind ${weather.windSpeed} km/h is high — chemical drift risk. Wait for calm evening hours.`,
      };
    }
    return {
      safe: true,
      tone: "emerald" as const,
      title:
        lang === "te"
          ? "పిచికారీకి మంచి సమయం"
          : lang === "hi"
          ? "छिड़काव के लिए सुरक्षित समय"
          : "Good Window for Spraying",
      detail:
        lang === "te"
          ? `గాలి (${weather.windSpeed} km/h) & వర్ష సూచన (${weather.rainChance}%) తక్కువగా ఉన్నాయి.`
          : lang === "hi"
          ? `हवा (${weather.windSpeed} km/h) व बारिश (${weather.rainChance}%) कम हैं।`
          : `Calm wind (${weather.windSpeed} km/h) & low rain (${weather.rainChance}%) — effective spray absorption.`,
    };
  }, [weather, lang]);

  const handleRefreshGps = async () => {
    setRefreshingGps(true);
    try {
      const res = await getPreciseLocation();
      const updated = {
        ...profile,
        location: res.formatted,
        gpsCoords: res.coordsText,
        gpsAccuracy: res.accuracy,
      };
      setProfile(updated);
      safeLocalSet("bhm_profile", JSON.stringify(updated));
      notify?.(`${t("precise_location_detected")}: ${res.formatted}`);

      if (res.latitude && res.longitude) {
        fetchAgroWeather({ lat: res.latitude, lng: res.longitude }).then((w) => setWeather(w));
      }
    } catch {
      notify?.(t("location_detect_failed") || "Could not detect GPS location");
    } finally {
      setRefreshingGps(false);
    }
  };

  const handleAddCropHistory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSeason || !newCropName) return;
    const item = {
      id: "h" + Math.random().toString(36).slice(2, 8),
      season: newSeason,
      cropName: newCropName,
      yield: newYield || "N/A",
      soilHealth: newSoilHealth || "Good",
    };
    const updated = {
      ...profile,
      cropHistory: [item, ...(profile.cropHistory || [])],
    };
    setProfile(updated);
    safeLocalSet("bhm_profile", JSON.stringify(updated));
    setShowAddCropHistoryModal(false);
    setNewSeason("");
    setNewCropName("");
    setNewYield("");
    setNewSoilHealth("");
    notify?.(
      lang === "te"
        ? "పంట చరిత్ర రికార్డు సేవ్ చేయబడింది."
        : lang === "hi"
        ? "फसल इतिहास रिकॉर्ड सहेजा गया।"
        : "Crop history record saved."
    );
  };

  const handleDeleteCropHistory = (idToDelete: string) => {
    const updated = {
      ...profile,
      cropHistory: (profile.cropHistory || []).filter((h: any) => (h.id || h.season) !== idToDelete),
    };
    setProfile(updated);
    safeLocalSet("bhm_profile", JSON.stringify(updated));
    notify?.(lang === "te" ? "రికార్డు తొలగించబడింది" : lang === "hi" ? "रिकॉर्ड हटा दिया गया" : "Record removed");
  };

  const handleClearCropHistory = () => {
    const updated = { ...profile, cropHistory: [] };
    setProfile(updated);
    safeLocalSet("bhm_profile", JSON.stringify(updated));
    notify?.(lang === "te" ? "రికార్డులు తొలగించబడ్డాయి." : lang === "hi" ? "रिकॉर्ड हटा दिए गए।" : "Records cleared.");
  };

  const handleRestoreCropHistory = () => {
    const defaultHistory = OFFICIAL_LAND_RECORDS[0]?.cropHistory || [];
    const updated = { ...profile, cropHistory: defaultHistory };
    setProfile(updated);
    safeLocalSet("bhm_profile", JSON.stringify(updated));
    notify?.(lang === "te" ? "రికార్డులు లోడ్ అయ్యాయి" : lang === "hi" ? "रिकॉर्ड लोड हुए" : "Crop records restored.");
  };

  const recentBooking = equipmentBookings?.[0];
  const showCattle = profile?.cattleStatus !== "not_interested";

  const SERVICE_HUBS = [
    {
      id: "crop",
      label: t("title_crop_hub") || (lang === "te" ? "పంటల హబ్" : lang === "hi" ? "फसल हब" : "Crop & Input Planner"),
      icon: Sprout,
      color: "#143D2B",
      desc: lang === "te" ? "విత్తనాలు, NPK & ఖర్చు లెక్క" : lang === "hi" ? "बीज, खाद व लागत कैलकुलेटर" : "Stages, Seed & NPK Calculator",
    },
    {
      id: "pest",
      label: t("title_pest") || (lang === "te" ? "ఆకు & పురుగు స్కానర్" : lang === "hi" ? "कीट व पत्ती स्कैनर" : "AI Leaf & Pest Scan"),
      icon: Bug,
      color: "#B91C1C",
      desc: lang === "te" ? "ఫోటో తీసి వ్యాధి తెలుసుకోండి" : lang === "hi" ? "फोटो से रोग पहचानें" : "Photo disease diagnosis",
    },
    {
      id: "equipment",
      label: t("title_equipment") || (lang === "te" ? "యంత్రాలు & మోటార్లు" : lang === "hi" ? "मशीनरी व पंप किराया" : "Machinery & Bore Tools"),
      icon: Tractor,
      color: "#C86D14",
      desc: lang === "te" ? "ట్రాక్టర్లు, బోర్ మోటార్లు" : lang === "hi" ? "ट्रैक्टर, बोरवेल पंप" : "Tractors, Tillers & Pumps",
    },
    {
      id: "fertilizer",
      label: t("title_fertilizer") || (lang === "te" ? "ఎరువుల స్టోర్" : lang === "hi" ? "उर्वरक स्टोर व सलाह" : "Fertilizer Store"),
      icon: FlaskConical,
      color: "#15803D",
      desc: lang === "te" ? "డీలర్ల ధరలు & ఫామ్ డెలివరీ" : lang === "hi" ? "डीलर भाव व खेत डिलीवरी" : "Subsidized Urea, DAP & Delivery",
    },
    {
      id: "market",
      label: t("title_market") || (lang === "te" ? "మండి & నేరుగా అమ్మకం" : lang === "hi" ? "मंडी भाव व सीधी बिक्री" : "Mandi & Sell Crop"),
      icon: Store,
      color: "#143D2B",
      desc: lang === "te" ? "APMC స్లాట్ & కొనుగోలుదారులు" : lang === "hi" ? "APMC स्लॉट व खरीदार" : "APMC Gate Pass & Buyers",
    },
    {
      id: "soil",
      label: t("soil_testing_title") || (lang === "te" ? "భూసార పరీక్ష ల్యాబ్స్" : lang === "hi" ? "मृदा परीक्षण लैब" : "Soil Testing Labs"),
      icon: Calculator,
      color: "#92400E",
      desc: lang === "te" ? "NPK విశ్లేషణ & మొబైల్ వ్యాన్" : lang === "hi" ? "NPK जांच व मोबाइल वैन" : "Lab slots & NPK checker",
    },
    {
      id: "finance",
      label: t("title_finance") || (lang === "te" ? "వ్యవసాయ రుణాలు & KCC" : lang === "hi" ? "कृषि ऋण व KCC" : "Agri Finance & EMI"),
      icon: Landmark,
      color: "#1E40AF",
      desc: lang === "te" ? "4% వడ్డీ KCC & ట్రాక్టర్ రుణాలు" : lang === "hi" ? "4% KCC व ट्रैक्टर लोन" : "4% KCC & Loan EMI Calculator",
    },
    {
      id: "schemes",
      label: t("title_schemes") || (lang === "te" ? "ప్రభుత్వ పథకాలు" : lang === "hi" ? "सरकारी योजनाएं" : "Govt Schemes & DBT"),
      icon: Award,
      color: "#6D28D9",
      desc: lang === "te" ? "PM-కిసాన్, బీమా & డ్రిప్ సబ్సిడీ" : lang === "hi" ? "पीएम-किसान व सब्सिडी" : "PM-KISAN, PMFBY & Checklist",
    },
    ...(showCattle
      ? [
          {
            id: "cattle",
            label: t("cattle_hub_title") || (lang === "te" ? "పశు సంరక్షణ" : lang === "hi" ? "पशुपालन व डॉक्टर" : "Cattle & Vet Care"),
            icon: ShieldCheck,
            color: "#0F766E",
            desc: lang === "te" ? "1962 అంబులెన్స్, టీకా & మండి" : lang === "hi" ? "1962 एम्बुलेंस व टीकाकरण" : "1962 Vet, Vaccines & Market",
          },
        ]
      : []),
    {
      id: "experts",
      label: t("title_experts") || (lang === "te" ? "వ్యవసాయ శాస్త్రవేత్తలు" : lang === "hi" ? "कृषि वैज्ञानिक सलाह" : "Agri Scientists"),
      icon: Stethoscope,
      color: "#B91C1C",
      desc: lang === "te" ? "ఫోన్ & వీడియో సంప్రదింపు" : lang === "hi" ? "सीधी फोन/वीडियो सलाह" : "Verified agronomist calls",
    },
    {
      id: "assistant",
      label: lang === "te" ? "భూమిత్ర AI మిత్ర" : lang === "hi" ? "भूमित्र एआई सहायक" : "Bhumitra AI Companion",
      icon: Bot,
      color: "#143D2B",
      desc: lang === "te" ? "తెలుగు / హిందీ చాట్ & వాయిస్" : lang === "hi" ? "हिंदी / तेलुगु चैट व वॉयस" : "Crop Q&A & photo doctor",
    },
    {
      id: "community",
      label: t("community_title") || (lang === "te" ? "రైతు సంఘం" : lang === "hi" ? "किसान समुदाय" : "Farmer Community"),
      icon: Users,
      color: "#9D174D",
      desc: lang === "te" ? "తోటి రైతుల అనుభవాలు" : lang === "hi" ? "किसान चर्चा एवं सुझाव" : "Regional farmer forum",
    },
  ];

  return (
    <div className="p-3.5 sm:p-5 md:p-6 lg:p-8 max-w-7xl mx-auto space-y-5 w-full">
      {/* Desktop Header Bar */}
      <div className="hidden md:flex bg-white border border-[#E2DFD5] rounded-2xl px-5 py-3.5 items-center justify-between gap-4">
        <BhumitraLogo
          size={36}
          withText
          appName={t("appName") || "BhuMitra 2.0"}
          textColor={C.primary}
          subtextColor={C.inkSoft}
          tagline={lang === "te" ? "రైతు డిజిటల్ మిత్ర" : lang === "hi" ? "किसान डिजिटल मित्र" : "Farmer Field Operations"}
        />

        <div className="flex items-center gap-2.5">
          {onOpenLiveVoice && (
            <button
              type="button"
              onClick={onOpenLiveVoice}
              className="h-10 px-4 rounded-xl bg-[#C86D14] hover:bg-[#AD5C0D] text-white font-bold text-xs md:text-sm flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Mic className="w-4 h-4" />
              <span>{t("f_live_voice") || "Live Voice AI"}</span>
            </button>
          )}

          {onOpenMaps && (
            <button
              type="button"
              onClick={onOpenMaps}
              className="h-10 px-3.5 rounded-xl bg-[#F5F3EC] hover:bg-[#EBE7DB] border border-[#E2DFD5] text-[#18221B] font-bold text-xs md:text-sm flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#143D2B]" />
              <span>{t("f_maps") || "Mandis & Labs Map"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => go("notifications")}
            aria-label="Notifications"
            className="relative w-10 h-10 rounded-xl bg-[#F5F3EC] border border-[#E2DFD5] flex items-center justify-center text-[#143D2B] hover:border-[#143D2B] cursor-pointer"
          >
            <Bell className="w-4.5 h-4.5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B91C1C] text-white text-[10px] font-extrabold flex items-center justify-center font-mono">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* HERO COMMAND CARD: Farmer Identity + Active Crop + Today's Field Spray Window */}
      <div className="bg-white border border-[#E2DFD5] rounded-2xl overflow-hidden">
        <div className="p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E2DFD5]">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-14 h-14 rounded-2xl bg-[#143D2B] text-white font-extrabold text-xl flex items-center justify-center flex-shrink-0">
              {profile.name
                .split(" ")
                .map((w: string) => w[0])
                .slice(0, 2)
                .join("")}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#18221B] tracking-tight truncate">
                  {profile.name}
                </h1>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#15803D]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{lang === "te" ? "ఆధార్ ధృవీకృతం" : lang === "hi" ? "आधार सत्यापित" : "Verified Passbook"}</span>
                </span>
              </div>

              {/* Clean Typographic Metadata Line (Zero Pill Soup) */}
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#566358]">
                <span className="inline-flex items-center gap-1 text-[#18221B] font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-[#143D2B] flex-shrink-0" />
                  <span className="truncate max-w-[200px] sm:max-w-none">{profile.location}</span>
                </span>
                <span>·</span>
                <span className="font-mono font-bold text-[#143D2B] tabular-nums">{profile.farmSize || "3.5 acres"}</span>
                <span>·</span>
                <span className="font-mono text-xs text-[#566358]">{profile.passbookId || "PB-TS-89421"}</span>
                <button
                  type="button"
                  onClick={handleRefreshGps}
                  disabled={refreshingGps}
                  className="ml-1 inline-flex items-center gap-1 text-xs font-bold text-[#143D2B] hover:underline cursor-pointer"
                >
                  {refreshingGps ? <Loader2 className="w-3.5 h-3.5 bhm-spin" /> : <Navigation className="w-3.5 h-3.5" />}
                  <span>
                    {refreshingGps
                      ? t("detecting_location")
                      : lang === "te"
                      ? "GPS అప్‌డేట్"
                      : lang === "hi"
                      ? "GPS अपडेट"
                      : "Update GPS"}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Active Crop Switch & Quick Action */}
          <div className="flex items-center justify-between gap-3 sm:min-w-[290px] pt-3 lg:pt-0 lg:pl-5 border-t lg:border-t-0 lg:border-l border-[#E2DFD5]">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={getCropImage(cropInfo.key)}
                alt={L(cropInfo.name)}
                className="w-12 h-12 rounded-xl object-cover border border-[#E2DFD5] flex-shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#566358]">
                  {lang === "te" ? "ప్రధాన సాగు పంట" : lang === "hi" ? "मुख्य फसल" : "Active Crop"}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-[#18221B] flex items-center gap-1.5 mt-0.5 truncate">
                  <span>{L(cropInfo.name)}</span>
                </div>
                <div className="text-xs text-[#566358] font-mono tabular-nums mt-0.5">
                  {t("day_short") || "Day"} {growthDaysElapsed}/{growthTotalDays} · {L(cropInfo.season)}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-shrink-0">
              <SpeakButton
                text={`${L(cropInfo.name)}. ${t("day_short") || "Day"} ${growthDaysElapsed}. ${sprayAdvisor.title}: ${sprayAdvisor.detail}`}
                lang={lang}
                id="home-hero-speak"
                compact
              />
              <button
                type="button"
                onClick={() => go("crop")}
                className="h-10 px-3.5 rounded-xl bg-[#143D2B] hover:bg-[#0E2B1E] text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer flex-shrink-0"
              >
                <span>{lang === "te" ? "ప్లానర్" : lang === "hi" ? "गाइड" : "Open Hub"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Today's Spray Window & Urgent Action Bar */}
        <div
          className={`px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs ${
            sprayAdvisor.safe ? "bg-[#F0F7F2] text-[#143D2B]" : "bg-[#FEF2F2] text-[#991B1B]"
          }`}
        >
          <div className="flex items-center gap-2.5">
            {sprayAdvisor.safe ? (
              <SprayCan className="w-4 h-4 flex-shrink-0 text-[#15803D]" />
            ) : (
              <AlertTriangle className="w-4 h-4 flex-shrink-0 text-[#B91C1C]" />
            )}
            <div>
              <span className="font-extrabold">{sprayAdvisor.title}: </span>
              <span className="font-medium opacity-90">{sprayAdvisor.detail}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0 flex-wrap">
            <SpeakButton
              text={`${sprayAdvisor.title}. ${sprayAdvisor.detail}`}
              lang={lang}
              id="home-spray-speak"
              compact
            />
            <button
              type="button"
              onClick={() => go("pest")}
              className="font-extrabold underline cursor-pointer flex items-center gap-1"
            >
              <Bug className="w-3.5 h-3.5" />
              <span>{lang === "te" ? "ఆకు ఫోటో స్కాన్" : lang === "hi" ? "पत्ती फोटो जांच" : "Scan Leaf AI"}</span>
            </button>
            <span className="opacity-40">|</span>
            <button
              type="button"
              onClick={() => go("fertilizer")}
              className="font-extrabold underline cursor-pointer"
            >
              {lang === "te" ? "ఎరువుల లెక్క" : lang === "hi" ? "खाद सलाह" : "Fertilizer Advisor"}
            </button>
          </div>
        </div>
      </div>

      {/* PICTURE-FIRST QUICK GUIDE (For farmers who recognize pictures + short words) */}
      <div className="bg-white border border-[#E2DFD5] rounded-2xl p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-[#18221B]">
              {t("quick_picture_guide") ||
                (lang === "te"
                  ? "బొమ్మ చూసి ఎంచుకోండి లేదా వినండి"
                  : lang === "hi"
                  ? "तस्वीर देखकर खोलें या सुनें"
                  : "Tap a Picture to Open or Listen")}
            </h2>
            <p className="text-[11.5px] text-[#566358]">
              {lang === "te"
                ? "చదవడం అవసరం లేకుండా నేరుగా చిత్రాన్ని నొక్కి సేవను ఉపయోగించండి"
                : lang === "hi"
                ? "बिना ज्यादा पढ़े सीधे फोटो दबाकर अपनी सेवा या फसल खोलें"
                : "Easy photo buttons — tap any photo to open, or tap Listen"}
            </p>
          </div>
          {onOpenLiveVoice && (
            <button
              type="button"
              onClick={onOpenLiveVoice}
              className="min-h-[38px] px-3 rounded-xl bg-[#FDF0DF] border border-[#C86D14]/30 text-[#92400E] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer flex-shrink-0"
            >
              <Mic className="w-3.5 h-3.5 text-[#C86D14]" />
              <span>{lang === "te" ? "మాట్లాడండి" : lang === "hi" ? "बोलकर पूछें" : "Talk AI"}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
          {FARMER_VISUAL_SHORTCUTS.map((vs) => (
            <div
              key={vs.id}
              onClick={() => {
                if (vs.cropKey && setSelectedCrop) setSelectedCrop(vs.cropKey);
                go(vs.screen);
              }}
              className="group rounded-xl border border-[#E2DFD5] hover:border-[#143D2B] bg-[#FAF9F5] hover:bg-white overflow-hidden cursor-pointer flex flex-col transition-all"
            >
              <div className="relative h-20 w-full overflow-hidden bg-[#EBE7DB]">
                <img
                  src={vs.image}
                  alt={L(vs.label)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-2 flex flex-col justify-between flex-1">
                <div>
                  <div className="text-xs font-extrabold text-[#18221B] truncate">{L(vs.label)}</div>
                  <div className="text-[10.5px] text-[#566358] truncate">{L(vs.sub)}</div>
                </div>
                <div className="mt-1.5 flex justify-end">
                  <SpeakButton text={L(vs.voiceSummary)} lang={lang} id={`vs-speak-${vs.id}`} compact />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4-PILLAR FIELD COMMAND STRIP (Single-Elevation Cards, Tabular Numerals, Zero Card-in-Card Borders) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* PILLAR 1: SOIL HEALTH */}
        <div
          onClick={() => go("soil")}
          className="bg-white border border-[#E2DFD5] hover:border-[#8CA897] rounded-2xl p-4 sm:p-5 cursor-pointer flex flex-col justify-between transition-colors"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-4.5 h-4.5 text-[#C86D14]" />
                <h3 className="font-extrabold text-[#18221B] text-sm">
                  {lang === "te" ? "భూసార ఆరోగ్యం" : lang === "hi" ? "मृदा स्वास्थ्य" : "Soil Health"}
                </h3>
              </div>
              <span className={`text-xs font-extrabold ${soilOptimal ? "text-[#15803D]" : "text-[#B45309]"}`}>
                pH {activeSoilPh.toFixed(1)}
              </span>
            </div>

            <dl className="space-y-1.5 text-xs mb-3">
              <div className="flex justify-between gap-2">
                <dt className="text-[#566358]">{lang === "te" ? "నేల రకం" : lang === "hi" ? "मिट्टी" : "Soil Type"}</dt>
                <dd className="font-bold text-[#18221B] text-right truncate max-w-[140px]">{activeSoilTypeLabel}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#566358]">NPK</dt>
                <dd className="font-mono font-bold text-[#18221B] tabular-nums">
                  {activeSoilHealth.nitrogen ?? "180"} / {activeSoilHealth.phosphorus ?? "28"} / {activeSoilHealth.potassium ?? "240"}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#566358]">{lang === "te" ? "ఆర్గానిక్ కార్బన్" : lang === "hi" ? "ऑर्गेनिक कार्बन" : "Org. Carbon"}</dt>
                <dd className="font-mono font-bold text-[#18221B] tabular-nums">{activeSoilHealth.organicCarbon || "0.54%"}</dd>
              </div>
            </dl>
          </div>

          <div className="pt-3 border-t border-[#E2DFD5] flex items-center justify-between text-xs font-extrabold text-[#143D2B]">
            <span>{lang === "te" ? "ల్యాబ్ & మోతాదు తనిఖీ" : lang === "hi" ? "लैब जांच व सलाह" : "Labs & NPK Check"}</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        {/* PILLAR 2: CROP GROWTH */}
        <div
          onClick={() => go("crop")}
          className="bg-white border border-[#E2DFD5] hover:border-[#8CA897] rounded-2xl p-4 sm:p-5 cursor-pointer flex flex-col justify-between transition-colors"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sprout className="w-4.5 h-4.5 text-[#143D2B]" />
                <h3 className="font-extrabold text-[#18221B] text-sm">
                  {lang === "te" ? "పంట ఎదుగుదల" : lang === "hi" ? "फसल वृद्धि" : "Crop Progress"}
                </h3>
              </div>
              <span className="text-xs font-extrabold text-[#15803D] font-mono tabular-nums">
                {cropHealthScore}% {lang === "te" ? "ఆరోగ్యం" : lang === "hi" ? "स्वस्थ" : "Vigor"}
              </span>
            </div>

            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-bold text-[#18221B] truncate">{L(cropGrowth.currentStage || cropInfo.currentStage)}</span>
                <span className="font-mono font-bold text-[#143D2B] tabular-nums flex-shrink-0">
                  {t("day_short") || "Day"} {growthDaysElapsed}/{growthTotalDays}
                </span>
              </div>
              <div className="w-full bg-[#F0EEE6] h-2 rounded-full overflow-hidden">
                <div className="bg-[#143D2B] h-full rounded-full" style={{ width: `${growthPct}%` }} />
              </div>
            </div>

            <div className="text-xs text-[#566358] leading-snug line-clamp-2 mb-3">
              <strong className="text-[#18221B]">
                {lang === "te" ? "తదుపరి ఎరువు: " : lang === "hi" ? "अगली खाद: " : "Next Dose: "}
              </strong>
              {L(cropInfo.nextFertilizer)}
            </div>
          </div>

          <div className="pt-3 border-t border-[#E2DFD5] flex items-center justify-between text-xs font-extrabold text-[#143D2B]">
            <span>{lang === "te" ? "విత్తన & ఖర్చు లెక్క" : lang === "hi" ? "बीज व लागत प्लानर" : "Guide & Input Budget"}</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        {/* PILLAR 3: LIVE AGRO-WEATHER */}
        <div className="bg-white border border-[#E2DFD5] rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sun className="w-4.5 h-4.5 text-[#C86D14]" />
                <h3 className="font-extrabold text-[#18221B] text-sm">
                  {lang === "te" ? "పొలం వాతావరణం" : lang === "hi" ? "खेत का मौसम" : "Field Weather"}
                </h3>
              </div>
              <span className="text-[11px] font-semibold text-[#566358]">Open-Meteo</span>
            </div>

            {loadingWeather ? (
              <div className="flex items-center justify-center py-6 text-[#566358] gap-2 text-xs">
                <Loader2 className="w-4 h-4 bhm-spin text-[#143D2B]" />
                <span>
                  {lang === "te"
                    ? "వాతావరణం లోడ్ అవుతోంది..."
                    : lang === "hi"
                    ? "मौसम लोड हो रहा है..."
                    : "Loading weather..."}
                </span>
              </div>
            ) : weather ? (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{weather.icon}</span>
                    <div>
                      <div className="text-2xl font-black text-[#18221B] font-mono tabular-nums leading-none">
                        {weather.temperature}°C
                      </div>
                      <div className="text-xs text-[#566358] mt-1">{L(weather.conditionText)}</div>
                    </div>
                  </div>
                  <div className="text-right text-xs font-mono tabular-nums">
                    <div className="font-bold text-[#1E40AF] flex items-center gap-1 justify-end">
                      <CloudRain className="w-3.5 h-3.5" />
                      <span>{weather.rainChance}%</span>
                    </div>
                    <div className="text-[#566358] text-[11px]">
                      {lang === "te" ? "వర్ష సూచన" : lang === "hi" ? "बारिश आसार" : "Rain chance"}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-[#566358] pb-2 font-mono tabular-nums">
                  <span className="flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5 text-[#0369A1]" />
                    {weather.humidity}% {lang === "te" ? "తేమ" : lang === "hi" ? "नमी" : "RH"}
                  </span>
                  <span className="flex items-center gap-1">
                    <Wind className="w-3.5 h-3.5 text-[#566358]" />
                    {weather.windSpeed} {lang === "te" ? "కి.మీ/గం" : lang === "hi" ? "किमी/घं" : "km/h"}
                  </span>
                </div>
              </div>
            ) : null}
          </div>

          <div className="pt-3 border-t border-[#E2DFD5] text-xs font-medium text-[#143D2B] truncate">
            {weather
              ? L(weather.advisory)
              : lang === "te"
              ? "స్థానిక పొలం పరిస్థితులు తనిఖీ చేస్తోంది..."
              : lang === "hi"
              ? "स्थानीय खेत स्थिति देखी जा रही है..."
              : "Checking local field conditions..."}
          </div>
        </div>

        {/* PILLAR 4: IRRIGATION */}
        <div
          onClick={() => go("schemes")}
          className="bg-white border border-[#E2DFD5] hover:border-[#8CA897] rounded-2xl p-4 sm:p-5 cursor-pointer flex flex-col justify-between transition-colors"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Droplets className="w-4.5 h-4.5 text-[#0369A1]" />
                <h3 className="font-extrabold text-[#18221B] text-sm">
                  {lang === "te" ? "నీటి యాజమాన్యం" : lang === "hi" ? "सिंचाई सलाह" : "Irrigation Timing"}
                </h3>
              </div>
              <span className="text-xs font-extrabold text-[#0369A1] font-mono tabular-nums">
                ET0 {weather?.evapotranspiration || 4.2} mm
              </span>
            </div>

            <dl className="space-y-1.5 text-xs mb-3">
              <div className="flex justify-between gap-2">
                <dt className="text-[#566358]">{lang === "te" ? "నీటి అవసరం" : lang === "hi" ? "मांग" : "Water Need"}</dt>
                <dd className="font-bold text-[#18221B]">{L(cropInfo.waterNeed)}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#566358]">{lang === "te" ? "పద్ధతి" : lang === "hi" ? "विधि" : "Best Method"}</dt>
                <dd className="font-bold text-[#143D2B]">
                  {lang === "te" ? "బిందు సేద్యం" : lang === "hi" ? "ड्रिप / कुंड" : "Drip / Furrow"}
                </dd>
              </div>
            </dl>

            <div className="text-xs text-[#566358] leading-snug mb-3 flex items-start gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#0369A1] flex-shrink-0 mt-0.5" />
              <span>
                {lang === "te"
                  ? "ఉదయం 7 లోపు లేదా సాయంత్రం 4 తర్వాత నీరు పెట్టండి."
                  : lang === "hi"
                  ? "सुबह 7 से पहले या शाम 4 के बाद सिंचाई करें।"
                  : "Irrigate before 7 AM or after 4 PM to cut evaporation."}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E2DFD5] flex items-center justify-between text-xs font-extrabold text-[#0369A1]">
            <span>{lang === "te" ? "PMKSY 90% డ్రిప్ సబ్సిడీ" : lang === "hi" ? "PMKSY 90% ड्रिप सब्सिडी" : "PMKSY 90% Drip Subsidy"}</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* LIVE MANDI TERMINAL & HARVEST VALUE ESTIMATOR */}
      <MarketStockTerminal
        lang={lang}
        onBookSlot={() => go("marketSlot")}
        onSellPeer={() => go("marketSell")}
        onSelectCommodity={(com) => {
          setSelectedCrop?.(com.id);
        }}
      />

      {/* FARMER SERVICES DIRECTORY */}
      <div className="bg-white border border-[#E2DFD5] rounded-2xl p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-[#18221B]">
              {lang === "te" ? "వ్యవసాయ సేవలు & సాధనాలు" : lang === "hi" ? "किसान सेवाएं एवं टूल्स" : "Farm Operations & Services"}
            </h2>
            <p className="text-xs text-[#566358]">
              {lang === "te" ? "అన్ని పంట, మండి, యంత్ర & రుణ సేవలకు తక్షణ యాక్సెస్" : lang === "hi" ? "सभी फसल, मंडी, मशीनरी और ऋण सेवाएं" : "Direct access to rentals, soil labs, loans, schemes, and market"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {SERVICE_HUBS.map((item) => {
            const IconComp = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="group p-3.5 rounded-xl bg-[#FAF9F5] hover:bg-white border border-[#E2DFD5] hover:border-[#143D2B] transition-all text-left flex items-start gap-3 cursor-pointer min-h-[76px]"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${item.color}14`, color: item.color }}
                >
                  <IconComp className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-extrabold text-[#18221B] text-xs sm:text-sm truncate group-hover:text-[#143D2B]">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-[#566358] line-clamp-2 mt-0.5 leading-snug">
                    {item.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* PAST CROP HISTORY & YIELDS (PRESERVES SINGLE RED EMPTY-STATE BOX) */}
      <div className="bg-white border border-[#E2DFD5] rounded-2xl p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#143D2B]" />
            <h3 className="text-base sm:text-lg font-extrabold text-[#18221B]">
              {t("crop_history_title") ||
                (lang === "te"
                  ? "గత పంటల సాగు చరిత్ర & దిగుబడులు"
                  : lang === "hi"
                  ? "पिछली फसलों का इतिहास एवं उपज"
                  : "Past Crop History & Yields")}
            </h3>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {(profile.cropHistory || []).length > 0 ? (
              <button
                type="button"
                onClick={handleClearCropHistory}
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#F5F3EC] hover:bg-[#FEE2E2] text-[#566358] hover:text-[#B91C1C] text-xs font-bold border border-[#E2DFD5] transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{lang === "te" ? "తొలగించు" : lang === "hi" ? "हटाएं" : "Clear Records"}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRestoreCropHistory}
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#E6F2EA] text-[#143D2B] text-xs font-bold border border-[#2E6F4E]/30 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === "te" ? "రికార్డులు లోడ్ చేయండి" : lang === "hi" ? "रिकॉर्ड लोड करें" : "Load Records"}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowYieldChart((v) => !v)}
              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#F5F3EC] hover:bg-[#EBE7DB] text-[#18221B] text-xs font-bold border border-[#E2DFD5] flex items-center gap-1.5 cursor-pointer"
            >
              <TrendingUp className="w-3.5 h-3.5 text-[#143D2B]" />
              <span>
                {showYieldChart
                  ? lang === "te"
                    ? "చార్ట్ దాచు"
                    : lang === "hi"
                    ? "चार्ट छिपाएं"
                    : "Hide Chart"
                  : t("visualize_yield") || (lang === "te" ? "దిగుబడి చార్ట్" : lang === "hi" ? "उपज चार्ट" : "Yield Chart")}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowAddCropHistoryModal(true)}
              className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#143D2B] hover:bg-[#0E2B1E] text-white text-xs font-bold cursor-pointer"
            >
              + {t("add_crop_history") || (lang === "te" ? "రికార్డు జోడించు" : lang === "hi" ? "रिकॉर्ड जोड़ें" : "Add Record")}
            </button>
          </div>
        </div>

        {showYieldChart && (profile.cropHistory || []).length > 0 && (
          <div className="bg-[#FAF9F5] rounded-xl p-4 mb-4 border border-[#E2DFD5]">
            <div className="text-xs font-bold text-[#566358] mb-3">
              {t("yield_chart_title") ||
                (lang === "te"
                  ? "సీజన్ల వారీగా దిగుబడి (క్వింటాళ్ళు / ఎకరం)"
                  : lang === "hi"
                  ? "सत्रवार उपज (क्विंटल / एकड़)"
                  : "Seasonal Yield Progression (Quintals / Acre)")}
            </div>
            <div className="w-full h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={(profile.cropHistory || []).map((h: any) => ({
                    season: formatHistorySeason(h.season, lang),
                    yieldVal: parseFloat(String(h.yield || "").replace(/[^0-9.]/g, "")) || 0,
                  }))}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2DFD5" vertical={false} />
                  <XAxis dataKey="season" tick={{ fontSize: 11, fill: "#566358" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#566358" }} />
                  <Tooltip />
                  <Bar
                    dataKey="yieldVal"
                    fill="#143D2B"
                    radius={[6, 6, 0, 0]}
                    name={t("yield_chart_bar_label") || (lang === "te" ? "దిగుబడి (క్విం/ఎకరం)" : lang === "hi" ? "उपज (क्विं/एकड़)" : "Yield (Q/Acre)")}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {(() => {
          const rawHistory = profile.cropHistory || [];
          const hasRecords = rawHistory.length > 0;

          const hasValidInfo = (val: any): boolean => {
            if (val === null || val === undefined) return false;
            if (typeof val === "string") {
              const s = val.trim().toLowerCase();
              return s !== "" && s !== "n/a" && s !== "null" && s !== "none" && s !== "-" && s !== "no information available";
            }
            if (typeof val === "object") {
              const text = val[lang] || val.en || val.te || val.hi || "";
              return typeof text === "string" && text.trim() !== "";
            }
            return true;
          };

          const noInfoLabel =
            lang === "te"
              ? "సమాచారం అందుబాటులో లేదు / నమోదు కాలేదు"
              : lang === "hi"
              ? "जानकारी उपलब्ध नहीं है / दर्ज नहीं है"
              : "Information not available / not recorded";

          if (!hasRecords) {
            return (
              <div className="p-4 sm:p-5 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] flex items-center justify-center text-center min-h-[84px] w-full">
                <div className="flex items-center justify-center gap-2 text-[#B91C1C] font-bold text-xs sm:text-sm leading-snug">
                  <AlertCircle className="w-5 h-5 text-[#DC2626] flex-shrink-0" />
                  <span>{noInfoLabel}</span>
                </div>
              </div>
            );
          }

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {rawHistory.map((h: any, idx: number) => {
                const itemHasInfo = h && (hasValidInfo(h.cropName) || hasValidInfo(h.yield) || hasValidInfo(h.soilHealth));

                if (!itemHasInfo) {
                  return (
                    <div
                      key={`no-info-slot-${idx}`}
                      className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] flex items-center justify-center text-center min-h-[84px]"
                    >
                      <div className="flex items-center justify-center gap-2 text-[#B91C1C] font-bold text-xs sm:text-sm">
                        <AlertCircle className="w-4 h-4 text-[#DC2626] flex-shrink-0" />
                        <span>{noInfoLabel}</span>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={h.id || h.season || idx}
                    className="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E2DFD5] flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-extrabold text-[#18221B] text-sm">
                          {hasValidInfo(h.cropName) ? formatHistoryCropName(h.cropName, lang) : noInfoLabel}
                        </span>
                        {h.id && (
                          <button
                            type="button"
                            onClick={() => handleDeleteCropHistory(h.id)}
                            title={lang === "te" ? "రికార్డు తొలగించు" : lang === "hi" ? "रिकॉर्ड हटाएं" : "Remove record"}
                            aria-label={lang === "te" ? "రికార్డు తొలగించు" : lang === "hi" ? "रिकॉर्ड हटाएं" : "Remove record"}
                            className="p-1 text-[#566358] hover:text-[#B91C1C] rounded cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="text-xs text-[#566358]">
                        {hasValidInfo(h.season) ? formatHistorySeason(h.season, lang) : noInfoLabel}
                        {hasValidInfo(h.soilHealth) && ` · ${formatHistorySoilHealth(h.soilHealth, lang)}`}
                      </div>
                    </div>

                    <div className="mt-3 pt-2 border-t border-[#E2DFD5] flex items-center justify-between text-xs">
                      <span className="text-[#566358]">{t("yield_label") || (lang === "te" ? "దిగుబడి" : lang === "hi" ? "उपज" : "Yield")}</span>
                      <span className="font-extrabold font-mono tabular-nums text-[#143D2B]">
                        {hasValidInfo(h.yield) ? formatHistoryYield(h.yield, lang) : noInfoLabel}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}
      </div>

      {/* RECENT BOOKINGS & REGIONAL PEST ALERT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recentBooking && (
          <div className="bg-white border border-[#E2DFD5] rounded-2xl p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#FDF0DF] flex items-center justify-center text-[#C86D14] flex-shrink-0">
                <Tractor className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-[#566358] uppercase">{t("recent_rental") || "Recent Rental"}</div>
                <div className="font-extrabold text-[#18221B] text-sm truncate">{recentBooking.equipmentName}</div>
                <div className="text-xs text-[#566358]">
                  {dateLabel(recentBooking.date, t)} · {statusLabel(recentBooking.status, t)}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => go("myRentals")}
              className="text-xs font-extrabold text-[#143D2B] hover:underline whitespace-nowrap cursor-pointer"
            >
              {lang === "te" ? "చూడండి →" : lang === "hi" ? "देखें →" : "View →"}
            </button>
          </div>
        )}

        <div className={`bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-4 ${recentBooking ? "" : "md:col-span-2"}`}>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2 text-[#991B1B] font-extrabold text-xs">
              <AlertTriangle className="w-4 h-4 text-[#B91C1C]" />
              <span>{t("pest_alert") || "Regional Pest Vigilance Alert"}</span>
            </div>
            <button
              type="button"
              onClick={() => go("pest")}
              className="text-xs font-extrabold text-[#991B1B] hover:underline cursor-pointer"
            >
              {lang === "te" ? "ఆకు స్కాన్ →" : lang === "hi" ? "पत्ती जांचें →" : "Scan Affected Leaf →"}
            </button>
          </div>
          <p className="text-xs sm:text-sm text-[#7F1D1D] leading-relaxed">{L(cropInfo.pestAlert)}</p>
        </div>
      </div>

      {/* MODAL: ADD CROP HISTORY */}
      {showAddCropHistoryModal && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowAddCropHistoryModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl border border-[#E2DFD5]"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-extrabold text-lg text-[#18221B]">
                {t("crop_history_modal_title") || "Add Crop Season Record"}
              </h3>
              <button
                type="button"
                onClick={() => setShowAddCropHistoryModal(false)}
                className="w-9 h-9 rounded-xl bg-[#F5F3EC] flex items-center justify-center text-[#18221B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddCropHistory} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#566358] mb-1">
                  {t("season_year_label") || "Season & Year"}
                </label>
                <input
                  required
                  value={newSeason}
                  onChange={(e) => setNewSeason(e.target.value)}
                  placeholder={lang === "te" ? "ఉదా: ఖరీఫ్ 2025" : lang === "hi" ? "उदा: खरीफ 2025" : "e.g. Kharif 2025"}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2DFD5] text-sm focus:border-[#143D2B] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-[#566358]">{t("crop_name_label") || "Crop Name"}</label>
                  <button
                    type="button"
                    onClick={() => setShowAllCropsPicker(true)}
                    className="text-xs font-bold text-[#143D2B] hover:underline cursor-pointer"
                  >
                    {lang === "te" ? "40+ పంటల జాబితా" : lang === "hi" ? "40+ फसलें चुनें" : "All Crops (40+)"}
                  </button>
                </div>
                <div className="relative">
                  <input
                    required
                    value={newCropName}
                    onChange={(e) => setNewCropName(e.target.value)}
                    placeholder={lang === "te" ? "పంట పేరు" : lang === "hi" ? "फसल का नाम" : "Select or type crop"}
                    className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-[#E2DFD5] text-sm focus:border-[#143D2B] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAllCropsPicker(true)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#566358] cursor-pointer"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-2">
                  {ALL_CROPS_CATALOG.slice(0, 6).map((c: any) => {
                    const locName = c.names[lang as "te" | "hi"] || c.names.en;
                    return (
                      <button
                        key={c.key}
                        type="button"
                        onClick={() => {
                          setNewCropName(locName);
                          if (!newYield) setNewYield(c.typicalYield);
                        }}
                        className={`text-xs px-2.5 py-1 rounded-lg border cursor-pointer ${
                          newCropName === locName
                            ? "bg-[#143D2B] text-white border-[#143D2B]"
                            : "bg-[#F5F3EC] text-[#18221B] border-[#E2DFD5]"
                        }`}
                      >
                        {c.icon} {locName}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#566358] mb-1">
                  {t("yield_q_acre") || "Yield (Quintals/Acre)"}
                </label>
                <input
                  value={newYield}
                  onChange={(e) => setNewYield(e.target.value)}
                  placeholder={lang === "te" ? "ఉదా: 12 క్విం/ఎకరం" : lang === "hi" ? "उदा: 12 क्विं/एकड़" : "e.g. 12 Q/acre"}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2DFD5] text-sm focus:border-[#143D2B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#566358] mb-1">
                  {t("soil_health_label") || "Soil Health Status"}
                </label>
                <input
                  value={newSoilHealth}
                  onChange={(e) => setNewSoilHealth(e.target.value)}
                  placeholder={lang === "te" ? "ఉదా: మంచిది, pH 7.0" : lang === "hi" ? "उदा: अच्छा, pH 7.0" : "e.g. Good, pH 7.0"}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2DFD5] text-sm focus:border-[#143D2B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-xl bg-[#143D2B] hover:bg-[#0E2B1E] text-white font-extrabold text-sm cursor-pointer"
              >
                {t("save_record") || "Save Crop Record"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: 40+ CROPS LIST PICKER */}
      {showAllCropsPicker && (
        <CropListSelectorModal
          lang={lang}
          selectedCrop={newCropName}
          onSelectCrop={(c: any) => {
            const locName = c.names[lang as "te" | "hi"] || c.names.en;
            setNewCropName(locName);
            if (!newYield && c.typicalYield) setNewYield(c.typicalYield);
            setShowAllCropsPicker(false);
          }}
          onClose={() => setShowAllCropsPicker(false)}
        />
      )}
    </div>
  );
}
