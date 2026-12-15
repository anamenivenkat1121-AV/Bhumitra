/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  FlaskConical,
  ShoppingBag,
  Truck,
  Phone,
  CheckCircle2,
  Clock,
  Sparkles,
  Search,
  Package,
  MapPin,
  ChevronRight,
  ShieldAlert,
  ListOrdered,
  Tag,
  ArrowLeft,
  Navigation,
  Loader2,
  Star,
  Check,
  X,
  FileText,
  AlertCircle,
  HelpCircle,
  TrendingUp,
  RefreshCw,
} from "lucide-react";
import { C } from "../data";
import { useT, useLang } from "../translations";
import { FERTILIZER_CATALOG, FertilizerItem } from "../data/fertilizersData";
import { getPreciseLocation } from "../utils/geolocation";
import { SpeakButton } from "./SpeakButton";
import { FEATURE_IMAGES } from "../data/visualAssets";

interface FertilizerHubProps {
  onBack?: () => void;
  profile?: any;
  notify?: (msg: string) => void;
  pushNotification?: (text: string, kind?: string) => void;
}

interface OrderItem {
  id: string;
  fertilizerId: string;
  fertilizerName: string;
  brand: string;
  image: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  deliveryOption: "standard" | "express" | "pickup";
  deliveryAddress: string;
  contactPhone: string;
  paymentMethod: "cod" | "kcc" | "upi";
  orderDate: string;
  estimatedDeliveryDate: string;
  status: "confirmed" | "dispatched" | "out_for_delivery" | "delivered";
  shopName: string;
  dealerPhone: string;
}

export function FertilizerHubSection({ onBack, profile, notify, pushNotification }: FertilizerHubProps) {
  const t = useT();
  const { lang } = useLang();

  // Active Tab: "advisor" | "store" | "orders"
  const [activeTab, setActiveTab] = useState<"advisor" | "store" | "orders">("advisor");

  // Filter in Store
  const [storeCategory, setStoreCategory] = useState<"all" | "chemical" | "organic">("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Orders State (loaded from localStorage or defaults)
  const [orders, setOrders] = useState<OrderItem[]>(() => {
    try {
      const saved = localStorage.getItem("bhm_fertilizer_orders");
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: "BHM-FRT-84192",
        fertilizerId: "fert_urea",
        fertilizerName: "Neem Coated Urea (46% Nitrogen)",
        brand: "IFFCO",
        image: FERTILIZER_CATALOG[0].image,
        quantity: 2,
        unitPrice: 266.5,
        totalAmount: 533,
        deliveryOption: "standard",
        deliveryAddress: profile?.location || t("hero_location_default"),
        contactPhone: profile?.phone || "+91 98480 22315",
        paymentMethod: "cod",
        orderDate: "Yesterday",
        estimatedDeliveryDate: "Tomorrow by 5:00 PM",
        status: "out_for_delivery",
        shopName: "Sri Lakshmi Venkateshwara Agro Agencies",
        dealerPhone: "+91 98480 12345",
      },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem("bhm_fertilizer_orders", JSON.stringify(orders));
    } catch {}
  }, [orders]);

  // Advisor State
  const [selectedCrop, setSelectedCrop] = useState(
    profile?.crops?.[0]?.toLowerCase() || "cotton"
  );

  // Sync selectedCrop when profile.crops is updated
  useEffect(() => {
    if (profile?.crops?.[0]) {
      setSelectedCrop(profile.crops[0].toLowerCase());
    }
  }, [profile?.crops]);

  const [selectedSoil, setSelectedSoil] = useState("soil_black");
  const [selectedStage, setSelectedStage] = useState("stage_vegetative");
  const [customQuestion, setCustomQuestion] = useState("");
  const [advisorLoading, setAdvisorLoading] = useState(false);
  const [recommendedItems, setRecommendedItems] = useState<FertilizerItem[]>([
    FERTILIZER_CATALOG[0], // Urea (Chemical)
    FERTILIZER_CATALOG[1], // DAP (Chemical)
    FERTILIZER_CATALOG[2], // Vermicompost (Organic)
    FERTILIZER_CATALOG[3], // Bio Liquid (Organic)
  ]);
  const [advisorAnalysisText, setAdvisorAnalysisText] = useState<string>("");
  const [advisorError, setAdvisorError] = useState<string | null>(null);

  // Product Detail / Steps Modal
  const [detailModalItem, setDetailModalItem] = useState<FertilizerItem | null>(null);

  // Booking / Order Modal State
  const [bookingItem, setBookingItem] = useState<FertilizerItem | null>(null);
  const [bookingQty, setBookingQty] = useState(2);
  const [bookingDeliveryOpt, setBookingDeliveryOpt] = useState<"standard" | "express" | "pickup">("standard");
  const [bookingAddress, setBookingAddress] = useState(profile?.location || t("hero_location_default"));
  const [bookingPhone, setBookingPhone] = useState(profile?.phone || "+91 90140 22315");
  const [bookingPayMethod, setBookingPayMethod] = useState<"cod" | "kcc" | "upi">("cod");
  const [detectingGps, setDetectingGps] = useState(false);
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [orderConfirmedItem, setOrderConfirmedItem] = useState<OrderItem | null>(null);

  const L = (val: any) => {
    if (!val) return "";
    if (typeof val === "object" && !Array.isArray(val)) {
      return val[lang] || val.en || "";
    }
    return String(val);
  };

  const relDate = (val: string) => {
    if (val === "Today") return lang === "te" ? "ఈ రోజు" : lang === "hi" ? "आज" : "Today";
    if (val === "Yesterday") return lang === "te" ? "నిన్న" : lang === "hi" ? "कल (बीता हुआ)" : "Yesterday";
    if (val === "Tomorrow by 5:00 PM") return lang === "te" ? "రేపు సాయంత్రం 5:00 లోపు" : lang === "hi" ? "कल शाम 5:00 बजे तक" : "Tomorrow by 5:00 PM";
    if (val === "Tomorrow within 24 Hours (Express)") return lang === "te" ? "24 గంటల్లో (ఎక్స్‌ప్రెస్)" : lang === "hi" ? "24 घंटे के भीतर (एक्सप्रेस)" : "Tomorrow within 24 Hours (Express)";
    if (val === "In 2-3 Days (Farm Gate)") return lang === "te" ? "2-3 రోజుల్లో (పొలం వద్దకు)" : lang === "hi" ? "2-3 दिनों में (खेत पर)" : "In 2-3 Days (Farm Gate)";
    return val;
  };

  // Run AI Advisor Query honestly (no silent fake fallback)
  const handleAskAdvisor = async (queryText?: string) => {
    const q = (queryText || customQuestion || "").trim();
    setAdvisorLoading(true);
    setAdvisorError(null);
    setAdvisorAnalysisText("");

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Farmer asks: "${q || `Which fertilizer should I use for ${selectedCrop}?`}". Crop: ${selectedCrop}, Soil: ${selectedSoil}, Stage: ${selectedStage}. Give simple practical advice in everyday farmer language comparing chemical NPK and organic bio-fertilizers with doses per acre, steps, and safety precautions.`,
          lang,
          systemInstruction: `Reply STRICTLY in ${lang === "te" ? "Telugu (తెలుగు)" : lang === "hi" ? "Hindi (हिन्दी)" : "simple Indian English"}. Keep steps numbered 1-2-3 and easy for farmers to understand and listen to.`,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success || !data?.text) {
        setAdvisorError(
          data?.error ||
            (lang === "te"
              ? "AI ఎరువుల సలహాదారు ఇప్పుడు అందుబాటులో లేరు. దయచేసి మళ్లీ ప్రయత్నించండి."
              : lang === "hi"
              ? "AI खाद सलाहकार अभी उपलब्ध नहीं है। कृपया पुनः प्रयास करें।"
              : "AI fertilizer advisor is currently unavailable. Please retry.")
        );
      } else {
        setAdvisorAnalysisText(data.text);
      }
    } catch {
      setAdvisorError(
        lang === "te"
          ? "నెట్‌వర్క్ కనెక్షన్ లోపం. దయచేసి మళ్లీ ప్రయత్నించండి."
          : lang === "hi"
          ? "नेटवर्क कनेक्शन में समस्या है। कृपया पुनः प्रयास करें।"
          : "Network error reaching AI advisor. Please try again."
      );
    } finally {
      const matched = FERTILIZER_CATALOG.filter(
        (item) => item.suitableCrops.includes(selectedCrop) || item.suitableCrops.includes("all")
      );
      setRecommendedItems(matched.length > 0 ? matched : FERTILIZER_CATALOG);
      setAdvisorLoading(false);
    }
  };

  const handleAutoDetectLocation = async () => {
    setDetectingGps(true);
    try {
      const loc = await getPreciseLocation();
      setBookingAddress(loc.formatted);
      notify?.(`${t("precise_location_detected")}: ${loc.formatted}`);
    } catch {
      notify?.(
        lang === "te"
          ? "స్థానం గుర్తించబడలేదు. దయచేసి పొలం చిరునామాను నమోదు చేయండి."
          : lang === "hi"
          ? "लोकेशन नहीं मिल सकी। कृपया खेत का पता स्वयं लिखें।"
          : "Location detection failed. Please enter farm address manually."
      );
    } finally {
      setDetectingGps(false);
    }
  };

  const handleOpenBooking = (item: FertilizerItem) => {
    setBookingItem(item);
    setBookingQty(item.category === "organic" && item.price < 400 ? 2 : 1);
    setBookingDeliveryOpt("standard");
    setBookingAddress(profile?.location || t("hero_location_default"));
    setBookingPhone(profile?.phone || "+91 90140 22315");
    setBookingPayMethod("cod");
    setOrderConfirmedItem(null);
  };

  const handleConfirmOrder = () => {
    if (!bookingItem) return;
    setOrderSubmitting(true);

    setTimeout(() => {
      const orderId = `BHM-FRT-${Math.floor(10000 + Math.random() * 90000)}`;
      const deliveryFee = bookingDeliveryOpt === "express" ? 99 : 0;
      const totalAmount = bookingItem.price * bookingQty + deliveryFee;

      const newOrder: OrderItem = {
        id: orderId,
        fertilizerId: bookingItem.id,
        fertilizerName: L(bookingItem.name),
        brand: bookingItem.brand,
        image: bookingItem.image,
        quantity: bookingQty,
        unitPrice: bookingItem.price,
        totalAmount,
        deliveryOption: bookingDeliveryOpt,
        deliveryAddress: bookingAddress,
        contactPhone: bookingPhone,
        paymentMethod: bookingPayMethod,
        orderDate: "Today",
        estimatedDeliveryDate:
          bookingDeliveryOpt === "express"
            ? "Tomorrow within 24 Hours (Express)"
            : "In 2-3 Days (Farm Gate)",
        status: "confirmed",
        shopName: L(bookingItem.shop.name),
        dealerPhone: bookingItem.shop.phone,
      };

      setOrders((prev) => [newOrder, ...prev]);
      setOrderConfirmedItem(newOrder);
      setOrderSubmitting(false);

      if (pushNotification) {
        pushNotification(
          `🚚 ${t("order_success")} (${newOrder.id}) - ${bookingQty}x ${L(bookingItem.name)} ${t("free_delivery_badge")}`,
          "booking"
        );
      }
      notify?.(t("order_success"));
    }, 1200);
  };

  // Filter store items
  const filteredStoreItems = FERTILIZER_CATALOG.filter((item) => {
    if (storeCategory !== "all" && item.category !== storeCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const nameMatch = L(item.name).toLowerCase().includes(q);
      const brandMatch = item.brand.toLowerCase().includes(q);
      const shopMatch = L(item.shop.name).toLowerCase().includes(q);
      return nameMatch || brandMatch || shopMatch;
    }
    return true;
  });

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "16px 20px 80px" }}>
      {/* Top Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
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
              <FlaskConical size={22} color={C.accent} />
              {t("title_fertilizer_hub")}
            </h1>
            <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 2 }}>
              {t("recommended_shops")} · {t("amazon_delivery_badge")}
            </div>
          </div>
        </div>

        {/* Orders Count Button */}
        <button
          onClick={() => setActiveTab("orders")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: activeTab === "orders" ? C.primary : "#fff",
            color: activeTab === "orders" ? "#fff" : C.primary,
            border: `1.5px solid ${C.primary}`,
            borderRadius: 10,
            padding: "8px 14px",
            minHeight: 44,
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <Truck size={16} />
          <span>{t("tab_orders")}</span>
          <span
            style={{
              background: activeTab === "orders" ? "#fff" : C.accent,
              color: activeTab === "orders" ? C.primary : "#fff",
              borderRadius: 6,
              padding: "2px 7px",
              fontSize: 11.5,
              fontWeight: 800,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {orders.length}
          </span>
        </button>
      </div>

      {/* Main Feature Segmented Tabs */}
      <div
        style={{
          display: "flex",
          gap: 6,
          background: "#ECE9DF",
          border: `1px solid ${C.border}`,
          padding: 5,
          borderRadius: 12,
          marginBottom: 20,
        }}
      >
        <button
          type="button"
          onClick={() => setActiveTab("advisor")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            padding: "10px 12px",
            minHeight: 44,
            borderRadius: 8,
            border: activeTab === "advisor" ? `1px solid ${C.border}` : "1px solid transparent",
            fontSize: 13.5,
            fontWeight: activeTab === "advisor" ? 800 : 600,
            cursor: "pointer",
            background: activeTab === "advisor" ? "#fff" : "transparent",
            color: activeTab === "advisor" ? C.primary : C.inkSoft,
            transition: "all 0.15s ease",
          }}
        >
          <HelpCircle size={17} color={activeTab === "advisor" ? C.primary : C.inkSoft} />
          {t("tab_advisor")}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("store")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            padding: "10px 12px",
            minHeight: 44,
            borderRadius: 8,
            border: activeTab === "store" ? `1px solid ${C.border}` : "1px solid transparent",
            fontSize: 13.5,
            fontWeight: activeTab === "store" ? 800 : 600,
            cursor: "pointer",
            background: activeTab === "store" ? "#fff" : "transparent",
            color: activeTab === "store" ? C.primary : C.inkSoft,
            transition: "all 0.15s ease",
          }}
        >
          <ShoppingBag size={17} color={activeTab === "store" ? C.primary : C.inkSoft} />
          {t("tab_store")}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("orders")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            padding: "10px 12px",
            minHeight: 44,
            borderRadius: 8,
            border: activeTab === "orders" ? `1px solid ${C.border}` : "1px solid transparent",
            fontSize: 13.5,
            fontWeight: activeTab === "orders" ? 800 : 600,
            cursor: "pointer",
            background: activeTab === "orders" ? "#fff" : "transparent",
            color: activeTab === "orders" ? C.primary : C.inkSoft,
            transition: "all 0.15s ease",
          }}
        >
          <Truck size={17} color={activeTab === "orders" ? C.primary : C.inkSoft} />
          {t("tab_orders")}
        </button>
      </div>

      {/* ======================= TAB 1: WHICH FERTILIZER SHOULD I USE? (AI ADVISOR) ======================= */}
      {activeTab === "advisor" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {/* Main Question & Selector Card */}
          <div
            style={{
              background: "#fff",
              border: `1px solid ${C.border}`,
              borderRadius: 16,
              padding: 20,
              boxShadow: "0 1px 3px rgba(20,61,43,0.05)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <img
                src={FEATURE_IMAGES.fertilizer}
                alt={t("title_fertilizer_hub")}
                style={{ width: 46, height: 46, borderRadius: 12, objectFit: "cover", border: `1px solid ${C.border}`, flexShrink: 0 }}
              />
              <div>
                <div style={{ fontWeight: 800, fontSize: 16, color: C.ink }}>
                  {t("which_fertilizer_question")}
                </div>
                <div style={{ fontSize: 12.5, color: C.inkSoft }}>
                  {t("recommended_for_you")}
                </div>
              </div>
            </div>

            {/* Quick Ask Chips */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 6 }}>
                {t("quick_fertilizer_queries")}:
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {[
                  {
                    en: "Which fertilizer for Cotton?",
                    te: "పత్తికి ఏ ఎరువు వాడాలి?",
                    hi: "कपास के लिए कौन सी खाद?",
                    crop: "cotton",
                  },
                  {
                    en: "Which fertilizer for Paddy?",
                    te: "వరికి ఏ ఎరువు వాడాలి?",
                    hi: "धान के लिए कौन सी खाद?",
                    crop: "paddy",
                  },
                  {
                    en: "Best Organic Fertilizer?",
                    te: "ఉత్తమ సేంద్రీయ ఎరువు ఏది?",
                    hi: "सबसे अच्छी जैविक खाद?",
                    crop: "cotton",
                  },
                  {
                    en: "Urea & DAP dosage?",
                    te: "యూరియా & డి.ఎ.పి మోతాదు?",
                    hi: "यूरिया और डीएपी मात्रा?",
                    crop: "chickpea",
                  },
                ].map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedCrop(chip.crop);
                      setCustomQuestion(L(chip));
                      handleAskAdvisor(L(chip));
                    }}
                    style={{
                      background: C.paper,
                      border: `1px solid ${C.border}`,
                      borderRadius: 8,
                      padding: "8px 12px",
                      minHeight: 40,
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: C.primary,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <span>🌾</span> {L(chip)}
                  </button>
                ))}
              </div>
            </div>

            {/* Crop, Soil & Growth Stage Selectors */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: 12,
                background: C.paper,
                padding: 14,
                borderRadius: 12,
                marginBottom: 14,
              }}
            >
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
                  {t("current_crop")}
                </label>
                <select
                  value={selectedCrop}
                  onChange={(e) => setSelectedCrop(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "9px 10px",
                    borderRadius: 8,
                    border: `1px solid ${C.border}`,
                    fontSize: 13.5,
                    background: "#fff",
                    fontWeight: 600,
                    color: C.ink,
                  }}
                >
                  <option value="cotton">{lang === "te" ? "పత్తి" : lang === "hi" ? "कपास" : "Cotton"}</option>
                  <option value="paddy">{lang === "te" ? "వరి / ధాన్యం" : lang === "hi" ? "धान / चावल" : "Paddy / Rice"}</option>
                  <option value="chickpea">{lang === "te" ? "శనగలు" : lang === "hi" ? "चना" : "Chickpea / Gram"}</option>
                  <option value="chilli">{lang === "te" ? "మిర్చి / మిరప" : lang === "hi" ? "मिर्च" : "Chilli / Mirchi"}</option>
                  <option value="maize">{lang === "te" ? "మొక్కజొన్న" : lang === "hi" ? "मक्का" : "Maize / Corn"}</option>
                  <option value="groundnut">{lang === "te" ? "వేరుశనగ" : lang === "hi" ? "मूंगफली" : "Groundnut"}</option>
                  <option value="vegetables">{lang === "te" ? "కూరగాయలు" : lang === "hi" ? "सब्जियाँ" : "Vegetables"}</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
                  {t("soil_type_select_label") || "Soil Type"}
                </label>
                <select
                  value={selectedSoil}
                  onChange={(e) => setSelectedSoil(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "9px 10px",
                    borderRadius: 8,
                    border: `1px solid ${C.border}`,
                    fontSize: 13.5,
                    background: "#fff",
                    fontWeight: 600,
                    color: C.ink,
                  }}
                >
                  <option value="soil_black">{t("soil_black") || "Black Soil (నల్లరేగడి)"}</option>
                  <option value="soil_red">{t("soil_red") || "Red Soil (ఎర్రనేల)"}</option>
                  <option value="soil_alluvial">{t("soil_alluvial") || "Alluvial Soil (ఒండ్రు నేల)"}</option>
                  <option value="soil_sandy">{t("soil_sandy") || "Sandy Loam (ఇసుక నేల)"}</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
                  {t("growth_stage_label") || "Growth Stage"}
                </label>
                <select
                  value={selectedStage}
                  onChange={(e) => setSelectedStage(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "9px 10px",
                    borderRadius: 8,
                    border: `1px solid ${C.border}`,
                    fontSize: 13.5,
                    background: "#fff",
                    fontWeight: 600,
                    color: C.ink,
                  }}
                >
                  <option value="stage_sowing">{t("stage_sowing") || "Sowing / Basal Stage"}</option>
                  <option value="stage_vegetative">{t("stage_vegetative") || "Vegetative Growth (పిలకల దశ)"}</option>
                  <option value="stage_flowering">{t("stage_flowering") || "Flowering (పూత దశ)"}</option>
                  <option value="stage_fruiting">{t("stage_fruiting") || "Fruiting / Boll Development"}</option>
                </select>
              </div>
            </div>

            {/* Custom Query Input & Ask Button */}
            <div style={{ display: "flex", gap: 8 }}>
              <input
                type="text"
                value={customQuestion}
                onChange={(e) => setCustomQuestion(e.target.value)}
                placeholder={
                  lang === "te"
                    ? "ఉదా: నా పత్తి పంటకు ఏ ఎరువు వేయాలి? ఎంత మోతాదు?"
                    : lang === "hi"
                    ? "उदा: मेरी फसल के लिए कौन सी खाद सबसे अच्छी है?"
                    : "e.g. Which fertilizer for fast growth & higher yield?"
                }
                style={{
                  flex: 1,
                  padding: "12px 14px",
                  borderRadius: 10,
                  border: `1.5px solid ${C.border}`,
                  fontSize: 14,
                  background: "#fff",
                  outline: "none",
                }}
                onKeyDown={(e) => e.key === "Enter" && handleAskAdvisor()}
              />
              <button
                onClick={() => handleAskAdvisor()}
                disabled={advisorLoading}
                style={{
                  background: C.primary,
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "12px 20px",
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: advisorLoading ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  flexShrink: 0,
                }}
              >
                {advisorLoading ? (
                  <>
                    <Loader2 size={16} className="bhm-spin" />
                    <span>{t("thinking_label")}...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    <span>{t("ask_ai_fertilizer_btn")}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Honest AI Advisor Error Box */}
          {advisorError && (
            <div
              style={{
                background: "#FEF2F2",
                border: "1.5px solid #FCA5A5",
                borderRadius: 14,
                padding: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: C.danger, fontWeight: 800, fontSize: 14, marginBottom: 6 }}>
                <AlertCircle size={18} />
                <span>{advisorError}</span>
              </div>
              <div style={{ fontSize: 12.5, color: "#7F1D1D", marginBottom: 10 }}>
                {lang === "te"
                  ? "క్రింద ఉన్న స్థానిక డీలర్ల ఎరువుల జాబితాను మీరు ఎప్పుడైనా చూడవచ్చు లేదా AI ని మళ్లీ అడగవచ్చు."
                  : lang === "hi"
                  ? "आप नीचे दिए गए स्थानीय डीलर खाद कैटलॉग देख सकते हैं या AI से पुनः पूछ सकते हैं।"
                  : "You can still browse the verified local dealer catalog below, or retry the AI advisor."}
              </div>
              <button
                type="button"
                onClick={() => handleAskAdvisor()}
                style={{
                  background: C.danger,
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  padding: "8px 14px",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <RefreshCw size={14} /> {t("retry_btn")}
              </button>
            </div>
          )}

          {/* AI Agronomy Analysis Result Box (if generated) */}
          {advisorAnalysisText && (
            <div
              style={{
                background: "#f0fdf4",
                border: "1.5px solid #86efac",
                borderRadius: 16,
                padding: 18,
                boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <CheckCircle2 size={20} color="#15803d" />
                  <div style={{ fontWeight: 800, fontSize: 15, color: "#14532d" }}>
                    {lang === "te"
                      ? "AI వ్యవసాయ శాస్త్రవేత్త సిఫార్సు & విశ్లేషణ"
                      : lang === "hi"
                      ? "AI कृषि विशेषज्ञ की सिफारिश एवं विश्लेषण"
                      : "AI Agronomist Detailed Analysis & Action Plan"}
                  </div>
                </div>
                <SpeakButton text={advisorAnalysisText} lang={lang} id="fert-advisor-audio" compact />
              </div>
              <div
                style={{
                  fontSize: 13.5,
                  lineHeight: 1.6,
                  color: "#166534",
                  whiteSpace: "pre-wrap",
                }}
              >
                {advisorAnalysisText}
              </div>
            </div>
          )}

          {/* Section: Recommended Fertilizers with Images, Shops, Dealers, Steps, Precautions & Delivery Booking */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div>
                <h2 style={{ fontSize: 17, fontWeight: 800, color: C.ink, margin: 0 }}>
                  {lang === "te"
                    ? "సిఫార్సు చేయబడిన రసాయన & సేంద్రీయ ఎరువులు (డీలర్లు & డెలివరీతో)"
                    : lang === "hi"
                    ? "अनुशंसित रासायनिक व जैविक खाद (डीलर व डिलीवरी सहित)"
                    : "Recommended Chemical & Organic Fertilizers with Dealers & Delivery"}
                </h2>
                <div style={{ fontSize: 12, color: C.inkSoft }}>
                  {t("recommended_shops")} · {t("amazon_delivery_badge")}
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
              {recommendedItems.map((item) => (
                <FertilizerCard
                  key={item.id}
                  item={item}
                  lang={lang}
                  t={t}
                  L={L}
                  onViewDetails={() => setDetailModalItem(item)}
                  onOrder={() => handleOpenBooking(item)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ======================= TAB 2: FERTILIZER STORE & ORDER DELIVERY (AMAZON STYLE) ======================= */}
      {activeTab === "store" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Store Search & Category Filters */}
          <div
            style={{
              background: "#fff",
              border: `1px solid ${C.border}`,
              borderRadius: 14,
              padding: 14,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {/* Search Bar */}
            <div style={{ position: "relative" }}>
              <Search
                size={18}
                color={C.inkSoft}
                style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === "te"
                    ? "ఎరువు పేరు, బ్రాండ్ లేదా డీలర్ దుకాణం పేరు శోధించండి..."
                    : lang === "hi"
                    ? "खाद का नाम, ब्रांड या डीलर की दुकान खोजें..."
                    : "Search Urea, DAP, Vermicompost, IFFCO, or dealer shop..."
                }
                style={{
                  width: "100%",
                  padding: "10px 14px 10px 38px",
                  borderRadius: 10,
                  border: `1px solid ${C.border}`,
                  fontSize: 13.5,
                  background: C.paper,
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  style={{
                    position: "absolute",
                    right: 10,
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: C.inkSoft,
                  }}
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Category Filter Segments */}
            <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
              {[
                { key: "all", label: t("all_categories") || "All Fertilizers" },
                { key: "chemical", label: `🧪 ${t("chemical_tab") || "Chemical Fertilizers"}` },
                { key: "organic", label: `🌱 ${t("organic_tab") || "Organic & Bio-Fertilizers"}` },
              ].map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setStoreCategory(cat.key as any)}
                  style={{
                    flexShrink: 0,
                    padding: "8px 16px",
                    minHeight: 42,
                    borderRadius: 8,
                    border: `1px solid ${storeCategory === cat.key ? C.primary : C.border}`,
                    background: storeCategory === cat.key ? C.primary : "#fff",
                    color: storeCategory === cat.key ? "#fff" : C.ink,
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Farm Gate Delivery Banner */}
          <div
            style={{
              background: C.primary,
              color: "#fff",
              borderRadius: 14,
              border: `1px solid ${C.primary2}`,
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  background: C.accent,
                  borderRadius: 10,
                  width: 44,
                  height: 44,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Truck size={24} color="#fff" />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 14.5 }}>
                  {t("amazon_delivery_badge")} · {t("free_delivery_badge")}
                </div>
                <div style={{ fontSize: 12.5, opacity: 0.9 }}>
                  {lang === "te"
                    ? "మీ పొలం వద్దకే నేరుగా డెలివరీ · డెలివరీ సమయంలో చెల్లింపు (Cash on Delivery)"
                    : lang === "hi"
                    ? "सीधे आपके खेत पर डिलीवरी · डिलीवरी पर नकद भुगतान (COD) सुविधा"
                    : "Direct delivery to your farm gate · Pay on delivery (COD / UPI / KCC)"}
                </div>
              </div>
            </div>
          </div>

          {/* Catalog Grid or Empty Search Reset */}
          {filteredStoreItems.length === 0 ? (
            <div
              style={{
                background: "#fff",
                border: `1px solid ${C.border}`,
                borderRadius: 14,
                padding: 32,
                textAlign: "center",
              }}
            >
              <Package size={40} color={C.inkSoft} style={{ margin: "0 auto 10px" }} />
              <div style={{ fontWeight: 800, fontSize: 15.5, color: C.ink, marginBottom: 4 }}>
                {lang === "te"
                  ? "ఎరువులు కనుగొనబడలేదు"
                  : lang === "hi"
                  ? "कोई उर्वरक नहीं मिला"
                  : "No Matching Fertilizers Found"}
              </div>
              <div style={{ fontSize: 13, color: C.inkSoft, marginBottom: 14 }}>
                {lang === "te"
                  ? "శోధన పదాన్ని మార్చండి లేదా ఫిల్టర్‌లను రీసెట్ చేయండి."
                  : lang === "hi"
                  ? "कृपया खोज शब्द बदलें या फ़िल्टर रीसेट करें।"
                  : "Try clearing your search or switching category filters."}
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setStoreCategory("all");
                }}
                style={{
                  background: C.primary,
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "10px 20px",
                  minHeight: 44,
                  fontSize: 13.5,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {lang === "te" ? "ఫిల్టర్‌లు రీసెట్ చేయండి" : lang === "hi" ? "फ़िल्टर रीसेट करें" : "Reset Filters"}
              </button>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16 }}>
              {filteredStoreItems.map((item) => (
                <FertilizerCard
                  key={item.id}
                  item={item}
                  lang={lang}
                  t={t}
                  L={L}
                  onViewDetails={() => setDetailModalItem(item)}
                  onOrder={() => handleOpenBooking(item)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ======================= TAB 3: MY ORDERS & LIVE DELIVERY TRACKING ======================= */}
      {activeTab === "orders" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <h2 style={{ fontSize: 17, fontWeight: 800, color: C.ink, margin: 0 }}>
              {t("tab_orders")} ({orders.length})
            </h2>
            <button
              onClick={() => setActiveTab("store")}
              style={{
                background: C.leafLight,
                color: C.primary,
                border: "none",
                borderRadius: 8,
                padding: "6px 12px",
                fontSize: 12.5,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              + {t("order_delivery_btn")}
            </button>
          </div>

          {orders.length === 0 ? (
            <div
              style={{
                background: "#fff",
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                padding: 40,
                textAlign: "center",
              }}
            >
              <Package size={48} color={C.inkSoft} style={{ margin: "0 auto 12px" }} />
              <div style={{ fontWeight: 800, fontSize: 16, color: C.ink, marginBottom: 4 }}>
                {lang === "te"
                  ? "ఇంకా ఎలాంటి ఆర్డర్లు లేవు"
                  : lang === "hi"
                  ? "अभी तक कोई ऑर्डर नहीं है"
                  : "No Fertilizer Orders Yet"}
              </div>
              <div style={{ fontSize: 13, color: C.inkSoft, marginBottom: 16 }}>
                {lang === "te"
                  ? "మీ పంటకు అవసరమైన ఎరువులను స్టోర్ నుండి బుక్ చేసుకోండి."
                  : lang === "hi"
                  ? "अपनी फसल के लिए आवश्यक खाद स्टोर से ऑर्डर करें।"
                  : "Explore the store to order fertilizers with farm gate delivery."}
              </div>
              <button
                onClick={() => setActiveTab("store")}
                style={{
                  background: C.primary,
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "10px 20px",
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {t("tab_store")}
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {orders.map((order) => (
                <OrderTrackingCard key={order.id} order={order} lang={lang} t={t} L={L} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ======================= MODAL: STEPS & PRECAUTIONS DETAIL VIEW ======================= */}
      {detailModalItem && (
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
          onClick={() => setDetailModalItem(null)}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 18,
              maxWidth: 580,
              width: "100%",
              maxHeight: "88vh",
              overflowY: "auto",
              padding: 24,
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Close Button */}
            <button
              onClick={() => setDetailModalItem(null)}
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                background: C.sky,
                border: "none",
                borderRadius: 999,
                width: 32,
                height: 32,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <X size={18} color={C.ink} />
            </button>

            {/* Header with Image */}
            <div style={{ display: "flex", gap: 16, marginBottom: 16, alignItems: "center" }}>
              <img
                src={detailModalItem.image}
                alt={L(detailModalItem.name)}
                style={{
                  width: 90,
                  height: 90,
                  objectFit: "cover",
                  borderRadius: 12,
                  border: `1px solid ${C.border}`,
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <span
                  style={{
                    display: "inline-block",
                    padding: "3px 8px",
                    borderRadius: 6,
                    fontSize: 11,
                    fontWeight: 700,
                    marginBottom: 4,
                    background: detailModalItem.category === "chemical" ? "#dbeafe" : "#dcfce7",
                    color: detailModalItem.category === "chemical" ? "#1e40af" : "#15803d",
                  }}
                >
                  {detailModalItem.category === "chemical"
                    ? `🧪 ${t("chemical_tab")}`
                    : `🌱 ${t("organic_tab")}`}
                </span>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: C.ink, margin: "2px 0 4px" }}>
                  {L(detailModalItem.name)}
                </h3>
                <div style={{ fontSize: 12.5, color: C.inkSoft }}>
                  {detailModalItem.brand} · ₹{detailModalItem.price} / {L(detailModalItem.unit)}
                </div>
              </div>
            </div>

            {/* Dosage & Benefits */}
            <div style={{ background: C.paper, padding: 12, borderRadius: 10, marginBottom: 16 }}>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: C.primary, marginBottom: 3 }}>
                📋 {lang === "te" ? "సిఫార్సు మోతాదు" : lang === "hi" ? "अनुशंसित खुराक" : "Recommended Dosage"}:
              </div>
              <div style={{ fontSize: 13, color: C.ink, marginBottom: 8 }}>
                {L(detailModalItem.dosage)}
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: C.primary, marginBottom: 3 }}>
                ✨ {lang === "te" ? "ప్రయోజనాలు" : lang === "hi" ? "मुख्य लाभ" : "Key Benefits"}:
              </div>
              <div style={{ fontSize: 13, color: C.inkSoft }}>
                {L(detailModalItem.benefits)}
              </div>
            </div>

            {/* How to Use in Steps */}
            <div style={{ marginBottom: 18 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                  fontWeight: 800,
                  fontSize: 14.5,
                  color: C.ink,
                  marginBottom: 10,
                  flexWrap: "wrap",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <ListOrdered size={18} color={C.leaf} />
                  <span>{t("how_to_use_steps")}</span>
                </div>
                <SpeakButton
                  text={`${L(detailModalItem.name)}. ${L(detailModalItem.dosage)}. ${(detailModalItem.steps[lang as "en" | "te" | "hi"] || detailModalItem.steps.en).join(". ")}. ${(detailModalItem.precautions[lang as "en" | "te" | "hi"] || detailModalItem.precautions.en).join(". ")}`}
                  lang={lang}
                  id={`fert-modal-${detailModalItem.id}`}
                  compact
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {detailModalItem.steps[lang as "en" | "te" | "hi"]?.map((step: string, idx: number) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "flex-start",
                      background: "#f9fafb",
                      padding: "10px 12px",
                      borderRadius: 10,
                      border: `1px solid ${C.border}`,
                      fontSize: 13,
                      lineHeight: 1.5,
                      color: C.ink,
                    }}
                  >
                    <span
                      style={{
                        background: C.primary,
                        color: "#fff",
                        borderRadius: 999,
                        width: 22,
                        height: 22,
                        fontSize: 11,
                        fontWeight: 800,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Precautions & Safety */}
            <div style={{ marginBottom: 20 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontWeight: 800,
                  fontSize: 14.5,
                  color: "#b91c1c",
                  marginBottom: 10,
                }}
              >
                <ShieldAlert size={18} color="#b91c1c" />
                <span>{t("precautions_title")}</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {detailModalItem.precautions[lang as "en" | "te" | "hi"]?.map((precaution: string, idx: number) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "flex-start",
                      background: "#fef2f2",
                      border: "1px solid #fecaca",
                      padding: "10px 12px",
                      borderRadius: 10,
                      fontSize: 13,
                      lineHeight: 1.5,
                      color: "#991b1b",
                    }}
                  >
                    <AlertCircle size={16} color="#dc2626" style={{ marginTop: 2, flexShrink: 0 }} />
                    <span>{precaution}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shop & Dealer Info */}
            <div
              style={{
                background: C.sky,
                padding: 14,
                borderRadius: 12,
                marginBottom: 18,
                border: `1px solid ${C.border}`,
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 13, color: C.ink, marginBottom: 4 }}>
                🏪 {L(detailModalItem.shop.name)}
              </div>
              <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 8 }}>
                {L(detailModalItem.shop.location)} · {detailModalItem.shop.distanceKm} km {t("dealer_distance")}
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <a
                  href={`tel:${detailModalItem.shop.phone}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    background: "#fff",
                    color: C.primary,
                    border: `1px solid ${C.primary}`,
                    padding: "6px 12px",
                    borderRadius: 8,
                    fontSize: 12.5,
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  <Phone size={14} />
                  <span>{detailModalItem.shop.phone}</span>
                </a>
                <span style={{ fontSize: 11.5, color: C.inkSoft }}>
                  {t("verified_dealer")}
                </span>
              </div>
            </div>

            {/* Order Now Button */}
            <button
              onClick={() => {
                setDetailModalItem(null);
                handleOpenBooking(detailModalItem);
              }}
              style={{
                width: "100%",
                background: C.primary,
                color: "#fff",
                border: "none",
                borderRadius: 12,
                padding: "13px",
                fontSize: 15,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <Truck size={18} />
              <span>{t("order_delivery_btn")}</span>
            </button>
          </div>
        </div>
      )}

      {/* ======================= MODAL: AMAZON-STYLE BOOKING & DELIVERY CHECKOUT ======================= */}
      {bookingItem && (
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
          onClick={() => !orderSubmitting && setBookingItem(null)}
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
            {/* If order confirmed, show confirmation view */}
            {orderConfirmedItem ? (
              <div style={{ textAlign: "center", padding: "10px 0" }}>
                <div
                  style={{
                    background: C.successLight,
                    color: C.success,
                    width: 64,
                    height: 64,
                    borderRadius: 999,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                  }}
                >
                  <CheckCircle2 size={36} />
                </div>

                <h3 style={{ fontSize: 18, fontWeight: 800, color: C.ink, marginBottom: 4 }}>
                  {t("order_success")}
                </h3>
                <div style={{ fontSize: 13, color: C.inkSoft, marginBottom: 16 }}>
                  {t("order_id")}: <b>{orderConfirmedItem.id}</b>
                </div>

                <div
                  style={{
                    background: C.paper,
                    padding: 16,
                    borderRadius: 12,
                    textAlign: "left",
                    marginBottom: 20,
                    fontSize: 13,
                    lineHeight: 1.6,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ color: C.inkSoft }}>{t("f_fertilizer")}:</span>
                    <span style={{ fontWeight: 700 }}>
                      {orderConfirmedItem.quantity}x {orderConfirmedItem.fertilizerName}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ color: C.inkSoft }}>{t("total_payable")}:</span>
                    <span style={{ fontWeight: 800, color: C.primary, fontSize: 15 }}>
                      ₹{orderConfirmedItem.totalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ color: C.inkSoft }}>{t("estimated_arrival")}:</span>
                    <span style={{ fontWeight: 600, color: "#15803d" }}>
                      {relDate(orderConfirmedItem.estimatedDeliveryDate)}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ color: C.inkSoft }}>{t("delivery_address")}:</span>
                    <span style={{ fontWeight: 600, maxWidth: 220, textAlign: "right" }}>
                      {orderConfirmedItem.deliveryAddress}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: C.inkSoft }}>{t("payment_method")}:</span>
                    <span style={{ fontWeight: 600 }}>
                      {orderConfirmedItem.paymentMethod === "cod"
                        ? t("pay_cod")
                        : orderConfirmedItem.paymentMethod === "kcc"
                        ? t("pay_kcc")
                        : t("pay_upi")}
                    </span>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    onClick={() => {
                      setBookingItem(null);
                      setActiveTab("orders");
                    }}
                    style={{
                      flex: 1,
                      background: C.primary,
                      color: "#fff",
                      border: "none",
                      borderRadius: 10,
                      padding: "12px",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 6,
                    }}
                  >
                    <Truck size={16} />
                    <span>{t("track_package")}</span>
                  </button>
                  <button
                    onClick={() => setBookingItem(null)}
                    style={{
                      flex: 1,
                      background: "#fff",
                      color: C.ink,
                      border: `1px solid ${C.border}`,
                      borderRadius: 10,
                      padding: "12px",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {t("back_to_home") || "Close"}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                {/* Modal Title Bar */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <div>
                    <h3 style={{ fontSize: 17, fontWeight: 800, color: C.ink, margin: 0 }}>
                      {t("order_delivery_btn")}
                    </h3>
                    <div style={{ fontSize: 12, color: C.inkSoft }}>
                      {t("amazon_delivery_badge")}
                    </div>
                  </div>
                  <button
                    onClick={() => setBookingItem(null)}
                    style={{
                      background: C.sky,
                      border: "none",
                      borderRadius: 999,
                      width: 32,
                      height: 32,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <X size={18} color={C.ink} />
                  </button>
                </div>

                {/* Selected Item Summary */}
                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    background: C.paper,
                    padding: 12,
                    borderRadius: 12,
                    marginBottom: 16,
                    alignItems: "center",
                  }}
                >
                  <img
                    src={bookingItem.image}
                    alt={L(bookingItem.name)}
                    style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 8 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: 14, color: C.ink }}>
                      {L(bookingItem.name)}
                    </div>
                    <div style={{ fontSize: 12, color: C.inkSoft }}>
                      {bookingItem.brand} · ₹{bookingItem.price} / {L(bookingItem.unit)}
                    </div>
                    <div style={{ fontSize: 11.5, color: "#15803d", fontWeight: 700 }}>
                      ✓ {t("in_stock_badge")}
                    </div>
                  </div>
                </div>

                {/* Quantity Selector */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", fontSize: 12.5, fontWeight: 700, color: C.inkSoft, marginBottom: 6 }}>
                    {t("quantity_bags")}:
                  </label>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <button
                      onClick={() => setBookingQty((q) => Math.max(1, q - 1))}
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        border: `1px solid ${C.border}`,
                        background: "#fff",
                        fontSize: 18,
                        fontWeight: 800,
                        cursor: "pointer",
                      }}
                    >
                      -
                    </button>
                    <div style={{ fontSize: 18, fontWeight: 800, minWidth: 40, textAlign: "center" }}>
                      {bookingQty}
                    </div>
                    <button
                      onClick={() => setBookingQty((q) => Math.min(50, q + 1))}
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        border: `1px solid ${C.border}`,
                        background: "#fff",
                        fontSize: 18,
                        fontWeight: 800,
                        cursor: "pointer",
                      }}
                    >
                      +
                    </button>
                    <div style={{ marginLeft: "auto", fontSize: 13, color: C.inkSoft }}>
                      {bookingQty} x ₹{bookingItem.price} ={" "}
                      <b style={{ color: C.primary, fontSize: 15 }}>
                        ₹{(bookingItem.price * bookingQty).toLocaleString("en-IN")}
                      </b>
                    </div>
                  </div>
                </div>

                {/* Delivery Option Selector (Amazon style) */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", fontSize: 12.5, fontWeight: 700, color: C.inkSoft, marginBottom: 6 }}>
                    {t("delivery_options")}:
                  </label>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {/* Standard Farm Delivery */}
                    <div
                      onClick={() => setBookingDeliveryOpt("standard")}
                      style={{
                        border: `1.5px solid ${bookingDeliveryOpt === "standard" ? C.primary : C.border}`,
                        background: bookingDeliveryOpt === "standard" ? C.leafLight : "#fff",
                        padding: "10px 14px",
                        borderRadius: 10,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13.5, color: C.ink }}>
                          {t("delivery_standard")}
                        </div>
                        <div style={{ fontSize: 11.5, color: C.inkSoft }}>
                          {lang === "te"
                            ? "నేరుగా పొలం గేటు వద్దకు ఉచితంగా చేరుతుంది"
                            : lang === "hi"
                            ? "सीधे खेत पर मुफ्त डिलीवरी (2-3 दिन)"
                            : "Delivered to your farm gate in 2-3 days"}
                        </div>
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 800, color: "#15803d" }}>
                        {t("free_delivery_badge")}
                      </span>
                    </div>

                    {/* Express 24-hr Farm Delivery */}
                    <div
                      onClick={() => setBookingDeliveryOpt("express")}
                      style={{
                        border: `1.5px solid ${bookingDeliveryOpt === "express" ? C.primary : C.border}`,
                        background: bookingDeliveryOpt === "express" ? C.leafLight : "#fff",
                        padding: "10px 14px",
                        borderRadius: 10,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13.5, color: C.ink }}>
                          ⚡ {t("delivery_express")}
                        </div>
                        <div style={{ fontSize: 11.5, color: C.inkSoft }}>
                          {lang === "te"
                            ? "అత్యవసర వినియోగానికి 24 గంటల్లోపు డెలివరీ"
                            : lang === "hi"
                            ? "तत्काल उपयोग हेतु 24 घंटे में एक्सप्रेस डिलीवरी"
                            : "Priority farm delivery within 24 hours"}
                        </div>
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 800, color: C.accent }}>
                        +₹99
                      </span>
                    </div>

                    {/* Store Self-Pickup */}
                    <div
                      onClick={() => setBookingDeliveryOpt("pickup")}
                      style={{
                        border: `1.5px solid ${bookingDeliveryOpt === "pickup" ? C.primary : C.border}`,
                        background: bookingDeliveryOpt === "pickup" ? C.leafLight : "#fff",
                        padding: "10px 14px",
                        borderRadius: 10,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13.5, color: C.ink }}>
                          🏪 {t("delivery_pickup")}
                        </div>
                        <div style={{ fontSize: 11.5, color: C.inkSoft }}>
                          {L(bookingItem.shop.name)} ({bookingItem.shop.distanceKm} km)
                        </div>
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 800, color: C.inkSoft }}>
                        ₹0
                      </span>
                    </div>
                  </div>
                </div>

                {/* Delivery Address (if not store pickup) */}
                {bookingDeliveryOpt !== "pickup" && (
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <label style={{ fontSize: 12.5, fontWeight: 700, color: C.inkSoft }}>
                        {t("delivery_address")}:
                      </label>
                      <button
                        type="button"
                        onClick={handleAutoDetectLocation}
                        disabled={detectingGps}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          background: "none",
                          border: "none",
                          color: C.primary,
                          fontSize: 12,
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        {detectingGps ? <Loader2 size={12} className="bhm-spin" /> : <Navigation size={12} />}
                        {t("auto_detect_location_btn")}
                      </button>
                    </div>
                    <input
                      type="text"
                      value={bookingAddress}
                      onChange={(e) => setBookingAddress(e.target.value)}
                      placeholder={lang === "te" ? "ఉదా: సర్వే నం. 42, గ్రామం, మండలం" : lang === "hi" ? "उदा: सर्वे नं. 42, ग्राम, तहसील" : "e.g. Survey No. 42, Village, Mandal"}
                      style={{
                        width: "100%",
                        padding: "10px 12px",
                        borderRadius: 8,
                        border: `1px solid ${C.border}`,
                        fontSize: 13,
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                )}

                {/* Farmer Phone */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", fontSize: 12.5, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
                    {t("dealer_phone")} ({lang === "te" ? "రైతు ఫోన్ నంబర్" : lang === "hi" ? "किसान संपर्क नंबर" : "Farmer Contact"}):
                  </label>
                  <input
                    type="tel"
                    value={bookingPhone}
                    onChange={(e) => setBookingPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: 8,
                      border: `1px solid ${C.border}`,
                      fontSize: 13,
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                {/* Payment Method */}
                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: "block", fontSize: 12.5, fontWeight: 700, color: C.inkSoft, marginBottom: 6 }}>
                    {t("payment_method")}:
                  </label>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                    {[
                      { key: "cod", label: t("pay_cod") || "Cash on Delivery" },
                      { key: "upi", label: t("pay_upi") || "UPI / QR Code" },
                      { key: "kcc", label: t("pay_kcc") || "KCC Card" },
                    ].map((pm) => (
                      <button
                        key={pm.key}
                        type="button"
                        onClick={() => setBookingPayMethod(pm.key as any)}
                        style={{
                          padding: "10px 6px",
                          borderRadius: 8,
                          border: `1.5px solid ${bookingPayMethod === pm.key ? C.primary : C.border}`,
                          background: bookingPayMethod === pm.key ? C.leafLight : "#fff",
                          fontSize: 12,
                          fontWeight: 700,
                          cursor: "pointer",
                          color: bookingPayMethod === pm.key ? C.primary : C.ink,
                          textAlign: "center",
                        }}
                      >
                        {pm.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Total & Submit Button */}
                <div
                  style={{
                    borderTop: `1px solid ${C.border}`,
                    paddingTop: 14,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 14,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 12, color: C.inkSoft }}>{t("total_payable")}</div>
                    <div style={{ fontSize: 19, fontWeight: 800, color: C.primary }}>
                      ₹
                      {(
                        bookingItem.price * bookingQty +
                        (bookingDeliveryOpt === "express" ? 99 : 0)
                      ).toLocaleString("en-IN")}
                    </div>
                  </div>

                  <button
                    onClick={handleConfirmOrder}
                    disabled={orderSubmitting}
                    style={{
                      background: C.primary,
                      color: "#fff",
                      border: "none",
                      borderRadius: 12,
                      padding: "13px 24px",
                      fontSize: 14.5,
                      fontWeight: 700,
                      cursor: orderSubmitting ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    {orderSubmitting ? (
                      <>
                        <Loader2 size={16} className="bhm-spin" />
                        <span>{lang === "te" ? "ఆర్డర్ నమోదు అవుతోంది..." : lang === "hi" ? "ऑर्डर दर्ज हो रहा है..." : "Placing Order..."}</span>
                      </>
                    ) : (
                      <>
                        <Check size={18} />
                        <span>{t("place_order_btn")}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ========================================== SUB-COMPONENT: FERTILIZER CARD ==========================================
function FertilizerCard({
  item,
  lang,
  t,
  L,
  onViewDetails,
  onOrder,
}: {
  item: FertilizerItem;
  lang: string;
  t: (k: string) => string;
  L: (v: any) => string;
  onViewDetails: () => void;
  onOrder: () => void;
  key?: any;
}) {
  const isChemical = item.category === "chemical";

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 14,
        border: `1px solid ${C.border}`,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 1px 3px rgba(20,61,43,0.05)",
        position: "relative",
      }}
    >
      {/* Category / Type Label */}
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 10,
          background: isChemical ? "#1E40AF" : C.primary,
          color: "#fff",
          padding: "4px 10px",
          borderRadius: 6,
          fontSize: 11,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          gap: 4,
          zIndex: 2,
        }}
      >
        <span>{isChemical ? "🧪" : "🌱"}</span>
        <span>{isChemical ? t("chemical_tab") : t("organic_tab")}</span>
      </div>

      {/* Subsidized or Certified Badge */}
      {item.isSubsidized && (
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            background: C.accentLight,
            color: "#854D0E",
            border: "1px solid #FDE68A",
            padding: "4px 8px",
            borderRadius: 6,
            fontSize: 10.5,
            fontWeight: 800,
            zIndex: 2,
          }}
        >
          {t("govt_subsidized")}
        </div>
      )}

      {/* Product Image */}
      <div style={{ height: 156, overflow: "hidden", background: C.paper, position: "relative" }}>
        <img
          src={item.image}
          alt={L(item.name)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.2s ease",
          }}
        />
      </div>

      {/* Card Content */}
      <div style={{ padding: 14, flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Brand & Name */}
        <div style={{ fontSize: 11.5, fontWeight: 700, color: C.inkSoft, textTransform: "uppercase" }}>
          {item.brand}
        </div>
        <h4 style={{ fontSize: 15, fontWeight: 800, color: C.ink, margin: "2px 0 6px", lineHeight: 1.3 }}>
          {L(item.name)}
        </h4>

        {/* Price & Rating */}
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 10, fontVariantNumeric: "tabular-nums" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <span style={{ fontSize: 18, fontWeight: 800, color: C.primary }}>
              ₹{item.price}
            </span>
            {item.originalPrice && (
              <span style={{ fontSize: 12, color: C.inkSoft, textDecoration: "line-through" }}>
                ₹{item.originalPrice}
              </span>
            )}
            <span style={{ fontSize: 11.5, color: C.inkSoft }}>/ {L(item.unit)}</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 12, fontWeight: 700, color: "#B45309" }}>
            <Star size={13} fill="#D97706" color="#D97706" />
            <span>{item.rating}</span>
            <span style={{ color: C.inkSoft, fontSize: 11 }}>({item.reviewsCount})</span>
          </div>
        </div>

        {/* Shop Name & Dealer Contact */}
        <div
          style={{
            background: C.paper,
            padding: "10px",
            borderRadius: 10,
            border: `1px solid ${C.border}`,
            marginBottom: 10,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 12.5, color: C.ink }}>
                🏪 {L(item.shop.name)}
              </div>
              <div style={{ fontSize: 11.5, color: C.inkSoft, display: "flex", alignItems: "center", gap: 4, marginTop: 2, fontVariantNumeric: "tabular-nums" }}>
                <MapPin size={11} /> {L(item.shop.location)} · {item.shop.distanceKm} km {t("dealer_distance")}
              </div>
            </div>

            {/* Click to Call Dealer */}
            <a
              href={`tel:${item.shop.phone}`}
              title={t("call_dealer")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                background: "#fff",
                border: `1px solid ${C.leaf}`,
                color: C.primary,
                borderRadius: 8,
                padding: "6px 10px",
                minHeight: 36,
                fontSize: 11.5,
                fontWeight: 700,
                textDecoration: "none",
                flexShrink: 0,
              }}
            >
              <Phone size={12} color={C.leaf} />
              <span>{t("call")}</span>
            </a>
          </div>
          <div style={{ fontSize: 11.5, color: C.primary, fontWeight: 700, marginTop: 4, fontVariantNumeric: "tabular-nums" }}>
            📞 {t("dealer_phone")}: {item.shop.phone}
          </div>
        </div>

        {/* Key Usage Step Preview + Audio */}
        <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 10, flex: 1, lineHeight: 1.4 }}>
          <b>{t("how_to_use_steps")}:</b> {item.steps[lang as "en" | "te" | "hi"]?.[0] || item.steps.en[0]}
        </div>
        <div style={{ marginBottom: 10 }}>
          <SpeakButton
            text={`${L(item.name)}, ₹${item.price}. ${L(item.dosage)}. ${item.steps[lang as "en" | "te" | "hi"]?.[0] || item.steps.en[0]}`}
            lang={lang}
            id={`fert-card-${item.id}`}
            compact
          />
        </div>

        {/* Action Buttons: View Steps & Book Now */}
        <div style={{ display: "flex", gap: 8, marginTop: "auto" }}>
          <button
            onClick={onViewDetails}
            style={{
              flex: 1,
              background: "#fff",
              color: C.primary,
              border: `1.5px solid ${C.primary}`,
              borderRadius: 10,
              padding: "10px 8px",
              minHeight: 44,
              fontSize: 12.5,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
            }}
          >
            <ListOrdered size={14} />
            <span>{t("view_steps_precautions")}</span>
          </button>

          <button
            onClick={onOrder}
            style={{
              flex: 1,
              background: C.primary,
              color: "#fff",
              border: "none",
              borderRadius: 10,
              padding: "10px 8px",
              minHeight: 44,
              fontSize: 12.5,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
            }}
          >
            <Truck size={14} />
            <span>{t("order_delivery_btn")}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ========================================== SUB-COMPONENT: ORDER TRACKING CARD ==========================================
function OrderTrackingCard({
  order,
  lang,
  t,
  L,
}: {
  order: OrderItem;
  lang: string;
  t: (k: string) => string;
  L: (v: any) => string;
  key?: any;
}) {
  const steps = [
    { key: "confirmed", label: t("status_confirmed") || "Confirmed" },
    { key: "dispatched", label: t("status_dispatched") || "Dispatched" },
    { key: "out_for_delivery", label: t("status_out_delivery") || "Out for Farm Delivery" },
    { key: "delivered", label: t("status_delivered") || "Delivered" },
  ];

  const currentIdx = steps.findIndex((s) => s.key === order.status);
  const activeIdx = currentIdx >= 0 ? currentIdx : 2;

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 14,
        border: `1px solid ${C.border}`,
        padding: 16,
        boxShadow: "0 1px 3px rgba(20,61,43,0.05)",
      }}
    >
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
        <div style={{ display: "flex", gap: 12 }}>
          <img
            src={order.image}
            alt={order.fertilizerName}
            style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 10, border: `1px solid ${C.border}` }}
          />
          <div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: C.inkSoft, fontVariantNumeric: "tabular-nums" }}>
              {t("order_id")}: {order.id} · {order.orderDate === "Today" ? (t("today") || "Today") : order.orderDate === "Yesterday" ? (t("yesterday") || "Yesterday") : order.orderDate}
            </div>
            <h4 style={{ fontSize: 15, fontWeight: 800, color: C.ink, margin: "2px 0" }}>
              {order.quantity}x {order.fertilizerName}
            </h4>
            <div style={{ fontSize: 12.5, color: C.primary, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
              ₹{order.totalAmount.toLocaleString("en-IN")} · {order.paymentMethod.toUpperCase()}
            </div>
          </div>
        </div>

        <a
          href={`tel:${order.dealerPhone}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            background: C.paper,
            color: C.primary,
            border: `1px solid ${C.primary}`,
            borderRadius: 8,
            padding: "8px 12px",
            minHeight: 40,
            fontSize: 12.5,
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          <Phone size={13} />
          <span>{t("call_dealer")}</span>
        </a>
      </div>

      {/* Visual Pipeline Progress Stepper */}
      <div style={{ background: C.paper, border: `1px solid ${C.border}`, padding: 14, borderRadius: 12, marginBottom: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
          {steps.map((st, i) => {
            const isCompleted = i <= activeIdx;
            const isCurrent = i === activeIdx;

            return (
              <div
                key={st.key}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  flex: 1,
                  position: "relative",
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    background: isCompleted ? "#15803D" : "#E5E7EB",
                    color: isCompleted ? "#fff" : "#6B7280",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 12,
                    fontWeight: 800,
                    marginBottom: 4,
                    border: isCurrent ? "2px solid #86EFAC" : "none",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {isCompleted ? "✓" : i + 1}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: isCurrent ? 800 : 600,
                    color: isCompleted ? "#15803D" : C.inkSoft,
                    textAlign: "center",
                    maxWidth: 74,
                    lineHeight: 1.2,
                  }}
                >
                  {st.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Delivery Details Footer */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 12,
          color: C.inkSoft,
          flexWrap: "wrap",
          gap: 6,
        }}
      >
        <div>
          🚚 {t("estimated_arrival")}: <b>
            {order.estimatedDeliveryDate === "Tomorrow by 5:00 PM"
              ? (lang === "te" ? "రేపు సాయంత్రం 5:00 లోపు" : lang === "hi" ? "कल शाम 5:00 बजे तक" : "Tomorrow by 5:00 PM")
              : order.estimatedDeliveryDate === "Tomorrow within 24 Hours (Express)"
              ? (lang === "te" ? "24 గంటల్లో (ఎక్స్‌ప్రెస్)" : lang === "hi" ? "24 घंटे के भीतर (एक्सप्रेस)" : "Tomorrow within 24 Hours (Express)")
              : order.estimatedDeliveryDate === "In 2-3 Days (Farm Gate)"
              ? (lang === "te" ? "2-3 రోజుల్లో (పొలం వద్దకు)" : lang === "hi" ? "2-3 दिनों में (खेत पर)" : "In 2-3 Days (Farm Gate)")
              : order.estimatedDeliveryDate}
          </b>
        </div>
        <div>
          📍 {t("delivery_address")}: <b>{order.deliveryAddress}</b>
        </div>
      </div>
    </div>
  );
}
