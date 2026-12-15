/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import {
  TrendingUp,
  TrendingDown,
  Search,
  MapPin,
  Calendar,
  ArrowUpRight,
  Calculator,
  Scale,
  IndianRupee,
  Handshake,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { getCropImage } from "../data/visualAssets";
import { SpeakButton } from "./SpeakButton";

const DAY_LABELS: Record<string, { en: string; te: string; hi: string }> = {
  Mon: { en: "Mon", te: "సోమ", hi: "सोम" },
  Tue: { en: "Tue", te: "మంగళ", hi: "मंगल" },
  Wed: { en: "Wed", te: "బుధ", hi: "बुध" },
  Thu: { en: "Thu", te: "గురు", hi: "गुरु" },
  Fri: { en: "Fri", te: "शुक्र" === "शुक्र" ? "శుక్ర" : "Fri", hi: "शुक्र" },
  Sat: { en: "Sat", te: "శని", hi: "शनि" },
  Today: { en: "Today", te: "ఈరోజు", hi: "आज" },
};

export interface MandiCommodity {
  id: string;
  ticker: string;
  name: { en: string; te: string; hi: string };
  category: { en: string; te: string; hi: string };
  catKey: "all" | "fiber" | "grains" | "pulses" | "spices" | "oilseeds" | "veg";
  currentPrice: number;
  prevPrice: number;
  msp: number;
  unit: { en: string; te: string; hi: string };
  mandiName: { en: string; te: string; hi: string };
  volume: number;
  high52w: number;
  low52w: number;
  history7d: { day: string; price: number }[];
}

export const MANDI_COMMODITIES: MandiCommodity[] = [
  {
    id: "cotton",
    ticker: "COT-TS",
    name: { en: "Cotton (Long Staple)", te: "పత్తి (లాంగ్ స్టేపుల్)", hi: "कपास (लॉन्ग स्टेपल)" },
    category: { en: "Fiber", te: "నార పంట", hi: "रेशा फसल" },
    catKey: "fiber",
    currentPrice: 7450,
    prevPrice: 7210,
    msp: 7121,
    unit: { en: "Quintal", te: "క్వింటాల్", hi: "क्विंटल" },
    mandiName: { en: "Warangal Enumamula APMC", te: "వరంగల్ ఎనుమాముల మండి", hi: "वारंगल एनुमामुला मंडी" },
    volume: 14200,
    high52w: 7920,
    low52w: 6580,
    history7d: [
      { day: "Mon", price: 7020 },
      { day: "Tue", price: 7100 },
      { day: "Wed", price: 7150 },
      { day: "Thu", price: 7120 },
      { day: "Fri", price: 7210 },
      { day: "Sat", price: 7340 },
      { day: "Today", price: 7450 },
    ],
  },
  {
    id: "paddy",
    ticker: "PAD-GR",
    name: { en: "Paddy (Grade-A / Sona)", te: "వరి (గ్రేడ్-A / సోనా)", hi: "धान (ग्रेड-ए / सोना)" },
    category: { en: "Grains", te: "ధాన్యం", hi: "अनाज" },
    catKey: "grains",
    currentPrice: 2420,
    prevPrice: 2350,
    msp: 2320,
    unit: { en: "Quintal", te: "క్వింటాల్", hi: "क्विंटल" },
    mandiName: { en: "Nizamabad APMC Yard", te: "నిజామాబాద్ మండి యార్డ్", hi: "निजामाबाद मंडी यार्ड" },
    volume: 28500,
    high52w: 2650,
    low52w: 2150,
    history7d: [
      { day: "Mon", price: 2290 },
      { day: "Tue", price: 2310 },
      { day: "Wed", price: 2340 },
      { day: "Thu", price: 2330 },
      { day: "Fri", price: 2350 },
      { day: "Sat", price: 2390 },
      { day: "Today", price: 2420 },
    ],
  },
  {
    id: "chilli",
    ticker: "CHL-TJ",
    name: { en: "Red Chilli (Teja)", te: "ఎండు మిర్చి (తేజ)", hi: "लाल मिर्च (तेजा)" },
    category: { en: "Spices", te: "సుగంధ ద్రవ్యాలు", hi: "मसाले" },
    catKey: "spices",
    currentPrice: 17850,
    prevPrice: 18100,
    msp: 14500,
    unit: { en: "Quintal", te: "క్వింటాల్", hi: "क्विंटल" },
    mandiName: { en: "Khammam Chilli Yard", te: "ఖమ్మం మిర్చి యార్డ్", hi: "खम्मम मिर्च यार्ड" },
    volume: 6400,
    high52w: 21200,
    low52w: 14800,
    history7d: [
      { day: "Mon", price: 18400 },
      { day: "Tue", price: 18300 },
      { day: "Wed", price: 18250 },
      { day: "Thu", price: 18150 },
      { day: "Fri", price: 18100 },
      { day: "Sat", price: 17950 },
      { day: "Today", price: 17850 },
    ],
  },
  {
    id: "chickpea",
    ticker: "CHK-BG",
    name: { en: "Chickpea (Bengal Gram)", te: "శనగలు (బెంగాల్ గ్రామ్)", hi: "चना (देसी / काबुली)" },
    category: { en: "Pulses", te: "పప్పుధాన్యాలు", hi: "दालें" },
    catKey: "pulses",
    currentPrice: 6180,
    prevPrice: 6040,
    msp: 5650,
    unit: { en: "Quintal", te: "క్వింటాల్", hi: "क्विंटल" },
    mandiName: { en: "Adilabad Grain Mandi", te: "ఆదిలాబాద్ ధాన్యం మండి", hi: "आदिलाबाद अनाज मंडी" },
    volume: 9800,
    high52w: 6450,
    low52w: 5400,
    history7d: [
      { day: "Mon", price: 5900 },
      { day: "Tue", price: 5950 },
      { day: "Wed", price: 6010 },
      { day: "Thu", price: 6030 },
      { day: "Fri", price: 6040 },
      { day: "Sat", price: 6120 },
      { day: "Today", price: 6180 },
    ],
  },
  {
    id: "maize",
    ticker: "MZE-YL",
    name: { en: "Maize (Yellow Corn)", te: "మొక్కజొన్న (పసుపు)", hi: "मक्का (पीली मक्का)" },
    category: { en: "Grains", te: "ధాన్యం", hi: "अनाज" },
    catKey: "grains",
    currentPrice: 2210,
    prevPrice: 2180,
    msp: 2225,
    unit: { en: "Quintal", te: "క్వింటాల్", hi: "क्विंटल" },
    mandiName: { en: "Karimnagar Market", te: "కరీంనగర్ మార్కెట్", hi: "करीमनगर मंडी" },
    volume: 16400,
    high52w: 2450,
    low52w: 1980,
    history7d: [
      { day: "Mon", price: 2120 },
      { day: "Tue", price: 2140 },
      { day: "Wed", price: 2150 },
      { day: "Thu", price: 2170 },
      { day: "Fri", price: 2180 },
      { day: "Sat", price: 2195 },
      { day: "Today", price: 2210 },
    ],
  },
  {
    id: "groundnut",
    ticker: "GRN-PD",
    name: { en: "Groundnut (Pods)", te: "వేరుశనగ (కాయలు)", hi: "मूंगफली (छिलका सहित)" },
    category: { en: "Oilseeds", te: "నూనెగింజలు", hi: "तिलहन" },
    catKey: "oilseeds",
    currentPrice: 6640,
    prevPrice: 6490,
    msp: 6783,
    unit: { en: "Quintal", te: "క్వింటాల్", hi: "क्विंटल" },
    mandiName: { en: "Wanaparthy APMC", te: "వనపర్తి మార్కెట్ యార్డ్", hi: "वनपर्ति मंडी यार्ड" },
    volume: 8200,
    high52w: 7100,
    low52w: 5900,
    history7d: [
      { day: "Mon", price: 6380 },
      { day: "Tue", price: 6420 },
      { day: "Wed", price: 6440 },
      { day: "Thu", price: 6470 },
      { day: "Fri", price: 6490 },
      { day: "Sat", price: 6580 },
      { day: "Today", price: 6640 },
    ],
  },
  {
    id: "soybean",
    ticker: "SOY-YL",
    name: { en: "Soybean (Yellow)", te: "సోయాబీన్ (పసుపు)", hi: "सोयाबीन (पीला)" },
    category: { en: "Oilseeds", te: "నూనెగింజలు", hi: "तिलहन" },
    catKey: "oilseeds",
    currentPrice: 4820,
    prevPrice: 4890,
    msp: 4892,
    unit: { en: "Quintal", te: "క్వింటాల్", hi: "क्विंटल" },
    mandiName: { en: "Adilabad Market Yard", te: "ఆదిలాబాద్ మార్కెట్ యార్డ్", hi: "आदिलाबाद मंडी यार्ड" },
    volume: 11500,
    high52w: 5250,
    low42w: 4400,
    history7d: [
      { day: "Mon", price: 4950 },
      { day: "Tue", price: 4920 },
      { day: "Wed", price: 4910 },
      { day: "Thu", price: 4900 },
      { day: "Fri", price: 4890 },
      { day: "Sat", price: 4850 },
      { day: "Today", price: 4820 },
    ],
  } as any,
  {
    id: "turmeric",
    ticker: "TUR-ND",
    name: { en: "Turmeric (Nizamabad Bulb)", te: "పసుపు (నిజామాబాద్)", hi: "हल्दी (निजामाबाद)" },
    category: { en: "Spices", te: "సుగంధ ద్రవ్యాలు", hi: "मसाले" },
    catKey: "spices",
    currentPrice: 14650,
    prevPrice: 14200,
    msp: 12000,
    unit: { en: "Quintal", te: "క్వింటాల్", hi: "क्विंटल" },
    mandiName: { en: "Nizamabad Turmeric Yard", te: "నిజామాబాద్ పసుపు యార్డ్", hi: "निजामाबाद हल्दी मंडी" },
    volume: 4200,
    high52w: 16800,
    low52w: 11200,
    history7d: [
      { day: "Mon", price: 13800 },
      { day: "Tue", price: 13950 },
      { day: "Wed", price: 14050 },
      { day: "Thu", price: 14120 },
      { day: "Fri", price: 14200 },
      { day: "Sat", price: 14450 },
      { day: "Today", price: 14650 },
    ],
  },
  {
    id: "red_gram",
    ticker: "TUR-RD",
    name: { en: "Red Gram (Toor / Arhar)", te: "కందులు (ఎర్ర కందులు)", hi: "अरहर / तुअर दाल" },
    category: { en: "Pulses", te: "పప్పుధాన్యాలు", hi: "दालें" },
    catKey: "pulses",
    currentPrice: 10450,
    prevPrice: 10200,
    msp: 7550,
    unit: { en: "Quintal", te: "క్వింటాల్", hi: "क्विंटल" },
    mandiName: { en: "Tandur Dal Mandi", te: "తాండూరు పప్పు మండి", hi: "तंदूर दाल मंडी" },
    volume: 5300,
    high52w: 11200,
    low52w: 9100,
    history7d: [
      { day: "Mon", price: 9950 },
      { day: "Tue", price: 10050 },
      { day: "Wed", price: 10120 },
      { day: "Thu", price: 10180 },
      { day: "Fri", price: 10200 },
      { day: "Sat", price: 10340 },
      { day: "Today", price: 10450 },
    ],
  },
  {
    id: "tomato",
    ticker: "TOM-MD",
    name: { en: "Tomato (Desi Hybrid)", te: "టమాటా (దేశీ హైబ్రిడ్)", hi: "टमाटर (देसी हाइब्रिड)" },
    category: { en: "Vegetables", te: "కూరగాయలు", hi: "सब्जियां" },
    catKey: "veg",
    currentPrice: 2850,
    prevPrice: 2600,
    msp: 1800,
    unit: { en: "Quintal", te: "క్వింటాల్", hi: "क्विंटल" },
    mandiName: { en: "Madanapalle / Bowenpally", te: "మదనపల్లె / బోయిన్‌పల్లి", hi: "मदनपल्ली / बोइनपल्ली मंडी" },
    volume: 19400,
    high52w: 4800,
    low52w: 1200,
    history7d: [
      { day: "Mon", price: 2300 },
      { day: "Tue", price: 2420 },
      { day: "Wed", price: 2490 },
      { day: "Thu", price: 2550 },
      { day: "Fri", price: 2600 },
      { day: "Sat", price: 2740 },
      { day: "Today", price: 2850 },
    ],
  },
];

interface MarketStockTerminalProps {
  lang: string;
  onBookSlot?: () => void;
  onSellPeer?: () => void;
  onSelectCommodity?: (commodity: MandiCommodity) => void;
  compact?: boolean;
}

export function MarketStockTerminal({
  lang,
  onBookSlot,
  onSellPeer,
  onSelectCommodity,
  compact = false,
}: MarketStockTerminalProps) {
  const [selectedId, setSelectedId] = useState<string>("cotton");
  const [catFilter, setCatFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [harvestQty, setHarvestQty] = useState<number>(15);
  const [qtyUnit, setQtyUnit] = useState<"quintal" | "bags">("quintal"); // 1 bag = 50kg = 0.5 Q

  const L = (v: any) =>
    v && typeof v === "object" && !Array.isArray(v) ? v[lang] || v.en : v;

  const filteredCommodities = useMemo(() => {
    return MANDI_COMMODITIES.filter((c) => {
      if (catFilter !== "all" && c.catKey !== catFilter) return false;
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const nm = L(c.name).toLowerCase();
        const tk = c.ticker.toLowerCase();
        const mn = L(c.mandiName).toLowerCase();
        return nm.includes(q) || tk.includes(q) || mn.includes(q);
      }
      return true;
    });
  }, [catFilter, searchTerm, lang]);

  const activeItem = useMemo(() => {
    return (
      MANDI_COMMODITIES.find((c) => c.id === selectedId) ||
      filteredCommodities[0] ||
      MANDI_COMMODITIES[0]
    );
  }, [selectedId, filteredCommodities]);

  const diff = activeItem.currentPrice - activeItem.prevPrice;
  const pct = ((diff / activeItem.prevPrice) * 100).toFixed(2);
  const isUp = diff >= 0;

  // Dynamic regional APMC comparison scaled from the selected commodity's price
  const kmUnit = lang === "te" ? "కి.మీ" : lang === "hi" ? "किमी" : "km";
  const regionalRates = useMemo(() => {
    const base = activeItem.currentPrice;
    return [
      {
        name: lang === "te" ? "వరంగల్ ఎనుమాముల APMC" : lang === "hi" ? "वरंगल एनुमामुला APMC" : "Warangal Enumamula APMC",
        price: Math.round(base * 1.008),
        diffPct: "+0.8%",
        isUp: true,
        distance: `14 ${kmUnit}`,
      },
      {
        name: lang === "te" ? "హనుమకొండ మార్కెట్ యార్డ్" : lang === "hi" ? "हनमकोंडा मंडी यार्ड" : "Hanamkonda Market Yard",
        price: Math.round(base * 0.992),
        diffPct: "-0.8%",
        isUp: false,
        distance: `18 ${kmUnit}`,
      },
      {
        name: lang === "te" ? "కరీంనగర్ అగ్రి APMC" : lang === "hi" ? "करीमनगर कृषि मंडी" : "Karimnagar Agri APMC",
        price: Math.round(base * 1.016),
        diffPct: "+1.6%",
        isUp: true,
        distance: `36 ${kmUnit}`,
      },
      {
        name: lang === "te" ? "ఖమ్మం వ్యవసాయ మండి" : lang === "hi" ? "खम्मम कृषि मंडी" : "Khammam Market Yard",
        price: Math.round(base * 1.024),
        diffPct: "+2.4%",
        isUp: true,
        distance: `58 ${kmUnit}`,
      },
    ].sort((a, b) => b.price - a.price);
  }, [activeItem.currentPrice, lang, kmUnit]);

  // Harvest Revenue Estimator computations
  const effectiveQuintals = qtyUnit === "quintal" ? harvestQty : harvestQty * 0.5;
  const grossRevenue = Math.round(effectiveQuintals * activeItem.currentPrice);
  const mspValue = Math.round(effectiveQuintals * activeItem.msp);
  const mspDiffTotal = grossRevenue - mspValue;
  const mspDiffPerQ = activeItem.currentPrice - activeItem.msp;
  const bestRegionalYard = regionalRates[0];

  const CATEGORY_TABS = [
    { key: "all", label: { en: "All Crops", te: "అన్ని పంటలు", hi: "सभी फसलें" } },
    { key: "fiber", label: { en: "Cotton", te: "పత్తి", hi: "कपास" } },
    { key: "grains", label: { en: "Grains", te: "ధాన్యం", hi: "अनाज" } },
    { key: "pulses", label: { en: "Pulses", te: "పప్పులు", hi: "दालें" } },
    { key: "spices", label: { en: "Spices", te: "సుగంధ ద్రవ్యాలు", hi: "मसाले" } },
    { key: "oilseeds", label: { en: "Oilseeds", te: "నూనెగింజలు", hi: "तिलहन" } },
    { key: "veg", label: { en: "Vegetables", te: "కూరగాయలు", hi: "सब्जियां" } },
  ];

  const handleSelect = (item: MandiCommodity) => {
    setSelectedId(item.id);
    if (onSelectCommodity) onSelectCommodity(item);
  };

  const labels = {
    terminalTitle: {
      en: "Live Mandi Rates & Harvest Calculator",
      te: "లైవ్ మండి ధరలు & ఆదాయ లెక్క",
      hi: "लाइव मंडी भाव एवं आय कैलकुलेटर",
    },
    terminalSub: {
      en: "Compare APMC yards, check Govt MSP gap, and calculate exact load value",
      te: "మార్కెట్ యార్డుల ధరలు పోల్చండి, MSP తేడా మరియు పంట విలువను లెక్కించండి",
      hi: "मंडी यार्ड के भाव तुलना करें, MSP अंतर और उपज मूल्य जानें",
    },
    searchPlaceholder: {
      en: "Search crop or mandi yard...",
      te: "పంట లేదా మండి పేరు వెతకండి...",
      hi: "फसल या मंडी खोजें...",
    },
    bookMandiSlot: { en: "Book Mandi Slot", te: "మండి స్లాట్ బుక్", hi: "मंडी स्लॉट बुक करें" },
    sellDirect: { en: "Direct Buyers", te: "నేరుగా అమ్మకం", hi: "सीधी बिक्री" },
    mspLabel: { en: "Govt MSP", te: "ప్రభుత్వ MSP", hi: "सरकारी MSP" },
    volumeLabel: { en: "Arrivals", te: "మార్కెట్ రాక", hi: "मंडी आवक" },
    chartTitle: { en: "7-Day Mandi Trend", te: "7 రోజుల ధరల ట్రెండ్", hi: "7 दिन का भाव रुझान" },
    regionalComparison: {
      en: "Regional APMC Rates for This Crop",
      te: "ఈ పంటకు సమీప మండి ధరలు",
      hi: "इस फसल के नजदीकी मंडी भाव",
    },
  };

  const localizedHistory = useMemo(() => {
    const k = lang === "te" || lang === "hi" ? lang : "en";
    return activeItem.history7d.map((pt) => ({
      ...pt,
      dayLabel: DAY_LABELS[pt.day]?.[k] || pt.day,
    }));
  }, [activeItem, lang]);

  const marketVoiceSummary = useMemo(() => {
    if (lang === "te") {
      return `${L(activeItem.name)} నేటి మండి ధర క్వింటాల్‌కు ₹${activeItem.currentPrice.toLocaleString("en-IN")}. ప్రభుత్వ MSP ₹${activeItem.msp.toLocaleString("en-IN")}. అత్యధిక ధర ${bestRegionalYard.name} వద్ద ₹${bestRegionalYard.price.toLocaleString("en-IN")}.`;
    }
    if (lang === "hi") {
      return `${L(activeItem.name)} का आज का मंडी भाव ₹${activeItem.currentPrice.toLocaleString("en-IN")} प्रति क्विंटल है। सरकारी एमएसपी ₹${activeItem.msp.toLocaleString("en-IN")} है। सबसे अच्छा भाव ${bestRegionalYard.name} में ₹${bestRegionalYard.price.toLocaleString("en-IN")} है।`;
    }
    return `Today's rate for ${L(activeItem.name)} is ₹${activeItem.currentPrice.toLocaleString("en-IN")} per Quintal. Govt MSP is ₹${activeItem.msp.toLocaleString("en-IN")}. Best local yard is ${bestRegionalYard.name} at ₹${bestRegionalYard.price.toLocaleString("en-IN")}.`;
  }, [activeItem, bestRegionalYard, lang]);

  const qShort = lang === "te" ? "క్విం" : lang === "hi" ? "क्विं" : "Q";

  return (
    <div className="bg-white border border-[#E2DFD5] rounded-2xl overflow-hidden shadow-xs">
      {/* Crisp Header */}
      <div className="px-4 sm:px-6 py-4 border-b border-[#E2DFD5] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#143D2B] flex items-center gap-2 tracking-tight">
            <TrendingUp className="w-5 h-5 text-[#143D2B]" />
            <span>{L(labels.terminalTitle)}</span>
          </h2>
          <p className="text-xs text-[#566358] mt-0.5">{L(labels.terminalSub)}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:w-60 sm:flex-none">
            <Search className="w-4 h-4 text-[#566358] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={L(labels.searchPlaceholder)}
              className="w-full h-10 bg-[#F5F3EC] border border-[#E2DFD5] rounded-xl pl-9 pr-3 text-sm text-[#18221B] placeholder-[#566358] focus:outline-none focus:border-[#143D2B]"
            />
          </div>

          {onSellPeer && (
            <button
              type="button"
              onClick={onSellPeer}
              className="h-10 px-4 bg-[#143D2B] hover:bg-[#0E2B1E] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
            >
              <Handshake className="w-4 h-4" />
              <span>{L(labels.sellDirect)}</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Row */}
      <div className="px-4 sm:px-6 py-2.5 bg-[#F5F3EC] border-b border-[#E2DFD5] flex items-center gap-1.5 overflow-x-auto">
        {CATEGORY_TABS.map((tab) => {
          const active = catFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setCatFilter(tab.key)}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? "bg-[#143D2B] text-white"
                  : "bg-white text-[#566358] border border-[#E2DFD5] hover:text-[#18221B]"
              }`}
            >
              {L(tab.label)}
            </button>
          );
        })}
      </div>

      {/* Commodity Selector Grid (Zero Candy Pills) */}
      <div className="p-4 sm:p-5 border-b border-[#E2DFD5] bg-[#FAF9F5]">
        {filteredCommodities.length === 0 ? (
          <div className="text-center py-6 text-sm text-[#566358]">
            {lang === "te"
              ? "శోధించిన పంట దొరకలేదు."
              : lang === "hi"
              ? "खोजी गई फसल नहीं मिली।"
              : "No matching crop found."}
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setCatFilter("all");
              }}
              className="ml-2 text-[#143D2B] font-bold underline cursor-pointer"
            >
              {lang === "te" ? "రీసెట్" : lang === "hi" ? "रीसेट करें" : "Reset filters"}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {filteredCommodities.map((item) => {
              const d = item.currentPrice - item.prevPrice;
              const p = ((d / item.prevPrice) * 100).toFixed(1);
              const up = d >= 0;
              const isSelected = activeItem.id === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className={`text-left p-3 rounded-xl border transition-all cursor-pointer min-h-[78px] flex flex-col justify-between ${
                    isSelected
                      ? "bg-[#143D2B] border-[#143D2B] text-white shadow-sm"
                      : "bg-white border-[#E2DFD5] text-[#18221B] hover:border-[#8CA897]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[11px] font-mono">
                    <span className={isSelected ? "text-amber-300 font-bold" : "text-[#566358] font-semibold"}>
                      {item.ticker}
                    </span>
                    <span
                      className={`font-bold tabular-nums ${
                        isSelected
                          ? up
                            ? "text-emerald-300"
                            : "text-rose-300"
                          : up
                          ? "text-emerald-700"
                          : "text-rose-700"
                      }`}
                    >
                      {up ? "+" : ""}
                      {p}%
                    </span>
                  </div>
                  <div className="text-xs font-bold leading-snug line-clamp-1 my-0.5">
                    {L(item.name)}
                  </div>
                  <div className="text-base font-extrabold tabular-nums font-mono">
                    ₹{item.currentPrice.toLocaleString("en-IN")}
                    <span className={`text-[10px] font-sans font-normal ${isSelected ? "text-stone-300" : "text-[#566358]"}`}>
                      /{qShort}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Selected Commodity Detail + Farmer Harvest Value Calculator */}
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 Columns: Price Stats + 7-Day Trend Chart */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={getCropImage(activeItem.id)}
                  alt={L(activeItem.name)}
                  className="w-12 h-12 rounded-xl object-cover border border-[#E2DFD5] flex-shrink-0"
                />
                <div>
                  <div className="text-xs font-semibold text-[#566358] mb-0.5">
                    {activeItem.ticker} · {L(activeItem.category)} · {L(activeItem.mandiName)}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#18221B]">
                    {L(activeItem.name)}
                  </h3>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-1.5">
                <div className="text-2xl sm:text-3xl font-black text-[#143D2B] tabular-nums font-mono leading-none">
                  ₹{activeItem.currentPrice.toLocaleString("en-IN")}
                  <span className="text-xs font-sans font-semibold text-[#566358]">
                    /{L(activeItem.unit)}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <div
                    className={`text-xs font-bold tabular-nums flex items-center gap-1 ${
                      isUp ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {isUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                    <span>
                      {isUp ? "+" : ""}
                      {diff} ({isUp ? "+" : ""}
                      {pct}% {lang === "te" ? "నిన్నటి కంటే" : lang === "hi" ? "कल से" : "vs prev close"})
                    </span>
                  </div>
                  <SpeakButton text={marketVoiceSummary} lang={lang} id={`market-speak-${activeItem.id}`} compact />
                </div>
              </div>
            </div>

            {/* Single Clean Horizontal Metric Bar (Tabular Numerals) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#E2DFD5] rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-[#E2DFD5] bg-[#FAF9F5]">
              <div className="p-3">
                <div className="text-[11px] font-semibold text-[#566358]">{L(labels.mspLabel)}</div>
                <div className="text-sm font-extrabold text-[#18221B] tabular-nums font-mono mt-0.5">
                  ₹{activeItem.msp.toLocaleString("en-IN")}
                </div>
                <div className={`text-[11px] font-bold mt-0.5 ${mspDiffPerQ >= 0 ? "text-emerald-700" : "text-rose-700"}`}>
                  {mspDiffPerQ >= 0
                    ? `+₹${mspDiffPerQ} ${lang === "te" ? "MSP కంటే ఎక్కువ" : lang === "hi" ? "MSP से अधिक" : "above MSP"}`
                    : `-₹${Math.abs(mspDiffPerQ)} ${lang === "te" ? "MSP కంటే తక్కువ" : lang === "hi" ? "MSP से कम" : "below MSP"}`}
                </div>
              </div>
              <div className="p-3">
                <div className="text-[11px] font-semibold text-[#566358]">
                  {lang === "te" ? "52 వారాల గరిష్ట / కనిష్ట" : lang === "hi" ? "52 हफ्ते उच्च / निम्न" : "52W High / Low"}
                </div>
                <div className="text-sm font-extrabold text-[#18221B] tabular-nums font-mono mt-0.5">
                  ₹{activeItem.high52w.toLocaleString("en-IN")}
                </div>
                <div className="text-[11px] text-[#566358] tabular-nums font-mono mt-0.5">
                  {lang === "te" ? "కనిష్ట:" : lang === "hi" ? "न्यूनतम:" : "Low:"} ₹{(activeItem.low52w || (activeItem as any).low42w || 4400).toLocaleString("en-IN")}
                </div>
              </div>
              <div className="p-3">
                <div className="text-[11px] font-semibold text-[#566358]">{L(labels.volumeLabel)}</div>
                <div className="text-sm font-extrabold text-[#18221B] tabular-nums font-mono mt-0.5">
                  {activeItem.volume.toLocaleString("en-IN")} {qShort}
                </div>
                <div className="text-[11px] text-[#566358] mt-0.5">
                  {lang === "te" ? "యాక్టివ్ యార్డ్ ట్రేడ్" : lang === "hi" ? "सक्रिय मंडी व्यापार" : "Active yard trade"}
                </div>
              </div>
              <div className="p-3">
                <div className="text-[11px] font-semibold text-[#566358]">
                  {lang === "te" ? "ఉత్తమ సమీప మండి" : lang === "hi" ? "सर्वश्रेष्ठ नजदीकी मंडी" : "Best Local Yard"}
                </div>
                <div className="text-sm font-extrabold text-[#143D2B] tabular-nums font-mono mt-0.5">
                  ₹{bestRegionalYard.price.toLocaleString("en-IN")}
                </div>
                <div className="text-[11px] text-[#566358] truncate mt-0.5">
                  {bestRegionalYard.name}
                </div>
              </div>
            </div>

            {/* 7-Day Trend Area Chart */}
            <div className="border border-[#E2DFD5] rounded-xl p-4 bg-white">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#566358]">
                  {L(labels.chartTitle)} ({L(activeItem.unit)})
                </span>
                <span className="text-xs font-semibold text-[#143D2B]">
                  {localizedHistory[0].dayLabel}: ₹{localizedHistory[0].price.toLocaleString("en-IN")} → ₹
                  {activeItem.currentPrice.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="h-[190px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={localizedHistory} margin={{ top: 6, right: 8, left: -12, bottom: 0 }}>
                    <defs>
                      <linearGradient id={`mandiArea-${activeItem.id}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={isUp ? "#15803D" : "#B91C1C"} stopOpacity={0.22} />
                        <stop offset="95%" stopColor={isUp ? "#15803D" : "#B91C1C"} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2DFD5" vertical={false} />
                    <XAxis dataKey="dayLabel" stroke="#566358" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis
                      domain={["auto", "auto"]}
                      stroke="#566358"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(val) => `₹${val}`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#FFFFFF",
                        borderColor: "#E2DFD5",
                        borderRadius: "10px",
                        fontSize: "12px",
                        color: "#18221B",
                      }}
                      formatter={(value: any) => [`₹${Number(value).toLocaleString("en-IN")}`, L(activeItem.name)]}
                    />
                    <Area
                      type="monotone"
                      dataKey="price"
                      stroke={isUp ? "#15803D" : "#B91C1C"}
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill={`url(#mandiArea-${activeItem.id})`}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Farmer Harvest Revenue Calculator + Regional Yard Comparison */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Practical Tool: Harvest Load Value Calculator */}
            <div className="border border-[#143D2B]/25 rounded-xl p-4 bg-[#FAF9F5]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-[#143D2B]" />
                  <h4 className="text-sm font-extrabold text-[#143D2B]">
                    {lang === "te"
                      ? "మీ పంట ఆదాయ అంచనా"
                      : lang === "hi"
                      ? "फसल बिक्री आय अनुमान"
                      : "Your Harvest Value Estimator"}
                  </h4>
                </div>
                <div className="flex border border-[#E2DFD5] rounded-lg overflow-hidden bg-white text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setQtyUnit("quintal")}
                    className={`px-2.5 py-1 cursor-pointer ${
                      qtyUnit === "quintal" ? "bg-[#143D2B] text-white" : "text-[#566358]"
                    }`}
                  >
                    {lang === "te" ? "క్విం" : lang === "hi" ? "क्विंटल" : "Quintal"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setQtyUnit("bags")}
                    className={`px-2.5 py-1 cursor-pointer ${
                      qtyUnit === "bags" ? "bg-[#143D2B] text-white" : "text-[#566358]"
                    }`}
                  >
                    {lang === "te" ? "50kg బస్తాలు" : lang === "hi" ? "50kg बोरी" : "50kg Bags"}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <label className="text-xs font-bold text-[#566358] flex items-center gap-1 whitespace-nowrap">
                  <Scale className="w-3.5 h-3.5" />
                  {qtyUnit === "quintal"
                    ? lang === "te"
                      ? "మొత్తం క్వింటాళ్లు:"
                      : lang === "hi"
                      ? "कुल उपज (क्विंटल):"
                      : "Produce Qty (Q):"
                    : lang === "te"
                    ? "బస్తాల సంఖ్య:"
                    : lang === "hi"
                    ? "बोरियों की संख्या:"
                    : "Total Bags (50kg):"}
                </label>
                <div className="flex items-center gap-1.5 flex-1">
                  <button
                    type="button"
                    onClick={() => setHarvestQty((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 rounded-lg border border-[#E2DFD5] bg-white font-extrabold text-base text-[#18221B] cursor-pointer"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={5000}
                    value={harvestQty}
                    onChange={(e) => setHarvestQty(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full h-10 text-center bg-white border border-[#E2DFD5] rounded-lg font-mono font-extrabold text-sm text-[#18221B]"
                  />
                  <button
                    type="button"
                    onClick={() => setHarvestQty((q) => q + 5)}
                    className="w-10 h-10 rounded-lg border border-[#E2DFD5] bg-white font-extrabold text-sm text-[#18221B] cursor-pointer"
                  >
                    +5
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E2DFD5] flex items-baseline justify-between">
                <div>
                  <div className="text-[11px] font-semibold text-[#566358]">
                    {lang === "te"
                      ? `మొత్తం మండి విలువ (${effectiveQuintals} ${qShort})`
                      : lang === "hi"
                      ? `अनुमानित कुल मूल्य (${effectiveQuintals} ${qShort})`
                      : `Estimated Mandi Gross (${effectiveQuintals} ${qShort})`}
                  </div>
                  <div className="text-2xl font-black text-[#143D2B] font-mono tabular-nums mt-0.5 flex items-center gap-0.5">
                    <IndianRupee className="w-5 h-5" />
                    {grossRevenue.toLocaleString("en-IN")}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-[#566358]">
                    {lang === "te" ? "MSP తేడా" : lang === "hi" ? "MSP से अंतर" : "vs MSP"}
                  </div>
                  <div
                    className={`text-xs font-extrabold font-mono tabular-nums ${
                      mspDiffTotal >= 0 ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {mspDiffTotal >= 0 ? "+" : "-"}₹{Math.abs(mspDiffTotal).toLocaleString("en-IN")}
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Regional APMC Comparison (Fixed Commodity Scaling) */}
            {!compact && (
              <div className="border border-[#E2DFD5] rounded-xl overflow-hidden bg-white">
                <div className="px-4 py-3 border-b border-[#E2DFD5] flex items-center justify-between">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#566358] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#143D2B]" />
                    <span>{L(labels.regionalComparison)}</span>
                  </h4>
                  <span className="text-[11px] font-bold text-[#143D2B]">{activeItem.ticker}</span>
                </div>

                <div className="divide-y divide-[#E2DFD5]">
                  {regionalRates.map((rm, idx) => (
                    <div key={rm.name} className="px-4 py-2.5 flex items-center justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <div className="font-bold text-[#18221B] truncate">
                          {idx === 0 ? "★ " : ""}
                          {rm.name}
                        </div>
                        <div className="text-[11px] text-[#566358]">{rm.distance}</div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="font-mono font-extrabold text-[#143D2B] tabular-nums">
                          ₹{rm.price.toLocaleString("en-IN")}
                        </div>
                        <div className={`font-mono text-[11px] font-bold ${rm.isUp ? "text-emerald-700" : "text-rose-700"}`}>
                          {rm.diffPct}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Primary CTAs */}
            <div className="grid grid-cols-2 gap-2.5 mt-auto">
              {onBookSlot && (
                <button
                  type="button"
                  onClick={onBookSlot}
                  className="min-h-[44px] px-3 bg-[#C86D14] hover:bg-[#AD5C0D] text-white text-xs sm:text-sm font-extrabold rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{L(labels.bookMandiSlot)}</span>
                </button>
              )}
              {onSellPeer && (
                <button
                  type="button"
                  onClick={onSellPeer}
                  className="min-h-[44px] px-3 bg-white hover:bg-[#F5F3EC] text-[#143D2B] border border-[#143D2B] text-xs sm:text-sm font-extrabold rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>{L(labels.sellDirect)}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
