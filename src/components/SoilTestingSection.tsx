import React, { useState, useEffect } from "react";
import {
  FlaskConical,
  MapPin,
  PhoneCall,
  Clock,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  X,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { SOIL_AGENCIES } from "../data";
import { useT } from "../translations";
import { FEATURE_IMAGES } from "../data/visualAssets";
import { SpeakButton } from "./SpeakButton";
import { getCropExtendedData } from "../cropsData";

interface SoilTestingSectionProps {
  onBack: () => void;
  lang: string;
  farmerProfile?: any;
}

const SOIL_TEXTS: Record<string, { en: string; te: string; hi: string }> = {
  back_to_home: { en: "Back", te: "వెనుకకు", hi: "वापस" },
  title_soil: { en: "Soil Testing Agencies & Labs", te: "భూసార పరీక్షా కేంద్రాలు & ల్యాబ్స్", hi: "मृदा परीक्षण एजेंसियां और लैब" },
  soil_subtitle: {
    en: "Check passbook NPK balance, book verified soil lab slots, or call mobile vans",
    te: "మీ మట్టి NPK నివేదికను తనిఖీ చేసి ధృవీకరించబడిన ల్యాబ్ స్లాట్ బుక్ చేయండి",
    hi: "अपने खेत के NPK संतुलन की जांच करें और सत्यापित लैब स्लॉट बुक करें",
  },
  govt_certified: { en: "Govt Certified NPK & pH Labs", te: "ప్రభుత్వ గుర్తింపు ల్యాబ్‌లు", hi: "सरकारी प्रमाणित लैब" },
  soil_checker_title: { en: "Soil Nutrient Balance & Prescription Checker", te: "భూసార పోషకాల తనిఖీ & ఎరువుల సిఫార్సు", hi: "मृदा पोषक तत्व जांच एवं खाद सलाह" },
  soil_checker_desc: {
    en: "Pre-filled from your Soil Health Card when available — adjust values to calculate corrective NPK & organic inputs.",
    te: "మీ సాయిల్ హెల్త్ కార్డ్ ఆధారంగా pH & N-P-K విలువలను సరిచూసి ఖచ్చితమైన ఎరువుల సలహా పొందండి.",
    hi: "आपके मृदा स्वास्थ्य कार्ड के अनुसार pH व N-P-K दर्ज कर सटीक उर्वरक सलाह पाएं।",
  },
  label_ph: { en: "Soil pH Level", te: "నేల pH స్థాయి", hi: "मिट्टी pH" },
  label_n: { en: "Nitrogen (N)", te: "నత్రజని (N)", hi: "नाइट्रोजन (N)" },
  label_p: { en: "Phosphorus (P)", te: "భాస్వరం (P)", hi: "फास्फोरस (P)" },
  label_k: { en: "Potassium (K)", te: "పొటాషియం (K)", hi: "पोटेशियम (K)" },
  opt_low: { en: "Low", te: "తక్కువ", hi: "कम" },
  opt_medium: { en: "Medium", te: "మధ్యస్థం", hi: "मध्यम" },
  opt_high: { en: "High", te: "ఎక్కువ", hi: "अधिक" },
  btn_analyze: { en: "Analyze Soil & Get Prescription", te: "నేల విశ్లేషించి సలహా పొందండి", hi: "मिट्टी जांचें व सलाह पाएं" },
  health_score_prefix: { en: "Soil Health Score:", te: "భూసార ఆరోగ్య స్కోర్:", hi: "मृदा स्वास्थ्य स्कोर:" },
  analyzed_for_prefix: { en: "For", te: "పంట:", hi: "फसल:" },
  fert_advice_label: { en: "Fertilizer Dose:", te: "ఎరువుల సలహా:", hi: "खाद सलाह:" },
  organic_amendment_label: { en: "Organic Input:", te: "సేంద్రీయ సవరణ:", hi: "जैविक सुधार:" },
  ph_rec_label: { en: "pH Status:", te: "pH సిఫార్సు:", hi: "pH सलाह:" },
  labs_heading: { en: "Verified Testing Labs & Mobile Vans", te: "ధృవీకరించబడిన పరీక్షా ల్యాబ్‌లు & వ్యాన్లు", hi: "सत्यापित परीक्षण प्रयोगशालाएं व वैन" },
  labs_subheading: { en: "Direct phone booking available", te: "నేరుగా ఫోన్ లేదా స్లాట్ బుకింగ్", hi: "सीधे फोन या स्लॉट बुकिंग उपलब्ध" },
  fee_label: { en: "Fee:", te: "రుసుము:", hi: "शुल्क:" },
  away_label: { en: "km away", te: "కి.మీ దూరం", hi: "किमी दूर" },
  services_offered: { en: "Services:", te: "సేవలు:", hi: "सेवाएं:" },
  slot_booked: { en: "Lab Test Slot Booked", te: "ల్యాబ్ స్లాట్ బుక్ చేయబడింది", hi: "लैब स्लॉट बुक हो गया" },
  book_btn: { en: "Book Sample Test", te: "నమూనా పరీక్ష బుక్ చేయండి", hi: "नमूना परीक्षण बुक करें" },
  call_lab: { en: "Call Lab", te: "కాల్ చేయండి", hi: "कॉल करें" },
  farmer_name: { en: "Farmer Name", te: "రైతు పేరు", hi: "किसान का नाम" },
  phone_number: { en: "Phone Number", te: "ఫోన్ నంబర్", hi: "फ़ोन नंबर" },
  collection_date: { en: "Collection Date", te: "నమూనా తేదీ", hi: "संग्रह तिथि" },
  sample_depth: { en: "Sample Depth", te: "నమూనా లోతు", hi: "नमूना गहराई" },
  depth_topsoil: { en: "0 - 15 cm (Topsoil)", te: "0 - 15 సెం.మీ (పై పొర)", hi: "0 - 15 सेमी (ऊपरी परत)" },
  depth_subsoil: { en: "15 - 30 cm (Subsoil)", te: "15 - 30 సెం.మీ (లోపలి పొర)", hi: "15 - 30 सेमी (निचली परत)" },
  primary_crop: { en: "Primary Crop", te: "ప్రధాన పంట", hi: "मुख्य फसल" },
  instructions_note: {
    en: "Collect 500g soil from 4 corners and center of field, mix well in shade, and pack in a clean cloth bag.",
    te: "పొలం 4 మూలలు & మధ్య నుండి 500గ్రా మట్టిని సేకరించి శుభ్రమైన గుడ్డ సంచిలో తెండి.",
    hi: "खेत के 4 कोनों व बीच से 500 ग्राम मिट्टी मिलाकर साफ कपड़े की थैली में लाएं।",
  },
  cancel_btn: { en: "Cancel", te: "రద్దు", hi: "रद्द करें" },
  confirm_slot_btn: { en: "Confirm Lab Slot", te: "స్లాట్ నిర్ధారించండి", hi: "स्लॉट पुष्टि करें" },
};

function inferLevel(raw: any, lowThresh: number, highThresh: number): "Low" | "Medium" | "High" {
  const s = String(raw || "").toLowerCase();
  if (s.includes("low")) return "Low";
  if (s.includes("high")) return "High";
  if (s.includes("medium") || s.includes("adequate")) return "Medium";
  const num = parseFloat(s.replace(/[^0-9.]/g, ""));
  if (!isNaN(num)) {
    if (num < lowThresh) return "Low";
    if (num > highThresh) return "High";
    return "Medium";
  }
  return "Medium";
}

export const SoilTestingSection: React.FC<SoilTestingSectionProps> = ({ onBack, lang, farmerProfile }) => {
  const t = useT(lang);
  const activeLang = lang === "te" || lang === "hi" ? lang : "en";
  const TL = (key: string): string => SOIL_TEXTS[key]?.[activeLang] || SOIL_TEXTS[key]?.en || t(key) || key;

  const [selectedLab, setSelectedLab] = useState<any>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookedLabs, setBookedLabs] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("bhm_booked_soil_labs");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [successMsg, setSuccessMsg] = useState("");

  // Pre-seed soil parameters dynamically from farmerProfile?.soilHealth
  const [soilpH, setSoilpH] = useState<string>(() => String(farmerProfile?.soilHealth?.ph || "6.8"));
  const [soilN, setSoilN] = useState<string>(() => inferLevel(farmerProfile?.soilHealth?.nitrogen, 200, 350));
  const [soilP, setSoilP] = useState<string>(() => inferLevel(farmerProfile?.soilHealth?.phosphorus, 22, 45));
  const [soilK, setSoilK] = useState<string>(() => inferLevel(farmerProfile?.soilHealth?.potassium, 150, 280));
  const [checkerResult, setCheckerResult] = useState<any>(null);

  useEffect(() => {
    if (farmerProfile?.soilHealth) {
      if (farmerProfile.soilHealth.ph) setSoilpH(String(farmerProfile.soilHealth.ph));
      setSoilN(inferLevel(farmerProfile.soilHealth.nitrogen, 200, 350));
      setSoilP(inferLevel(farmerProfile.soilHealth.phosphorus, 22, 45));
      setSoilK(inferLevel(farmerProfile.soilHealth.potassium, 150, 280));
    }
  }, [farmerProfile?.soilHealth]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedLab && !bookedLabs.includes(selectedLab.id)) {
      const updated = [...bookedLabs, selectedLab.id];
      setBookedLabs(updated);
      try {
        localStorage.setItem("bhm_booked_soil_labs", JSON.stringify(updated));
      } catch {}
    }
    setShowBookingModal(false);
    setSuccessMsg(
      lang === "te"
        ? "మట్టి నమూనా పరీక్ష స్లాట్ విజయవంతంగా బుక్ చేయబడింది!"
        : lang === "hi"
        ? "मृदा नमूना परीक्षण स्लॉट सफलतापूर्वक बुक हो गया!"
        : "Soil sample test slot booked successfully!"
    );
    setTimeout(() => setSuccessMsg(""), 6000);
  };

  const runSoilAnalysis = (e: React.FormEvent) => {
    e.preventDefault();
    const pHVal = parseFloat(soilpH);
    const validPh = isNaN(pHVal) ? 6.8 : Math.min(14, Math.max(0, pHVal));

    let score = 40;
    if (validPh >= 6.2 && validPh <= 7.6) score += 25;
    else if (validPh >= 5.5 && validPh <= 8.2) score += 15;
    else score += 5;

    const nutrientPoints = (level: string) => (level === "Medium" ? 12 : level === "High" ? 11 : 5);
    score += nutrientPoints(soilN) + nutrientPoints(soilP) + nutrientPoints(soilK);
    const computedScore = Math.min(99, Math.max(35, score));

    const fertPartsEn: string[] = [];
    const fertPartsTe: string[] = [];
    const fertPartsHi: string[] = [];

    if (soilN === "Low") {
      fertPartsEn.push("Apply 30 kg Neem-Coated Urea / acre in 2 splits");
      fertPartsTe.push("2 దఫాలుగా ఎకరాకు 30 కేజీల వేపపూత యూరియా వేయండి");
      fertPartsHi.push("2 खुराक में प्रति एकड़ 30 किग्रा नीम-लेपित यूरिया डालें");
    }
    if (soilP === "Low") {
      fertPartsEn.push("Apply 50 kg DAP / acre during basal preparation");
      fertPartsTe.push("భూమి తయారీలో ఎకరాకు 50 కేజీల డీఏపీ వేయండి");
      fertPartsHi.push("बुवाई के समय प्रति एकड़ 50 किग्रा डीएपी डालें");
    }
    if (soilK === "Low") {
      fertPartsEn.push("Apply 25 kg MOP (Potash) / acre for stem & grain fill");
      fertPartsTe.push("ఎకరాకు 25 కేజీల పొటాష్ (MOP) వేయండి");
      fertPartsHi.push("मजबूती हेतु प्रति एकड़ 25 किग्रा पोटाश (MOP) डालें");
    }

    const fertAdvice = {
      en: {
        fert: fertPartsEn.length > 0 ? fertPartsEn.join("; ") + "." : "NPK balance is healthy — follow regular split schedule.",
        organic: "Add 2 tons/acre compost or farmyard manure to maintain organic carbon.",
        amendment:
          validPh < 6.0
            ? "Acidic soil: Apply 200 kg Agricultural Lime per acre."
            : validPh > 8.0
            ? "Alkaline soil: Apply Gypsum 250 kg/acre with good drainage."
            : `pH ${validPh.toFixed(1)} is optimal for Cotton, Paddy & Pulses.`,
      },
      te: {
        fert: fertPartsTe.length > 0 ? fertPartsTe.join("; ") + "." : "NPK స్థాయిలు సమతుల్యంగా ఉన్నాయి; సాధారణ షెడ్యూల్ కొనసాగించండి.",
        organic: "ఎకరాకు 2 టన్నుల పశువుల ఎరువు లేదా వర్మీ కంపోస్ట్ వేయండి.",
        amendment:
          validPh < 6.0
            ? "ఆమ్ల నేల: ఎకరాకు 200 కేజీల వ్యవసాయ సున్నం వేయండి."
            : validPh > 8.0
            ? "క్షార నేల: ఎకరాకు 250 కేజీల జిప్సం వేసి నీటితో శుద్ధి చేయండి."
            : `pH ${validPh.toFixed(1)} పత్తి, వరి & పప్పుధాన్యాలకు అనుకూలంగా ఉంది.`,
      },
      hi: {
        fert: fertPartsHi.length > 0 ? fertPartsHi.join("; ") + "." : "NPK संतुलित हैं; नियमित खाद शेड्यूल जारी रखें।",
        organic: "प्रति एकड़ 2 टन गोबर की खाद या वर्मीकम्पोस्ट डालें।",
        amendment:
          validPh < 6.0
            ? "अम्लीय मिट्टी: प्रति एकड़ 200 किग्रा कृषि चूना डालें।"
            : validPh > 8.0
            ? "क्षारीय मिट्टी: प्रति एकड़ 250 किग्रा जिप्सम डालें।"
            : `pH ${validPh.toFixed(1)} कपास, धान व दलहन के लिए अनुकूल है।`,
      },
    };

    const advice = fertAdvice[activeLang] || fertAdvice.en;
    setCheckerResult({
      healthScore: computedScore,
      fert: advice.fert,
      organic: advice.organic,
      amendment: advice.amendment,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 md:py-6 pb-24">
      {/* Clean Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E2DFD5]">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="w-10 h-10 rounded-xl bg-white border border-[#E2DFD5] flex items-center justify-center text-[#18221B] hover:border-[#143D2B] cursor-pointer flex-shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#18221B] flex items-center gap-2">
              <FlaskConical className="w-6 h-6 text-[#143D2B]" />
              <span>{TL("title_soil")}</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#566358] mt-0.5">{TL("soil_subtitle")}</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
          <ShieldCheck className="w-4 h-4" />
          <span>{TL("govt_certified")}</span>
        </div>
      </div>

      {successMsg && (
        <div className="mb-5 bg-[#DCFCE7] border border-[#86EFAC] text-[#14532D] px-4 py-3.5 rounded-xl flex items-center gap-2.5 text-sm font-bold">
          <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Soil Nutrient Report & Prescription Checker */}
      <div className="bg-white border border-[#143D2B]/25 rounded-2xl p-5 sm:p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-5 items-start md:items-center mb-5 pb-4 border-b border-[#E2DFD5]">
          <img
            src={FEATURE_IMAGES.soil}
            alt={TL("title_soil")}
            className="w-full md:w-36 h-24 rounded-xl object-cover border border-[#E2DFD5] flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-extrabold text-[#143D2B] mb-1">{TL("soil_checker_title")}</h2>
            <p className="text-xs sm:text-sm text-[#566358]">{TL("soil_checker_desc")}</p>
          </div>
        </div>
        <div className="max-w-4xl">

          <form onSubmit={runSoilAnalysis}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-5">
              {/* pH Box */}
              <div className="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E2DFD5] flex flex-col justify-between">
                <label className="text-xs font-bold text-[#566358] mb-2">{TL("label_ph")}</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={soilpH}
                    onChange={(e) => setSoilpH(e.target.value.replace(/[^0-9.]/g, "").replace(/(\..*)\./g, "$1"))}
                    className="w-24 h-10 px-2 bg-white border border-[#E2DFD5] rounded-lg font-mono font-extrabold text-base text-center text-[#18221B] tabular-nums focus:border-[#143D2B] focus:outline-none"
                  />
                  <span className="text-xs font-semibold text-[#566358]">0 – 14</span>
                </div>
              </div>

              {/* N, P, K Pickers */}
              {[
                { label: TL("label_n"), val: soilN, setter: setSoilN },
                { label: TL("label_p"), val: soilP, setter: setSoilP },
                { label: TL("label_k"), val: soilK, setter: setSoilK },
              ].map((nutrient) => (
                <div key={nutrient.label} className="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E2DFD5]">
                  <label className="block text-xs font-bold text-[#566358] mb-2">{nutrient.label}</label>
                  <div className="grid grid-cols-3 gap-1">
                    {["Low", "Medium", "High"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => nutrient.setter(opt)}
                        className={`min-h-[38px] px-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                          nutrient.val === opt
                            ? "bg-[#143D2B] text-white"
                            : "bg-white border border-[#E2DFD5] text-[#566358] hover:text-[#18221B]"
                        }`}
                      >
                        {opt === "Low" ? TL("opt_low") : opt === "Medium" ? TL("opt_medium") : TL("opt_high")}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="min-h-[44px] bg-[#C86D14] hover:bg-[#AD5C0D] text-white font-extrabold px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 cursor-pointer"
            >
              <span>{TL("btn_analyze")}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {checkerResult && (
            <div className="mt-5 bg-[#F0F7F2] border border-[#86EFAC] rounded-xl p-4 sm:p-5 text-sm space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#BBF7D0]">
                <span className="font-extrabold text-[#143D2B] font-mono tabular-nums">
                  {TL("health_score_prefix")} {checkerResult.healthScore}%
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#15803D]">
                    {TL("analyzed_for_prefix")}{" "}
                    {farmerProfile?.crops?.[0]
                      ? (getCropExtendedData(farmerProfile.crops[0]).name[activeLang] || farmerProfile.crops[0])
                      : activeLang === "te"
                      ? "పత్తి & వరి"
                      : activeLang === "hi"
                      ? "कपास व धान"
                      : "Cotton & Paddy"}
                  </span>
                  <SpeakButton
                    text={`${TL("health_score_prefix")} ${checkerResult.healthScore}%. ${TL("fert_advice_label")} ${checkerResult.fert} ${TL("organic_amendment_label")} ${checkerResult.organic} ${TL("ph_rec_label")} ${checkerResult.amendment}`}
                    lang={lang}
                    id="soil-result-speak"
                    compact
                  />
                </div>
              </div>
              <div className="text-xs sm:text-sm text-[#18221B] space-y-1.5 leading-relaxed">
                <div>
                  <strong className="text-[#143D2B]">{TL("fert_advice_label")}</strong> {checkerResult.fert}
                </div>
                <div>
                  <strong className="text-[#143D2B]">{TL("organic_amendment_label")}</strong> {checkerResult.organic}
                </div>
                <div>
                  <strong className="text-[#143D2B]">{TL("ph_rec_label")}</strong> {checkerResult.amendment}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Soil Testing Labs Grid */}
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-extrabold text-[#18221B]">{TL("labs_heading")}</h2>
        <span className="text-xs text-[#566358]">{TL("labs_subheading")}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SOIL_AGENCIES.map((lab) => {
          const isBooked = bookedLabs.includes(lab.id);
          const feeVal = typeof lab.fee === "object" ? lab.fee[activeLang] || lab.fee.en : lab.fee;
          return (
            <div key={lab.id} className="bg-white border border-[#E2DFD5] rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-bold mb-2">
                  <span className="text-[#C86D14] font-mono tabular-nums">
                    {TL("fee_label")} {feeVal}
                  </span>
                  <span className="text-[#143D2B] font-mono tabular-nums">
                    {lab.distance} {TL("away_label")}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-[#18221B]">{lab.name[lang] || lab.name.en}</h3>
                <p className="text-xs text-[#566358] mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{lab.location[lang] || lab.location.en}</span>
                </p>

                <div className="mt-3 pt-3 border-t border-[#E2DFD5] space-y-1 text-xs text-[#566358]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{lab.timings[lang] || lab.timings.en}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#18221B] font-mono font-bold">
                    <PhoneCall className="w-3.5 h-3.5 text-[#143D2B]" />
                    <span>{lab.phone}</span>
                  </div>
                </div>

                <ul className="mt-3 space-y-1 mb-4">
                  {(lab.services[lang] || lab.services.en).map((srv, idx) => (
                    <li key={idx} className="text-xs text-[#566358] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#E2DFD5] flex items-center gap-2.5">
                <a
                  href={`tel:${lab.phone.replace(/[^0-9+]/g, "")}`}
                  className="min-h-[44px] px-4 rounded-xl border border-[#143D2B] text-[#143D2B] font-bold text-xs flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{TL("call_lab")}</span>
                </a>
                {isBooked ? (
                  <div className="flex-1 min-h-[44px] bg-[#DCFCE7] text-[#14532D] font-bold text-xs px-3 rounded-xl flex items-center justify-center gap-1.5 border border-[#86EFAC]">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                    <span>{TL("slot_booked")}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedLab(lab);
                      setShowBookingModal(true);
                    }}
                    className="flex-1 min-h-[44px] bg-[#143D2B] hover:bg-[#0E2B1E] text-white font-bold text-xs sm:text-sm px-4 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>{TL("book_btn")}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedLab && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowBookingModal(false)}>
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#E2DFD5] relative" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setShowBookingModal(false)}
              className="absolute top-4 right-4 bg-[#F5F3EC] p-2 rounded-xl text-[#18221B] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-extrabold text-[#18221B] pr-8">{selectedLab.name[lang] || selectedLab.name.en}</h3>
            <p className="text-xs text-[#566358] mb-4">
              {typeof selectedLab.fee === "object" ? selectedLab.fee[activeLang] || selectedLab.fee.en : selectedLab.fee}
            </p>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#566358] uppercase mb-1">{TL("farmer_name")}</label>
                  <input
                    type="text"
                    required
                    defaultValue={farmerProfile?.name || "Ramesh Naik"}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#E2DFD5] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#566358] uppercase mb-1">{TL("phone_number")}</label>
                  <input
                    type="text"
                    required
                    defaultValue={farmerProfile?.phone || "9848012345"}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#E2DFD5] text-sm font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#566358] uppercase mb-1">{TL("collection_date")}</label>
                  <input type="date" required defaultValue="2026-09-20" className="w-full h-11 px-3.5 rounded-xl border border-[#E2DFD5] text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#566358] uppercase mb-1">{TL("sample_depth")}</label>
                  <select className="w-full h-11 px-3.5 rounded-xl border border-[#E2DFD5] text-sm bg-white">
                    <option>{TL("depth_topsoil")}</option>
                    <option>{TL("depth_subsoil")}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#566358] uppercase mb-1">{TL("primary_crop")}</label>
                <input
                  type="text"
                  defaultValue={
                    farmerProfile?.crops?.length
                      ? farmerProfile.crops.map((c: string) => getCropExtendedData(c).name[activeLang] || c).join(", ")
                      : activeLang === "te"
                      ? "పత్తి, వరి"
                      : activeLang === "hi"
                      ? "कपास, धान"
                      : "Cotton, Paddy"
                  }
                  className="w-full h-11 px-3.5 rounded-xl border border-[#E2DFD5] text-sm"
                />
              </div>

              <div className="bg-[#FAF9F5] border border-[#E2DFD5] rounded-xl p-3 text-xs text-[#566358] flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-[#143D2B] shrink-0 mt-0.5" />
                  <span>{TL("instructions_note")}</span>
                </div>
                <SpeakButton text={TL("instructions_note")} lang={lang} id="soil-sample-note-speak" compact />
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1 min-h-[44px] bg-[#F5F3EC] text-[#18221B] font-bold rounded-xl text-sm cursor-pointer"
                >
                  {TL("cancel_btn")}
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-[44px] bg-[#143D2B] text-white font-bold rounded-xl text-sm cursor-pointer"
                >
                  {TL("confirm_slot_btn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
