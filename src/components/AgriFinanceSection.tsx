import React, { useState, useMemo } from "react";
import {
  Landmark,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  X,
  AlertCircle,
  ArrowLeft,
  Calculator,
} from "lucide-react";
import { AGRI_FINANCE_OPTIONS } from "../data";
import { useT } from "../translations";
import { SpeakButton } from "./SpeakButton";

interface AgriFinanceSectionProps {
  onBack: () => void;
  lang: string;
  farmerProfile?: any;
}

function calcMonthlyEmi(principal: number, annualRatePct: number, years: number): number {
  const months = years * 12;
  const r = annualRatePct / 12 / 100;
  if (r === 0) return Math.round(principal / months);
  return Math.round((principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1));
}

export const AgriFinanceSection: React.FC<AgriFinanceSectionProps> = ({ onBack, lang, farmerProfile }) => {
  const t = useT(lang);
  const L = (v: any): string =>
    v && typeof v === "object" && !Array.isArray(v) ? v[lang] || v.en || "" : String(v || "");

  const [selectedLoan, setSelectedLoan] = useState<any>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [appliedLoans, setAppliedLoans] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("bhm_applied_loans");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [successMsg, setSuccessMsg] = useState("");

  // Interactive KCC & Equipment Loan EMI + Govt Subsidy Savings Calculator
  const [loanAmount, setLoanAmount] = useState<number>(150000);
  const [tenureYears, setTenureYears] = useState<number>(3);
  const [schemeMode, setSchemeMode] = useState<"kcc" | "tractor">("kcc");

  const emiSummary = useMemo(() => {
    const rateSub = schemeMode === "kcc" ? 4.0 : 8.5;
    const rateMarket = 11.5;
    const subEmi = calcMonthlyEmi(loanAmount, rateSub, tenureYears);
    const mktEmi = calcMonthlyEmi(loanAmount, rateMarket, tenureYears);
    const totalSaved = Math.max(0, (mktEmi - subEmi) * tenureYears * 12);
    return { rateSub, subEmi, mktEmi, totalSaved };
  }, [loanAmount, tenureYears, schemeMode]);

  const emiSpeechText = useMemo(() => {
    if (lang === "te") {
      return `₹${loanAmount.toLocaleString("en-IN")} రుణానికి ${tenureYears} సంవత్సరాల కాలానికి, ${emiSummary.rateSub} శాతం వడ్డీతో నెలవారీ EMI ₹${emiSummary.subEmi.toLocaleString("en-IN")}. ప్రైవేట్ వడ్డీతో పోలిస్తే మీరు ₹${emiSummary.totalSaved.toLocaleString("en-IN")} ఆదా చేస్తారు.`;
    }
    if (lang === "hi") {
      return `₹${loanAmount.toLocaleString("en-IN")} के ऋण पर ${tenureYears} साल के लिए ${emiSummary.rateSub} प्रतिशत ब्याज से मासिक EMI ₹${emiSummary.subEmi.toLocaleString("en-IN")} होगी। इससे आपकी कुल ₹${emiSummary.totalSaved.toLocaleString("en-IN")} ब्याज बचत होगी।`;
    }
    return `For a ₹${loanAmount.toLocaleString("en-IN")} loan over ${tenureYears} years at ${emiSummary.rateSub}% interest, monthly EMI is ₹${emiSummary.subEmi.toLocaleString("en-IN")}, saving ₹${emiSummary.totalSaved.toLocaleString("en-IN")} compared to private credit.`;
  }, [loanAmount, tenureYears, emiSummary, lang]);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedLoan && !appliedLoans.includes(selectedLoan.id)) {
      const updated = [...appliedLoans, selectedLoan.id];
      setAppliedLoans(updated);
      try {
        localStorage.setItem("bhm_applied_loans", JSON.stringify(updated));
      } catch {}
    }
    setShowApplyModal(false);
    setSuccessMsg(
      lang === "te"
        ? "రుణ దరఖాస్తు విజయవంతంగా సమర్పించబడింది! బ్యాంక్ అధికారి 24 గంటల్లో సంప్రదిస్తారు."
        : lang === "hi"
        ? "ऋण आवेदन सफलतापूर्वक जमा हो गया! बैंक अधिकारी 24 घंटे में संपर्क करेंगे।"
        : "Loan application submitted! Cooperative bank officer will contact you within 24 hours."
    );
    setTimeout(() => setSuccessMsg(""), 6000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 md:py-6 pb-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E2DFD5]">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label={t("back_to_home") || "Back"}
            className="w-10 h-10 rounded-xl bg-white border border-[#E2DFD5] flex items-center justify-center text-[#18221B] hover:border-[#143D2B] cursor-pointer flex-shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#18221B] flex items-center gap-2">
              <Landmark className="w-6 h-6 text-[#143D2B]" />
              <span>{t("title_finance") || "Agricultural Finance & Loans"}</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#566358] mt-0.5">
              {t("finance_subtitle") || "4% Kisan Credit Card (KCC), tractor loans, and crop insurance"}
            </p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
          <ShieldCheck className="w-4 h-4" />
          <span>
            {lang === "te"
              ? "నాబార్డ్ & ప్రభుత్వ సబ్సిడీ రుణాలు"
              : lang === "hi"
              ? "नाबार्ड व सरकारी सब्सिडी ऋण"
              : "NABARD & Govt Subsidized Credit"}
          </span>
        </div>
      </div>

      {successMsg && (
        <div className="mb-5 bg-[#DCFCE7] border border-[#86EFAC] text-[#14532D] px-4 py-3.5 rounded-xl flex items-center gap-2.5 text-sm font-bold">
          <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Interactive KCC & Tractor Loan EMI + Subsidy Savings Calculator */}
      <div className="bg-white border border-[#143D2B]/25 rounded-2xl p-5 sm:p-6 mb-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2DFD5] mb-5">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-[#143D2B] flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#C86D14]" />
              <span>
                {lang === "te"
                  ? "KCC & ట్రాక్టర్ రుణ EMI & వడ్డీ ఆదా లెక్క"
                  : lang === "hi"
                  ? "KCC व ट्रैक्टर ऋण EMI और ब्याज बचत कैलकुलेटर"
                  : "KCC & Farm Loan EMI + Govt Subsidy Savings Calculator"}
              </span>
            </h2>
            <p className="text-xs text-[#566358] mt-0.5">
              {lang === "te"
                ? "ప్రైవేట్ వడ్డీ (11.5%) తో పోలిస్తే బ్యాంక్/KCC సబ్సిడీ రుణంపై మీరు ఎంత ఆదా చేస్తారో చూడండి"
                : lang === "hi"
                ? "साहूकार ब्याज (11.5%) की तुलना में KCC/बैंक ऋण पर बचत देखें"
                : "Compare prompt-repayment KCC (4%) & Bank agri rates vs 11.5% private credit"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SpeakButton text={emiSpeechText} lang={lang} id="finance-emi-speak" compact />
            <div className="flex bg-[#F5F3EC] p-1 rounded-xl border border-[#E2DFD5] text-xs font-bold">
              <button
                type="button"
                onClick={() => setSchemeMode("kcc")}
                className={`min-h-[36px] px-3 rounded-lg cursor-pointer ${
                  schemeMode === "kcc" ? "bg-[#143D2B] text-white" : "text-[#566358]"
                }`}
              >
                {lang === "te" ? "KCC (4%)" : lang === "hi" ? "KCC (4%)" : "KCC (4%)"}
              </button>
              <button
                type="button"
                onClick={() => setSchemeMode("tractor")}
                className={`min-h-[36px] px-3 rounded-lg cursor-pointer ${
                  schemeMode === "tractor" ? "bg-[#143D2B] text-white" : "text-[#566358]"
                }`}
              >
                {lang === "te" ? "ట్రాక్టర్/యంత్రాలు (8.5%)" : lang === "hi" ? "ट्रैक्टर/उपकरण (8.5%)" : "Equipment (8.5%)"}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-[#566358]">{lang === "te" ? "రుణం మొత్తం" : lang === "hi" ? "ऋण राशि" : "Loan Amount"}</span>
                <span className="text-[#143D2B] font-mono text-sm font-extrabold tabular-nums">
                  ₹{loanAmount.toLocaleString("en-IN")}
                </span>
              </div>
              <input
                type="range"
                min={25000}
                max={1200000}
                step={25000}
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full accent-[#143D2B] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#566358] mt-1">
                <span>₹25,000</span>
                <span>
                  {lang === "te" ? "₹3,00,000 (KCC పరిమితి)" : lang === "hi" ? "₹3,00,000 (KCC सीमा)" : "₹3,00,000 (KCC Limit)"}
                </span>
                <span>₹12,00,000</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-[#566358] mb-2">
                {lang === "te" ? "తిరిగి చెల్లించే వ్యవధి (సంవత్సరాలు)" : lang === "hi" ? "अवधि (वर्ष)" : "Repayment Tenure (Years)"}
              </div>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 5, 7].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setTenureYears(yr)}
                    className={`min-h-[40px] rounded-xl text-xs font-bold font-mono cursor-pointer border ${
                      tenureYears === yr
                        ? "bg-[#143D2B] text-white border-[#143D2B]"
                        : "bg-[#FAF9F5] text-[#18221B] border-[#E2DFD5]"
                    }`}
                  >
                    {yr} {lang === "te" ? "సం" : lang === "hi" ? "साल" : "Y"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 bg-[#FAF9F5] p-4 rounded-xl border border-[#E2DFD5]">
            <div className="flex items-baseline justify-between pb-2.5 border-b border-[#E2DFD5]">
              <div>
                <div className="text-[11px] font-bold text-[#566358]">
                  {lang === "te"
                    ? `నెలవారీ EMI (${emiSummary.rateSub}%)`
                    : lang === "hi"
                    ? `मासिक EMI (${emiSummary.rateSub}%)`
                    : `Monthly Bank EMI (${emiSummary.rateSub}%)`}
                </div>
                <div className="text-2xl font-black text-[#143D2B] font-mono tabular-nums mt-0.5">
                  ₹{emiSummary.subEmi.toLocaleString("en-IN")}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-[#566358]">
                  {lang === "te" ? "ప్రైవేట్ వడ్డీ @11.5%" : lang === "hi" ? "निजी ब्याज @11.5%" : "Private @11.5%"}
                </div>
                <div className="text-sm font-mono font-bold text-[#566358] line-through tabular-nums">
                  ₹{emiSummary.mktEmi.toLocaleString("en-IN")}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-bold text-[#15803D]">
                {lang === "te" ? "మొత్తం వడ్డీ ఆదా:" : lang === "hi" ? "कुल ब्याज बचत:" : "Interest Saved vs Informal:"}
              </span>
              <span className="text-lg font-black text-[#15803D] font-mono tabular-nums">
                ₹{emiSummary.totalSaved.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Loans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {AGRI_FINANCE_OPTIONS.map((loan) => {
          const isApplied = appliedLoans.includes(loan.id);
          const loanSpeech = `${L(loan.title)}. ${L(loan.provider)}. ${t("loan_amount")}: ${L(loan.amount)}. ${t("interest_rate")}: ${L(loan.interest)}. ${L(loan.description)}`;
          return (
            <div key={loan.id} className="bg-white rounded-2xl border border-[#E2DFD5] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-bold mb-2 gap-2">
                  <span className="text-[#2E6F4E] uppercase tracking-wide">{L(loan.category)}</span>
                  <span className="text-[#566358] font-mono">{L(loan.tenure)}</span>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-extrabold text-[#18221B]">{L(loan.title)}</h3>
                  <SpeakButton text={loanSpeech} lang={lang} id={`loan-speak-${loan.id}`} compact />
                </div>
                <p className="text-xs font-medium text-[#566358] mt-1 mb-3 flex items-center gap-1">
                  <Landmark className="w-3.5 h-3.5" />
                  <span>{L(loan.provider)}</span>
                </p>

                <div className="grid grid-cols-2 gap-2 py-3 border-y border-[#E2DFD5] mb-3 text-xs">
                  <div>
                    <div className="text-[#566358]">{t("loan_amount") || "Amount"}</div>
                    <div className="font-extrabold text-[#18221B] font-mono tabular-nums mt-0.5">{L(loan.amount)}</div>
                  </div>
                  <div>
                    <div className="text-[#566358]">{t("interest_rate") || "Interest"}</div>
                    <div className="font-extrabold text-[#15803D] font-mono tabular-nums mt-0.5">{L(loan.interest)}</div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#566358] mb-4 leading-relaxed">{L(loan.description)}</p>

                <div className="mb-4">
                  <h4 className="text-xs font-bold text-[#18221B] uppercase tracking-wide mb-1.5">
                    {t("required_documents") || "Required Documents"}:
                  </h4>
                  <ul className="space-y-1">
                    {(loan.requirements?.[lang] || loan.requirements?.en || []).map((doc: string, idx: number) => (
                      <li key={idx} className="text-xs text-[#566358] flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E2DFD5]">
                {isApplied ? (
                  <div className="w-full min-h-[44px] bg-[#DCFCE7] text-[#14532D] font-bold text-xs px-4 rounded-xl flex items-center justify-center gap-2 border border-[#86EFAC]">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                    <span>{lang === "te" ? "దరఖాస్తు సమర్పించబడింది" : lang === "hi" ? "आवेदन जमा हो गया" : "Application Submitted"}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedLoan(loan);
                      setShowApplyModal(true);
                    }}
                    className="w-full min-h-[44px] bg-[#143D2B] hover:bg-[#0E2B1E] text-white font-bold text-sm px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{t("apply_loan_btn") || "Apply for Loan"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Apply Modal */}
      {showApplyModal && selectedLoan && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowApplyModal(false)}>
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#E2DFD5] relative" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setShowApplyModal(false)}
              aria-label={t("cancel") || "Close"}
              className="absolute top-4 right-4 bg-[#F5F3EC] p-2 rounded-xl text-[#18221B] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-extrabold text-[#18221B] pr-8">{L(selectedLoan.title)}</h3>
            <p className="text-xs text-[#566358] mb-4">{L(selectedLoan.provider)}</p>

            <form onSubmit={handleApplySubmit} className="space-y-4">
              <div className="bg-[#FAF9F5] border border-[#E2DFD5] rounded-xl p-3.5 text-xs grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[#566358]">{t("loan_amount") || "Amount"}: </span>
                  <strong className="font-mono text-[#18221B]">{L(selectedLoan.amount)}</strong>
                </div>
                <div>
                  <span className="text-[#566358]">{t("interest_rate") || "Interest"}: </span>
                  <strong className="font-mono text-[#15803D]">{L(selectedLoan.interest)}</strong>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#566358] uppercase mb-1">{t("farmer_name") || "Farmer Name"}</label>
                <input
                  type="text"
                  required
                  defaultValue={farmerProfile?.name || ""}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#E2DFD5] text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#566358] uppercase mb-1">{t("farm_size_label") || "Farm Size"}</label>
                  <input
                    type="text"
                    required
                    defaultValue={farmerProfile?.farmSize || "3.5"}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#E2DFD5] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#566358] uppercase mb-1">{t("location") || "Location"}</label>
                  <input
                    type="text"
                    required
                    defaultValue={farmerProfile?.location || ""}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#E2DFD5] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#566358] uppercase mb-1">
                  {lang === "te" ? "బ్యాంక్ ఖాతా లేదా IFSC (DBT)" : lang === "hi" ? "बैंक खाता या IFSC (DBT)" : "Bank A/c or IFSC (DBT)"}
                </label>
                <input
                  type="text"
                  required
                  placeholder={lang === "te" ? "ఉదా: SBIN0001234 / ఖాతా 3098..." : lang === "hi" ? "उदा: SBIN0001234 / खाता 3098..." : "e.g. SBIN0001234 / A/c 3098..."}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#E2DFD5] text-sm font-mono"
                />
              </div>

              <div className="bg-[#FAF9F5] border border-[#E2DFD5] rounded-xl p-3 text-xs text-[#566358] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#143D2B] shrink-0 mt-0.5" />
                <span>
                  {lang === "te"
                    ? "సహకార బ్యాంకు త్వరగా ఆమోదించడానికి మీ భూమి పాస్‌బుక్ మరియు ఆధార్ వివరాలు సిద్ధంగా ఉన్నాయి."
                    : lang === "hi"
                    ? "सहकारी बैंक से त्वरित जांच के लिए आपकी भूमि पासबुक और आधार विवरण सत्यापित हैं।"
                    : "Your Land Passbook and Aadhaar details are pre-verified for fast cooperative bank review."}
                </span>
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowApplyModal(false)}
                  className="flex-1 min-h-[44px] bg-[#F5F3EC] text-[#18221B] font-bold rounded-xl text-sm cursor-pointer"
                >
                  {t("cancel") || (lang === "te" ? "రద్దు" : lang === "hi" ? "रद्द करें" : "Cancel")}
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-[44px] bg-[#143D2B] text-white font-bold rounded-xl text-sm cursor-pointer"
                >
                  {lang === "te" ? "దరఖాస్తు పంపండి" : lang === "hi" ? "आवेदन जमा करें" : "Submit Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

