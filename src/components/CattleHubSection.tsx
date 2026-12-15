/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  Stethoscope,
  Phone,
  CheckCircle2,
  Calendar,
  AlertTriangle,
  ArrowLeft,
  Plus,
  Tag,
  MapPin,
  TrendingUp,
  Award,
  Sparkles,
  Info,
  X,
  Check,
  Building2,
  DollarSign,
  HeartHandshake,
  ShieldCheck,
  HelpCircle,
  Clock,
  ExternalLink,
  ChevronRight,
  Filter,
} from "lucide-react";
import { C } from "../data";
import { useT, useLang } from "../translations";
import {
  CATTLE_LISTINGS,
  VET_DOCTORS,
  VACCINATION_SCHEDULE,
  BREED_SUGGESTIONS,
  LIVESTOCK_SCHEMES,
  CattleListing,
  VetDoctor,
} from "../data/cattleData";
import { SpeakButton } from "./SpeakButton";

interface CattleHubProps {
  onBack?: () => void;
  profile?: any;
  setProfile?: (p: any) => void;
  notify?: (msg: string) => void;
  pushNotification?: (text: string, kind?: string) => void;
  go?: (screen: string) => void;
}

export function CattleHubSection({
  onBack,
  profile,
  setProfile,
  notify,
  pushNotification,
  go,
}: CattleHubProps) {
  const t = useT();
  const { lang } = useLang();

  // 3 Primary Options: "have" | "future" | "not_interested"
  const [cattleStatus, setCattleStatus] = useState<"have" | "future" | "not_interested">(() => {
    return profile?.cattleStatus || "have";
  });

  // Categories: cow, sheep, poultry
  const [selectedCats, setSelectedCats] = useState<string[]>(() => {
    return profile?.cattleCategories || ["cow", "sheep"];
  });

  useEffect(() => {
    if (profile?.cattleStatus && profile.cattleStatus !== cattleStatus) {
      setCattleStatus(profile.cattleStatus);
    }
    if (profile?.cattleCategories && Array.isArray(profile.cattleCategories)) {
      setSelectedCats(profile.cattleCategories);
    }
  }, [profile?.cattleStatus, profile?.cattleCategories]);

  // Active Hub Tab:
  // For "have": "veterinary" | "buy_sell" | "tracker"
  // For "future": "suggestions" | "subsidies" | "buy_sell"
  const [activeTab, setActiveTab] = useState<string>(
    cattleStatus === "future" ? "suggestions" : "veterinary"
  );

  // Buy/Sell Marketplace state
  const [listings, setListings] = useState<CattleListing[]>(() => {
    try {
      const saved = localStorage.getItem("bhm_cattle_listings");
      if (saved) return JSON.parse(saved);
    } catch {}
    return CATTLE_LISTINGS;
  });

  const [marketFilter, setMarketFilter] = useState<string>("all");
  const [showPostModal, setShowPostModal] = useState(false);

  // New Cattle Post Form
  const [newPost, setNewPost] = useState({
    title: "",
    category: "cow",
    breed: "",
    age: lang === "te" ? "3 సంవత్సరాలు" : lang === "hi" ? "3 वर्ष" : "3 Years",
    milkYield: lang === "te" ? "రోజుకు 12 లీటర్లు" : lang === "hi" ? "12 लीटर / दिन" : "12 Liters / Day",
    price: "",
    phone: profile?.phone || "+91 98480 22315",
    location: profile?.location || t("hero_location_default"),
    description: "",
  });

  // Milk Tracker State
  const [milkRecords, setMilkRecords] = useState<Array<{ date: string; morning: number; evening: number; fat: number }>>(() => {
    try {
      const saved = localStorage.getItem("bhm_milk_records");
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      { date: "Yesterday", morning: 7.5, evening: 6.5, fat: 7.2 },
      { date: "2 days ago", morning: 7.0, evening: 6.8, fat: 7.0 },
    ];
  });

  const [newMorningYield, setNewMorningYield] = useState("8.0");
  const [newEveningYield, setNewEveningYield] = useState("7.0");
  const [newFat, setNewFat] = useState("7.2");

  useEffect(() => {
    try {
      localStorage.setItem("bhm_cattle_listings", JSON.stringify(listings));
    } catch {}
  }, [listings]);

  useEffect(() => {
    try {
      localStorage.setItem("bhm_milk_records", JSON.stringify(milkRecords));
    } catch {}
  }, [milkRecords]);

  const L = (val: any) => {
    if (!val) return "";
    if (typeof val === "object" && !Array.isArray(val)) {
      return val[lang] || val.en || "";
    }
    return String(val);
  };

  const handleUpdatePreference = (newStatus: "have" | "future" | "not_interested", newCategories?: string[]) => {
    const statusChanged = newStatus !== cattleStatus;
    setCattleStatus(newStatus);
    const updatedCats = newCategories || selectedCats;

    if (statusChanged) {
      if (newStatus === "future") {
        setActiveTab("suggestions");
      } else if (newStatus === "have") {
        setActiveTab("veterinary");
      }
    }

    if (setProfile && profile) {
      const updated = {
        ...profile,
        cattleStatus: newStatus,
        cattleCategories: updatedCats,
      };
      setProfile(updated);
      try {
        localStorage.setItem("bhm_profile", JSON.stringify(updated));
      } catch {}
    }

    notify?.(t("preference_saved"));
  };

  const handleToggleCategory = (catKey: string) => {
    let next: string[];
    if (selectedCats.includes(catKey)) {
      if (selectedCats.length > 1) {
        next = selectedCats.filter((c) => c !== catKey);
      } else {
        notify?.(t("select_at_least_one_crop") || "Keep at least one livestock selected");
        return;
      }
    } else {
      next = [...selectedCats, catKey];
    }
    setSelectedCats(next);
    handleUpdatePreference(cattleStatus, next);
  };

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.price) {
      notify?.(
        lang === "te"
          ? "దయచేసి పశువు పేరు మరియు ధర నమోదు చేయండి"
          : lang === "hi"
          ? "कृपया पशु का नाम और कीमत लिखें"
          : "Please enter title and price"
      );
      return;
    }

    const created: CattleListing = {
      id: `ctl_${Date.now()}`,
      title: { en: newPost.title, te: newPost.title, hi: newPost.title },
      category: newPost.category as any,
      breed: { en: newPost.breed || "Indigenous", te: newPost.breed || "దేశవాళీ", hi: newPost.breed || "देशी" },
      age: { en: newPost.age, te: newPost.age, hi: newPost.age },
      milkYield: newPost.category === "cow" ? { en: newPost.milkYield, te: newPost.milkYield, hi: newPost.milkYield } : undefined,
      price: parseFloat(newPost.price) || 50000,
      image: newPost.category === "cow" ? CATTLE_LISTINGS[0].image : newPost.category === "sheep" ? CATTLE_LISTINGS[2].image : CATTLE_LISTINGS[3].image,
      sellerName: profile?.name || (lang === "te" ? "రైతు" : lang === "hi" ? "किसान" : "Farmer"),
      sellerPhone: newPost.phone,
      location: { en: newPost.location, te: newPost.location, hi: newPost.location },
      distanceKm: 2.0,
      healthCertified: true,
      vaccinated: true,
      description: { en: newPost.description || "Healthy livestock", te: newPost.description || "ఆరోగ్యవంతమైన జీవాలు", hi: newPost.description || "स्वस्थ पशु" },
    };

    setListings([created, ...listings]);
    setShowPostModal(false);
    notify?.(t("listing_posted_success"));
    if (pushNotification) {
      pushNotification(`🐄 ${t("listing_posted_success")} - ${newPost.title}`, "booking");
    }
  };

  const handleLogMilk = (e: React.FormEvent) => {
    e.preventDefault();
    const morning = parseFloat(newMorningYield) || 0;
    const evening = parseFloat(newEveningYield) || 0;
    const fat = parseFloat(newFat) || 7.0;

    const entry = {
      date: "Today",
      morning,
      evening,
      fat,
    };

    setMilkRecords([entry, ...milkRecords]);
    notify?.(t("milk_logged_success"));
  };

  const filteredListings = listings.filter((item) => {
    if (marketFilter === "all") return true;
    return item.category === marketFilter;
  });

  return (
    <div className="px-3 sm:px-4 md:px-6 py-3 md:py-4 max-w-4xl mx-auto pb-24">
      {/* Top Navigation Bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {onBack && (
            <button
              onClick={onBack}
              aria-label="Back"
              style={{
                background: "#fff",
                border: `1px solid ${C.border}`,
                borderRadius: 10,
                width: 44,
                height: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <ArrowLeft size={20} color={C.ink} />
            </button>
          )}
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 800, color: C.ink, margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
              <span>🐄</span>
              <span>{t("title_cattle_hub")}</span>
            </h1>
            <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 2 }}>
              {t("cattle_preference_title")} · {lang === "te" ? "పశువైద్యం, సంత & సబ్సిడీలు" : lang === "hi" ? "पशु चिकित्सा, बाज़ार व सब्सिडी" : "Veterinary Care, Marketplace & Subsidies"}
            </div>
          </div>
        </div>
      </div>

      {/* 24/7 Cattle Ambulance Banner (Emergency 1962 Toll Free) */}
      <div
        style={{
          background: "#991B1B",
          color: "#fff",
          borderRadius: 14,
          border: "1px solid #7F1D1D",
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 18,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              background: "#fff",
              color: "#991B1B",
              borderRadius: 10,
              width: 42,
              height: 42,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: 18,
              flexShrink: 0,
            }}
          >
            🚑
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 14 }}>
              {t("emergency_ambulance_1962")}
            </div>
            <div style={{ fontSize: 12, opacity: 0.92 }}>
              {lang === "te"
                ? "అత్యవసర పశువైద్యం మరియు ప్రసవ చికిత్స కొరకు ఉచిత టోల్‌ఫ్రీ అంబులెన్స్ సేవ"
                : lang === "hi"
                ? "आपातकालीन पशु उपचार व प्रसव हेतु 24x7 निःशुल्क पशु एम्बुलेंस सेवा"
                : "24x7 Free Govt Mobile Animal Emergency & Veterinary Care"}
            </div>
          </div>
        </div>

        <a
          href="tel:1962"
          style={{
            background: "#fff",
            color: "#991B1B",
            border: "none",
            borderRadius: 8,
            padding: "10px 16px",
            minHeight: 44,
            fontSize: 13.5,
            fontWeight: 800,
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            flexShrink: 0,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <Phone size={15} />
          <span>{lang === "te" ? "1962 కు కాల్ చేయండి" : lang === "hi" ? "1962 पर कॉल करें" : "Call 1962"}</span>
        </a>
      </div>

      {/* ========================================================================= */}
      {/* 3 OPTIONS SELECTION CARD                                                  */}
      {/* ========================================================================= */}
      <div
        style={{
          background: "#fff",
          border: `1px solid ${C.border}`,
          borderRadius: 16,
          padding: 18,
          marginBottom: 20,
          boxShadow: "0 1px 3px rgba(20,61,43,0.05)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <Sparkles size={18} color={C.primary} />
          <h2 style={{ fontSize: 15, fontWeight: 800, color: C.ink, margin: 0 }}>
            {t("cattle_preference_title")}
          </h2>
        </div>
        <div style={{ fontSize: 12.5, color: C.inkSoft, marginBottom: 14 }}>
          {t("cattle_preference_desc")}
        </div>

        {/* 3 Main Status Radio Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 10, marginBottom: 16 }}>
          {/* Option 1: I HAVE */}
          <button
            type="button"
            onClick={() => handleUpdatePreference("have")}
            style={{
              textAlign: "left",
              border: `2px solid ${cattleStatus === "have" ? C.primary : C.border}`,
              background: cattleStatus === "have" ? C.leafLight : "#fff",
              borderRadius: 12,
              padding: 14,
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              gap: 4,
              transition: "all 0.15s ease",
              width: "100%",
              fontFamily: "inherit",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
              <div style={{ fontWeight: 800, fontSize: 14, color: cattleStatus === "have" ? C.primary : C.ink }}>
                🐄 {t("cattle_option_have")}
              </div>
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  border: `2px solid ${cattleStatus === "have" ? C.primary : C.inkSoft}`,
                  background: cattleStatus === "have" ? C.primary : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {cattleStatus === "have" && <Check size={12} color="#fff" />}
              </div>
            </div>
            <div style={{ fontSize: 11.5, color: C.inkSoft, lineHeight: 1.35 }}>
              {t("cattle_option_have_desc")}
            </div>
          </button>

          {/* Option 2: MAYBE IN FUTURE */}
          <button
            type="button"
            onClick={() => handleUpdatePreference("future")}
            style={{
              textAlign: "left",
              border: `2px solid ${cattleStatus === "future" ? C.accent : C.border}`,
              background: cattleStatus === "future" ? "#fef3c7" : "#fff",
              borderRadius: 12,
              padding: 14,
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              gap: 4,
              transition: "all 0.15s ease",
              width: "100%",
              fontFamily: "inherit",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
              <div style={{ fontWeight: 800, fontSize: 14, color: cattleStatus === "future" ? "#b45309" : C.ink }}>
                🔮 {t("cattle_option_future")}
              </div>
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  border: `2px solid ${cattleStatus === "future" ? "#b45309" : C.inkSoft}`,
                  background: cattleStatus === "future" ? "#b45309" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {cattleStatus === "future" && <Check size={12} color="#fff" />}
              </div>
            </div>
            <div style={{ fontSize: 11.5, color: C.inkSoft, lineHeight: 1.35 }}>
              {t("cattle_option_future_desc")}
            </div>
          </button>

          {/* Option 3: NOT INTERESTED */}
          <button
            type="button"
            onClick={() => handleUpdatePreference("not_interested")}
            style={{
              textAlign: "left",
              border: `2px solid ${cattleStatus === "not_interested" ? "#b91c1c" : C.border}`,
              background: cattleStatus === "not_interested" ? "#fee2e2" : "#fff",
              borderRadius: 12,
              padding: 14,
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              gap: 4,
              transition: "all 0.15s ease",
              width: "100%",
              fontFamily: "inherit",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
              <div style={{ fontWeight: 800, fontSize: 14, color: cattleStatus === "not_interested" ? "#991b1b" : C.ink }}>
                🚫 {t("cattle_option_not_interested")}
              </div>
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  border: `2px solid ${cattleStatus === "not_interested" ? "#991b1b" : C.inkSoft}`,
                  background: cattleStatus === "not_interested" ? "#991b1b" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {cattleStatus === "not_interested" && <Check size={12} color="#fff" />}
              </div>
            </div>
            <div style={{ fontSize: 11.5, color: C.inkSoft, lineHeight: 1.35 }}>
              {t("cattle_option_not_interested_desc")}
            </div>
          </button>
        </div>

        {/* Categories Selector: Cow, Sheep, Poultry (only shown if have or future) */}
        {cattleStatus !== "not_interested" && (
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 8 }}>
              {t("select_your_livestock")}:
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[
                { key: "cow", label: `🐄 ${t("cat_cow")}` },
                { key: "sheep", label: `🐑 ${t("cat_sheep")}` },
                { key: "poultry", label: `🐔 ${t("cat_poultry")}` },
              ].map((cat) => {
                const isSelected = selectedCats.includes(cat.key);
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => handleToggleCategory(cat.key)}
                    style={{
                      padding: "8px 14px",
                      minHeight: 42,
                      borderRadius: 8,
                      border: `1.5px solid ${isSelected ? C.primary : C.border}`,
                      background: isSelected ? C.primary : "#fff",
                      color: isSelected ? "#fff" : C.ink,
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <span>{cat.label}</span>
                    {isSelected && <Check size={14} />}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* CASE A: USER SELECTED "NOT INTERESTED"                                     */}
      {/* "if they select not the app should not include that feature in it"        */}
      {/* ========================================================================= */}
      {cattleStatus === "not_interested" ? (
        <div
          style={{
            background: "#fef2f2",
            border: "1.5px dashed #f87171",
            borderRadius: 16,
            padding: 30,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 40, marginBottom: 12 }}>🚫</div>
          <h3 style={{ fontSize: 17, fontWeight: 800, color: "#991b1b", marginBottom: 6 }}>
            {t("cattle_option_not_interested")}
          </h3>
          <p style={{ fontSize: 13.5, color: "#7f1d1d", maxWidth: 540, margin: "0 auto 18px", lineHeight: 1.5 }}>
            {t("cattle_feature_hidden_notice")}
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
            <button
              onClick={() => handleUpdatePreference("have")}
              style={{
                background: C.primary,
                color: "#fff",
                border: "none",
                borderRadius: 10,
                padding: "10px 18px",
                fontSize: 13.5,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {t("re_enable_cattle_btn")}
            </button>
            {onBack && (
              <button
                onClick={onBack}
                style={{
                  background: "#fff",
                  color: C.ink,
                  border: `1px solid ${C.border}`,
                  borderRadius: 10,
                  padding: "10px 18px",
                  fontSize: 13.5,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {t("back_to_home")}
              </button>
            )}
          </div>
        </div>
      ) : (
        /* ========================================================================= */
        /* CASE B & C: USER HAS CATTLE ("I HAVE") OR "MAYBE IN FUTURE"               */
        /* ========================================================================= */
        <div>
          {/* Navigation Sub-Tabs based on status */}
          <div
            style={{
              display: "flex",
              gap: 6,
              background: "#ECE9DF",
              border: `1px solid ${C.border}`,
              padding: 5,
              borderRadius: 12,
              marginBottom: 20,
              overflowX: "auto",
            }}
          >
            {cattleStatus === "have" ? (
              <>
                <button
                  onClick={() => setActiveTab("veterinary")}
                  style={{
                    flex: 1,
                    minWidth: 140,
                    minHeight: 44,
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: activeTab === "veterinary" ? `1px solid ${C.border}` : "1px solid transparent",
                    fontSize: 13,
                    fontWeight: activeTab === "veterinary" ? 800 : 600,
                    cursor: "pointer",
                    background: activeTab === "veterinary" ? "#fff" : "transparent",
                    color: activeTab === "veterinary" ? C.primary : C.inkSoft,
                  }}
                >
                  🩺 {t("tab_veterinary")}
                </button>
                <button
                  onClick={() => setActiveTab("buy_sell")}
                  style={{
                    flex: 1,
                    minWidth: 140,
                    minHeight: 44,
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: activeTab === "buy_sell" ? `1px solid ${C.border}` : "1px solid transparent",
                    fontSize: 13,
                    fontWeight: activeTab === "buy_sell" ? 800 : 600,
                    cursor: "pointer",
                    background: activeTab === "buy_sell" ? "#fff" : "transparent",
                    color: activeTab === "buy_sell" ? C.primary : C.inkSoft,
                  }}
                >
                  🤝 {t("tab_buy_sell")}
                </button>
                <button
                  onClick={() => setActiveTab("tracker")}
                  style={{
                    flex: 1,
                    minWidth: 140,
                    minHeight: 44,
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: activeTab === "tracker" ? `1px solid ${C.border}` : "1px solid transparent",
                    fontSize: 13,
                    fontWeight: activeTab === "tracker" ? 800 : 600,
                    cursor: "pointer",
                    background: activeTab === "tracker" ? "#fff" : "transparent",
                    color: activeTab === "tracker" ? C.primary : C.inkSoft,
                  }}
                >
                  🥛 {t("tab_dairy_tracker")}
                </button>
              </>
            ) : (
              /* If "future" plan */
              <>
                <button
                  onClick={() => setActiveTab("suggestions")}
                  style={{
                    flex: 1,
                    minWidth: 150,
                    minHeight: 44,
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: activeTab === "suggestions" ? `1px solid ${C.border}` : "1px solid transparent",
                    fontSize: 13,
                    fontWeight: activeTab === "suggestions" ? 800 : 600,
                    cursor: "pointer",
                    background: activeTab === "suggestions" ? "#fff" : "transparent",
                    color: activeTab === "suggestions" ? C.primary : C.inkSoft,
                  }}
                >
                  ⭐ {t("suggested_breeds_title")}
                </button>
                <button
                  onClick={() => setActiveTab("subsidies")}
                  style={{
                    flex: 1,
                    minWidth: 150,
                    minHeight: 44,
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: activeTab === "subsidies" ? `1px solid ${C.border}` : "1px solid transparent",
                    fontSize: 13,
                    fontWeight: activeTab === "subsidies" ? 800 : 600,
                    cursor: "pointer",
                    background: activeTab === "subsidies" ? "#fff" : "transparent",
                    color: activeTab === "subsidies" ? C.primary : C.inkSoft,
                  }}
                >
                  🏛️ {t("livestock_subsidies_title")}
                </button>
                <button
                  onClick={() => setActiveTab("buy_sell")}
                  style={{
                    flex: 1,
                    minWidth: 140,
                    minHeight: 44,
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: activeTab === "buy_sell" ? `1px solid ${C.border}` : "1px solid transparent",
                    fontSize: 13,
                    fontWeight: activeTab === "buy_sell" ? 800 : 600,
                    cursor: "pointer",
                    background: activeTab === "buy_sell" ? "#fff" : "transparent",
                    color: activeTab === "buy_sell" ? C.primary : C.inkSoft,
                  }}
                >
                  🛒 {t("buy_cattle")}
                </button>
              </>
            )}
          </div>

          {/* ========================================================================= */}
          {/* TAB 1: VETERINARY CARE & HEALTH (Doctors, Vaccines, Fodder)               */}
          {/* ========================================================================= */}
          {activeTab === "veterinary" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Verified Nearby Veterinary Doctors */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 800, color: C.ink, margin: 0 }}>
                    🩺 {lang === "te" ? "సమీపంలోని పశువైద్యులు & పాలిక్లినిక్స్" : lang === "hi" ? "नजदीकी पशु चिकित्सक एवं अस्पताल" : "Nearby Veterinary Doctors & Hospitals"}
                  </h3>
                  <span style={{ fontSize: 12, color: C.inkSoft }}>
                    {VET_DOCTORS.length} {lang === "te" ? "డాక్టర్లు అందుబాటులో ఉన్నారు" : lang === "hi" ? "सत्यापित डॉक्टर उपलब्ध" : "Verified Available"}
                  </span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 14 }}>
                  {VET_DOCTORS.map((doc) => (
                    <div
                      key={doc.id}
                      style={{
                        background: "#fff",
                        border: `1px solid ${C.border}`,
                        borderRadius: 14,
                        padding: 16,
                        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                        <div>
                          <div style={{ fontWeight: 800, fontSize: 15, color: C.ink }}>
                            {L(doc.name)}
                          </div>
                          <div style={{ fontSize: 12, color: C.primary, fontWeight: 700 }}>
                            {L(doc.designation)}
                          </div>
                          <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 2 }}>
                            🏥 {L(doc.clinicName)}
                          </div>
                        </div>

                        <a
                          href={`tel:${doc.phone}`}
                          style={{
                            background: C.leafLight,
                            color: C.primary,
                            border: `1.5px solid ${C.leaf}`,
                            borderRadius: 999,
                            padding: "6px 12px",
                            fontSize: 12,
                            fontWeight: 800,
                            textDecoration: "none",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            flexShrink: 0,
                          }}
                        >
                          <Phone size={13} />
                          <span>{t("call")}</span>
                        </a>
                      </div>

                      <div style={{ fontSize: 11.5, color: C.inkSoft, display: "flex", alignItems: "center", gap: 4, marginBottom: 8 }}>
                        <MapPin size={12} />
                        <span>{L(doc.location)} · {doc.distanceKm} km {t("dealer_distance")}</span>
                      </div>

                      <div style={{ fontSize: 11.5, color: C.inkSoft, marginBottom: 10 }}>
                        ⏰ <b>{t("lab_timings") || "Timings"}:</b> {L(doc.timings)}
                      </div>

                      <div style={{ background: C.paper, padding: 10, borderRadius: 8, fontSize: 11.5, lineHeight: 1.4 }}>
                        <div style={{ fontWeight: 700, color: C.primary, marginBottom: 3 }}>
                          {t("soil_services") || "Services"}:
                        </div>
                        {doc.services[lang as "en" | "te" | "hi"]?.map((srv, idx) => (
                          <div key={idx} style={{ display: "flex", gap: 4, alignItems: "baseline" }}>
                            <span>•</span>
                            <span>{srv}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vaccination & Deworming Schedule */}
              <div
                style={{
                  background: "#fff",
                  border: `1px solid ${C.border}`,
                  borderRadius: 16,
                  padding: 18,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Calendar size={18} color={C.primary} />
                    <h3 style={{ fontSize: 15.5, fontWeight: 800, color: C.ink, margin: 0 }}>
                      {t("vaccination_schedule")}
                    </h3>
                  </div>
                  <SpeakButton
                    text={VACCINATION_SCHEDULE.map((s) => `${L(s.disease)}: ${L(s.target)}, ${L(s.timing)}`).join(". ")}
                    lang={lang}
                    id="cattle-vaccine-audio"
                    compact
                  />
                </div>

                <div style={{ display: "grid", gap: 10 }}>
                  {VACCINATION_SCHEDULE.map((sch, i) => (
                    <div
                      key={i}
                      style={{
                        background: C.paper,
                        padding: "12px 14px",
                        borderRadius: 10,
                        border: `1px solid ${C.border}`,
                        display: "flex",
                        flexDirection: "column",
                        gap: 4,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                        <div style={{ fontWeight: 800, fontSize: 13.5, color: C.ink }}>
                          💉 {L(sch.disease)}
                        </div>
                        <span
                          style={{
                            background: "#dcfce7",
                            color: "#15803d",
                            fontSize: 10.5,
                            fontWeight: 800,
                            padding: "2px 8px",
                            borderRadius: 6,
                          }}
                        >
                          {L(sch.cost)}
                        </span>
                      </div>
                      <div style={{ fontSize: 12, color: C.inkSoft }}>
                        <b>{lang === "te" ? "ఎవరికి" : lang === "hi" ? "लक्ष्य पशु" : "Target"}:</b> {L(sch.target)} · <b>{t("upcoming_vaccine")}:</b> {L(sch.timing)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Green Fodder & Nutrition Advisory */}
              <div
                style={{
                  background: "#f0fdf4",
                  border: "1.5px solid #86efac",
                  borderRadius: 16,
                  padding: 18,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
                  <div style={{ fontWeight: 800, fontSize: 15, color: "#14532d" }}>
                    🌱 {t("fodder_nutrition")}
                  </div>
                  <SpeakButton
                    text={
                      lang === "te"
                        ? "పాడి పశువులకు అధిక పాల దిగుబడి మరియు వెన్న శాతానికి రోజుకు 25 నుండి 30 కేజీల సూపర్ నేపియర్ పచ్చిగడ్డి, 5 కేజీల ఎండుగడ్డి మరియు 50 గ్రాముల ఖనిజ లవణాల మిశ్రమం అందించండి. అజొల్లా చెరువు వల్ల దాణా ఖర్చు 25 శాతం తగ్గుతుంది."
                        : lang === "hi"
                        ? "दुधारू पशुओं में अधिक दूध व फैट हेतु प्रतिदिन 25 से 30 किलो नेपियर हरा चारा, 5 किलो सूखा चारा व 50 ग्राम खनिज मिश्रण दें। अजोला खिलाने से दाने का खर्च 25 प्रतिशत कम होता है।"
                        : "For optimal milk yield and fat content, provide 25 to 30 kg Super Napier green fodder, 5 kg dry straw, and 50 grams Mineral Mixture daily. Azolla reduces feed cost by 25 percent."
                    }
                    lang={lang}
                    id="cattle-fodder-audio"
                    compact
                  />
                </div>
                <div style={{ fontSize: 13, color: "#166534", lineHeight: 1.5 }}>
                  {lang === "te"
                    ? "పాడి పశువులకు అధిక పాల దిగుబడి మరియు వెన్న శాతానికి రోజుకు 25-30 కేజీల సూపర్ నేపియర్/గిని పచ్చిగడ్డి, 5 కేజీల ఎండుగడ్డి మరియు 50 గ్రాముల ఖనిజ లవణాల మిశ్రమం (Mineral Mixture) అందించండి. అజొల్లా (Azolla) చెరువు ఏర్పాటు చేయడం వల్ల దాణా ఖర్చు 25% తగ్గుతుంది."
                    : lang === "hi"
                    ? "दुधारू पशुओं में अधिक दूध व फैट हेतु प्रतिदिन 25-30 किलो नेपियर हरा चारा, 5 किलो सूखा चारा व 50 ग्राम खनिज मिश्रण दें। अजोला (Azolla) की क्यारी बनाकर खिलाने से दाने का खर्च 25% कम होता है।"
                    : "For optimal milk yield & fat content, provide 25–30 kg Super Napier green fodder, 5 kg dry straw, and 50g Mineral Mixture daily. Cultivating Azolla in shade beds reduces commercial concentrate feed cost by 25%."}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 2: BUY & SELL MARKETPLACE (Cattle, Sheep, Poultry)                    */}
          {/* ========================================================================= */}
          {activeTab === "buy_sell" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Marketplace Header & Filter Bar */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                {/* Category Filter Segments */}
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {[
                    { key: "all", label: t("all_categories") || "All" },
                    { key: "cow", label: `🐄 ${t("cat_cow")}` },
                    { key: "sheep", label: `🐑 ${t("cat_sheep")}` },
                    { key: "poultry", label: `🐔 ${t("cat_poultry")}` },
                  ].map((flt) => (
                    <button
                      key={flt.key}
                      onClick={() => setMarketFilter(flt.key)}
                      style={{
                        padding: "8px 12px",
                        minHeight: 40,
                        borderRadius: 8,
                        border: `1px solid ${marketFilter === flt.key ? C.primary : C.border}`,
                        background: marketFilter === flt.key ? C.primary : "#fff",
                        color: marketFilter === flt.key ? "#fff" : C.ink,
                        fontSize: 12.5,
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      {flt.label}
                    </button>
                  ))}
                </div>

                {/* Sell My Cattle Button */}
                <button
                  onClick={() => setShowPostModal(true)}
                  style={{
                    background: C.primary,
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "10px 16px",
                    minHeight: 44,
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <Plus size={16} />
                  <span>{t("post_cattle_ad")}</span>
                </button>
              </div>

              {/* Listings Grid or Empty State */}
              {filteredListings.length === 0 ? (
                <div
                  style={{
                    background: "#fff",
                    border: `1px solid ${C.border}`,
                    borderRadius: 14,
                    padding: 28,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: 15, color: C.ink, marginBottom: 6 }}>
                    {lang === "te" ? "ఈ వర్గంలో పశువులు లేవు" : lang === "hi" ? "इस श्रेणी में कोई पशु उपलब्ध नहीं है" : "No Listings in This Category"}
                  </div>
                  <button
                    type="button"
                    onClick={() => setMarketFilter("all")}
                    style={{
                      background: C.primary,
                      color: "#fff",
                      border: "none",
                      borderRadius: 8,
                      padding: "10px 18px",
                      minHeight: 44,
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {lang === "te" ? "అన్ని పశువులను చూపు" : lang === "hi" ? "सभी पशु देखें" : "Show All Livestock"}
                  </button>
                </div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
                  {filteredListings.map((listing) => (
                  <div
                    key={listing.id}
                    style={{
                      background: "#fff",
                      border: `1px solid ${C.border}`,
                      borderRadius: 16,
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                    }}
                  >
                    <div style={{ height: 170, position: "relative", overflow: "hidden", background: "#f3f4f6" }}>
                      <img
                        src={listing.image}
                        alt={L(listing.title)}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: 10,
                          left: 10,
                          background: "rgba(0,0,0,0.65)",
                          color: "#fff",
                          padding: "3px 8px",
                          borderRadius: 6,
                          fontSize: 11,
                          fontWeight: 700,
                        }}
                      >
                        {L(listing.breed)}
                      </div>
                      {listing.healthCertified && (
                        <div
                          style={{
                            position: "absolute",
                            top: 10,
                            right: 10,
                            background: "#dcfce7",
                            color: "#15803d",
                            padding: "3px 8px",
                            borderRadius: 6,
                            fontSize: 10.5,
                            fontWeight: 800,
                          }}
                        >
                          ✓ {lang === "te" ? "ఆరోగ్య ధృవీకరణ" : lang === "hi" ? "स्वास्थ्य प्रमाणित" : "Health Certified"}
                        </div>
                      )}
                    </div>

                    <div style={{ padding: 14, flex: 1, display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                        <h4 style={{ fontSize: 15, fontWeight: 800, color: C.ink, margin: 0 }}>
                          {L(listing.title)}
                        </h4>
                      </div>

                      <div style={{ fontSize: 18, fontWeight: 800, color: C.primary, marginBottom: 8 }}>
                        ₹{listing.price.toLocaleString("en-IN")}
                      </div>

                      <div style={{ fontSize: 12, color: C.inkSoft, display: "flex", flexDirection: "column", gap: 3, marginBottom: 10 }}>
                        <div><b>{t("age_label")}:</b> {L(listing.age)}</div>
                        {listing.milkYield && (
                          <div><b>{t("milk_yield_label")}:</b> {L(listing.milkYield)}</div>
                        )}
                        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                          <MapPin size={12} />
                          <span>{L(listing.location)} · {listing.distanceKm} km {t("dealer_distance")}</span>
                        </div>
                      </div>

                      <div style={{ fontSize: 12, color: C.ink, background: C.paper, padding: 8, borderRadius: 8, marginBottom: 12 }}>
                        {L(listing.description)}
                      </div>

                      <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                        <div style={{ fontSize: 11.5, color: C.inkSoft }}>
                          <b>{t("seller_phone")}:</b><br />{L(listing.sellerName)}
                        </div>
                        <a
                          href={`tel:${listing.sellerPhone}`}
                          style={{
                            background: C.primary,
                            color: "#fff",
                            border: "none",
                            borderRadius: 8,
                            padding: "8px 14px",
                            fontSize: 12.5,
                            fontWeight: 700,
                            textDecoration: "none",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                          }}
                        >
                          <Phone size={13} />
                          <span>{t("call_seller")}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              )}
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 3: SUGGESTIONS FOR BUYING & BREED GUIDES (FOR "MAYBE IN FUTURE")      */}
          {/* ========================================================================= */}
          {activeTab === "suggestions" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {/* Guidance Banner */}
              <div
                style={{
                  background: "#fffbeb",
                  border: "1.5px solid #fde68a",
                  borderRadius: 14,
                  padding: 16,
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 14.5, color: "#92400e", marginBottom: 4 }}>
                  💡 {lang === "te" ? "భవిష్యత్ పశువుల కొనుగోలు ప్లానింగ్ & గైడ్" : lang === "hi" ? "पशु खरीदने की योजना एवं नस्ल चयन सलाह" : "Livestock Purchasing Advisory & Starter Guide"}
                </div>
                <div style={{ fontSize: 12.5, color: "#b45309", lineHeight: 1.4 }}>
                  {lang === "te"
                    ? "స్థానిక వాతావరణం, తక్కువ ఖర్చుతో అధిక పాల/మాంసం దిగుబడినిచ్చే ఉత్తమ దేశవాళీ జాతులను ఎంచుకోండి. ప్రభుత్వం నుండి లభించే 50% వరకు రాయితీలతో సులభంగా ప్రారంభించండి."
                    : lang === "hi"
                    ? "कम लागत में अधिक दुग्ध व मांस उत्पादन देने वाली उन्नत देशी नस्लों का चयन करें। सरकारी अनुदान के साथ आसानी से डेयरी या बकरी पालन शुरू करें।"
                    : "Select climate-hardy high-yielding indigenous breeds. Leverage 50% government subsidies for initial capital shed & animal purchase."}
                </div>
              </div>

              {/* Recommended Breeds Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
                {BREED_SUGGESTIONS.map((breed) => (
                  <div
                    key={breed.id}
                    style={{
                      background: "#fff",
                      border: `1px solid ${C.border}`,
                      borderRadius: 16,
                      overflow: "hidden",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <img
                      src={breed.image}
                      alt={L(breed.name)}
                      style={{ width: "100%", height: 160, objectFit: "cover" }}
                    />
                    <div style={{ padding: 16, flex: 1, display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
                        <h4 style={{ fontSize: 16, fontWeight: 800, color: C.ink, margin: 0 }}>
                          {L(breed.name)}
                        </h4>
                        <SpeakButton
                          text={`${L(breed.name)}. ${L(breed.averageYield)}. ${L(breed.subsidiesApplicable)}`}
                          lang={lang}
                          id={`breed-${breed.id}`}
                          compact
                        />
                      </div>

                      <div style={{ background: C.paper, padding: 10, borderRadius: 10, fontSize: 12.5, marginBottom: 12 }}>
                        <div style={{ marginBottom: 3 }}>
                          <b>{t("milk_yield_label") || "Average Yield"}:</b> {L(breed.averageYield)}
                        </div>
                        <div style={{ marginBottom: 3 }}>
                          <b>{lang === "te" ? "అంచనా కొనుగోలు ఖర్చు" : lang === "hi" ? "अनुमानित खरीद लागत" : "Estimated Purchase Cost"}:</b> {L(breed.estimatedCost)}
                        </div>
                        <div style={{ color: "#15803d", fontWeight: 700 }}>
                          <b>{lang === "te" ? "నెలవారీ అంచనా లాభం" : lang === "hi" ? "अनुमानित मासिक लाभ" : "Estimated Monthly Profit"}:</b> {L(breed.monthlyProfit)}
                        </div>
                      </div>

                      <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 12 }}>
                        <b>{lang === "te" ? "దాణా అవసరం" : lang === "hi" ? "चारा आवश्यकता" : "Feed"}:</b> {L(breed.feedRequirement)}
                      </div>

                      <div style={{ background: "#f0fdf4", padding: 8, borderRadius: 8, fontSize: 11.5, color: "#166534", marginBottom: 12 }}>
                        🏛️ <b>{lang === "te" ? "ప్రభుత్వ సబ్సిడీ" : lang === "hi" ? "सरकारी सब्सिडी" : "Subsidy"}:</b> {L(breed.subsidiesApplicable)}
                      </div>

                      <div style={{ marginTop: "auto" }}>
                        <button
                          onClick={() => {
                            setMarketFilter(breed.category);
                            setActiveTab("buy_sell");
                          }}
                          style={{
                            width: "100%",
                            background: C.primary,
                            color: "#fff",
                            border: "none",
                            borderRadius: 10,
                            padding: "10px",
                            fontSize: 13,
                            fontWeight: 700,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 6,
                          }}
                        >
                          <span>{t("buy_cattle")}</span>
                          <ChevronRight size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 4: GOVERNMENT SUBSIDIES & LIVESTOCK FINANCING                         */}
          {/* ========================================================================= */}
          {activeTab === "subsidies" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <Building2 size={18} color={C.primary} />
                <h3 style={{ fontSize: 16, fontWeight: 800, color: C.ink, margin: 0 }}>
                  {t("livestock_subsidies_title")}
                </h3>
              </div>

              {LIVESTOCK_SCHEMES.map((sch) => (
                <div
                  key={sch.id}
                  style={{
                    background: "#fff",
                    border: `1.5px solid ${C.border}`,
                    borderRadius: 14,
                    padding: 16,
                    boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                    <div style={{ fontWeight: 800, fontSize: 15, color: C.ink }}>
                      {L(sch.title)}
                    </div>
                    <span
                      style={{
                        background: C.leafLight,
                        color: C.primary,
                        fontSize: 11,
                        fontWeight: 800,
                        padding: "3px 8px",
                        borderRadius: 6,
                      }}
                    >
                      {sch.subsidyRate}
                    </span>
                  </div>

                  <div style={{ fontSize: 13, color: C.inkSoft, lineHeight: 1.5, marginBottom: 12 }}>
                    {L(sch.benefit)}
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <a
                      href={sch.officialPortal}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        background: C.primary,
                        color: "#fff",
                        padding: "8px 14px",
                        borderRadius: 8,
                        fontSize: 12.5,
                        fontWeight: 700,
                        textDecoration: "none",
                      }}
                    >
                      <ExternalLink size={14} />
                      <span>{t("apply_subsidy_loan")}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 5: DAIRY MILK YIELD TRACKER (For Cattle Owners)                       */}
          {/* ========================================================================= */}
          {activeTab === "tracker" && (() => {
            const latest = milkRecords[0] || { morning: 8, evening: 7, fat: 7.2 };
            const totalToday = Number((latest.morning + latest.evening).toFixed(1));
            const estRatePerLiter = Math.round(38 + latest.fat * 3.5);
            const dailyIncome = Math.round(totalToday * estRatePerLiter);
            const monthlyProjected = dailyIncome * 30;
            return (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Dairy Revenue & Fat Rate Estimator */}
              <div
                style={{
                  background: C.primary,
                  color: "#fff",
                  border: `1px solid ${C.primary2}`,
                  borderRadius: 14,
                  padding: "14px 18px",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))",
                  gap: 12,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                <div>
                  <div style={{ fontSize: 11, opacity: 0.8, textTransform: "uppercase", fontWeight: 700 }}>
                    {lang === "te" ? "రోజువారీ పాల దిగుబడి" : lang === "hi" ? "दैनिक दूध उत्पादन" : "Latest Daily Yield"}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 800, marginTop: 2 }}>{totalToday} {lang === "te" ? "లీ" : lang === "hi" ? "ली" : "L"}</div>
                  <div style={{ fontSize: 11.5, opacity: 0.85 }}>{latest.fat}% {lang === "te" ? "వెన్న" : lang === "hi" ? "फैट" : "Fat"} · ₹{estRatePerLiter}/L</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, opacity: 0.8, textTransform: "uppercase", fontWeight: 700 }}>
                    {lang === "te" ? "రోజువారీ ఆదాయం" : lang === "hi" ? "दैनिक दूध आय" : "Est. Daily Income"}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#FDE047", marginTop: 2 }}>
                    ₹{dailyIncome.toLocaleString("en-IN")}
                  </div>
                  <div style={{ fontSize: 11.5, opacity: 0.85 }}>
                    {lang === "te" ? "సొసైటీ / డెయిరీ రేటు" : lang === "hi" ? "डेयरी संग्रह दर" : "Dairy fat-linked rate"}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 11, opacity: 0.8, textTransform: "uppercase", fontWeight: 700 }}>
                    {lang === "te" ? "30 రోజుల అంచనా ఆదాయం" : lang === "hi" ? "30 दिन की अनुमानित आय" : "30-Day Est. Revenue"}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#86EFAC", marginTop: 2 }}>
                    ₹{monthlyProjected.toLocaleString("en-IN")}
                  </div>
                  <div style={{ fontSize: 11.5, opacity: 0.85 }}>
                    {lang === "te" ? "నెలవారీ స్థూల రాబడి" : lang === "hi" ? "मासिक सकल आय" : "Gross monthly projection"}
                  </div>
                </div>
              </div>

              {/* Milk Log Form */}
              <div
                style={{
                  background: "#fff",
                  border: `1px solid ${C.border}`,
                  borderRadius: 16,
                  padding: 18,
                  boxShadow: "0 1px 3px rgba(20,61,43,0.05)",
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 15, color: C.ink, marginBottom: 12 }}>
                  🥛 {t("daily_milk_tracker")}
                </div>

                <form onSubmit={handleLogMilk} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, alignItems: "flex-end" }}>
                  <div>
                    <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
                      {t("morning_yield")}:
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      value={newMorningYield}
                      onChange={(e) => setNewMorningYield(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px 10px",
                        minHeight: 44,
                        borderRadius: 8,
                        border: `1px solid ${C.border}`,
                        fontSize: 14,
                        boxSizing: "border-box",
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
                      {t("evening_yield")}:
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      value={newEveningYield}
                      onChange={(e) => setNewEveningYield(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px 10px",
                        minHeight: 44,
                        borderRadius: 8,
                        border: `1px solid ${C.border}`,
                        fontSize: 14,
                        boxSizing: "border-box",
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
                      {t("fat_percentage")}:
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={newFat}
                      onChange={(e) => setNewFat(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px 10px",
                        minHeight: 44,
                        borderRadius: 8,
                        border: `1px solid ${C.border}`,
                        fontSize: 14,
                        boxSizing: "border-box",
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    style={{
                      background: C.primary,
                      color: "#fff",
                      border: "none",
                      borderRadius: 8,
                      padding: "10px 16px",
                      minHeight: 44,
                      fontSize: 13.5,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {t("log_yield_btn")}
                  </button>
                </form>
              </div>

              {/* Recent Milk Log Table */}
              <div
                style={{
                  background: "#fff",
                  border: `1px solid ${C.border}`,
                  borderRadius: 16,
                  padding: 16,
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 14, color: C.ink, marginBottom: 10 }}>
                  {lang === "te" ? "ఇటీవలి పాల దిగుబడి రికార్డులు:" : lang === "hi" ? "हालिया दूध उत्पादन रिकॉर्ड:" : "Recent Yield Records:"}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {milkRecords.map((rec, i) => {
                    const rowTotal = Number((rec.morning + rec.evening).toFixed(1));
                    const rowRate = Math.round(38 + rec.fat * 3.5);
                    const dateLabel =
                      rec.date === "Today" ? (lang === "te" ? "ఈ రోజు" : lang === "hi" ? "आज" : "Today") :
                      rec.date === "Yesterday" ? (lang === "te" ? "నిన్న" : lang === "hi" ? "कल" : "Yesterday") :
                      rec.date === "2 days ago" ? (lang === "te" ? "2 రోజుల క్రితం" : lang === "hi" ? "2 दिन पहले" : "2 days ago") :
                      rec.date;
                    return (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 8,
                        padding: "10px 12px",
                        borderRadius: 8,
                        background: C.paper,
                        border: `1px solid ${C.border}`,
                        fontSize: 13,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      <span style={{ fontWeight: 700 }}>{dateLabel}</span>
                      <span>{lang === "te" ? "ఉ" : lang === "hi" ? "सुबह" : "AM"}: {rec.morning}L · {lang === "te" ? "సా" : lang === "hi" ? "शाम" : "PM"}: {rec.evening}L</span>
                      <span>{lang === "te" ? "మొత్తం" : lang === "hi" ? "कुल" : "Total"}: <b>{rowTotal} L</b></span>
                      <span style={{ color: C.primary, fontWeight: 700 }}>{lang === "te" ? "వెన్న" : lang === "hi" ? "फैट" : "Fat"}: {rec.fat}%</span>
                      <span style={{ color: "#15803D", fontWeight: 800 }}>≈ ₹{(rowTotal * rowRate).toLocaleString("en-IN")}</span>
                    </div>
                    );
                  })}
                </div>
              </div>
            </div>
            );
          })()}
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: POST CATTLE LISTING FOR SALE                                       */}
      {/* ========================================================================= */}
      {showPostModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
            zIndex: 1000,
          }}
          onClick={() => setShowPostModal(false)}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 18,
              maxWidth: 520,
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              padding: 24,
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: C.ink, margin: 0 }}>
                {t("post_cattle_ad")}
              </h3>
              <button
                onClick={() => setShowPostModal(false)}
                style={{ background: "none", border: "none", cursor: "pointer" }}
              >
                <X size={20} color={C.inkSoft} />
              </button>
            </div>

            <form onSubmit={handleCreateListing} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
                  {lang === "te" ? "ప్రకటన పేరు (ఉదా: గిర్ ఆవు 2వ ఈత):" : lang === "hi" ? "पशु का नाम/शीर्षक (उदा: गिर गाय दूसरा ब्यात):" : "Listing Title (e.g. Gir Milch Cow 2nd Calving):"}
                </label>
                <input
                  type="text"
                  required
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    borderRadius: 8,
                    border: `1px solid ${C.border}`,
                    fontSize: 13,
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
                    {lang === "te" ? "రకం:" : lang === "hi" ? "श्रेणी:" : "Category:"}
                  </label>
                  <select
                    value={newPost.category}
                    onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "9px 10px",
                      borderRadius: 8,
                      border: `1px solid ${C.border}`,
                      fontSize: 13,
                      boxSizing: "border-box",
                    }}
                  >
                    <option value="cow">{t("cat_cow")}</option>
                    <option value="sheep">{t("cat_sheep")}</option>
                    <option value="poultry">{t("cat_poultry")}</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
                    {t("price")} (₹):
                  </label>
                  <input
                    type="number"
                    required
                    value={newPost.price}
                    onChange={(e) => setNewPost({ ...newPost, price: e.target.value })}
                    placeholder={lang === "te" ? "ఉదా: 65000" : lang === "hi" ? "उदा: 65000" : "e.g. 65000"}
                    style={{
                      width: "100%",
                      padding: "9px 12px",
                      borderRadius: 8,
                      border: `1px solid ${C.border}`,
                      fontSize: 13,
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
                    {t("breed_label")}:
                  </label>
                  <input
                    type="text"
                    value={newPost.breed}
                    onChange={(e) => setNewPost({ ...newPost, breed: e.target.value })}
                    placeholder={lang === "te" ? "ఉదా: గిర్ / ముర్రా / నెల్లూరు" : lang === "hi" ? "उदा: गिर / मुर्रा / देसी" : "e.g. Gir / Murrah / Nellore"}
                    style={{
                      width: "100%",
                      padding: "9px 12px",
                      borderRadius: 8,
                      border: `1px solid ${C.border}`,
                      fontSize: 13,
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
                    {t("seller_phone")}:
                  </label>
                  <input
                    type="tel"
                    required
                    value={newPost.phone}
                    onChange={(e) => setNewPost({ ...newPost, phone: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "9px 12px",
                      borderRadius: 8,
                      border: `1px solid ${C.border}`,
                      fontSize: 13,
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
                  {t("location")}:
                </label>
                <input
                  type="text"
                  value={newPost.location}
                  onChange={(e) => setNewPost({ ...newPost, location: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    borderRadius: 8,
                    border: `1px solid ${C.border}`,
                    fontSize: 13,
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
                  {lang === "te" ? "వివరాలు & ఆరోగ్య సమాచారం:" : lang === "hi" ? "विवरण एवं स्वास्थ्य जानकारी:" : "Description & Health Notes:"}
                </label>
                <textarea
                  rows={2}
                  value={newPost.description}
                  onChange={(e) => setNewPost({ ...newPost, description: e.target.value })}
                  placeholder={lang === "te" ? "టీకాలు వేశారు, రోజువారీ పాల దిగుబడి..." : lang === "hi" ? "टीकाकरण, दैनिक दूध उत्पादन विवरण..." : "Vaccinated, gentle, milk yield details..."}
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    borderRadius: 8,
                    border: `1px solid ${C.border}`,
                    fontSize: 13,
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  background: C.primary,
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "12px",
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: "pointer",
                  marginTop: 6,
                }}
              >
                {t("post_cattle_ad")}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
