import React, { useEffect, useMemo, useState } from "react";
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
} from "@vis.gl/react-google-maps";
import {
  MapPin,
  X,
  Store,
  Tractor,
  FlaskConical,
  Stethoscope,
  Navigation,
  Phone,
  ExternalLink,
  AlertTriangle,
  LocateFixed,
} from "lucide-react";
import { C, EQUIPMENT, MARKETS, SOIL_AGENCIES } from "../data";
import { VET_DOCTORS } from "../data/cattleData";
import { FERTILIZER_CATALOG } from "../data/fertilizersData";
import { FEATURE_IMAGES } from "../data/visualAssets";
import { SpeakButton } from "./SpeakButton";

type CategoryId = "all" | "mandi" | "equipment" | "soil" | "agri_care";

interface MapLocationPlace {
  id: string;
  category: Exclude<CategoryId, "all">;
  lat: number;
  lng: number;
  name: string;
  sub: string;
  distanceKm: number;
  phone?: string;
  badgeText: string;
  image?: string;
  pinColor: string;
}

const L = (v: any, l: string) =>
  v && typeof v === "object" && !Array.isArray(v) ? v[l] || v.en || "" : String(v || "");

// Parse coordinate string like "17.9689, 79.5941" if present on profile
function parseFarmCoords(gpsCoords?: string): { lat: number; lng: number } {
  if (gpsCoords) {
    const match = String(gpsCoords).match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
    if (match) {
      const lat = parseFloat(match[1]);
      const lng = parseFloat(match[2]);
      if (Number.isFinite(lat) && Number.isFinite(lng)) {
        return { lat, lng };
      }
    }
  }
  return { lat: 17.9689, lng: 79.5941 };
}

export function GoogleMapsViewModal({ onClose, profile, lang }: any) {
  const safeLang = lang === "te" || lang === "hi" ? lang : "en";
  const loc = profile?.location || (safeLang === "te" ? "వరంగల్, తెలంగాణ" : safeLang === "hi" ? "वारंगल, तेलंगाना" : "Warangal, Telangana");

  const [farmCoords, setFarmCoords] = useState<{ lat: number; lng: number }>(() =>
    parseFarmCoords(profile?.gpsCoords)
  );
  const [mapsApiKey, setMapsApiKey] = useState<string>(() =>
    (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "").trim()
  );
  const [category, setCategory] = useState<CategoryId>("all");
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [mapCenter, setMapCenter] = useState<{ lat: number; lng: number }>(() =>
    parseFarmCoords(profile?.gpsCoords)
  );
  const [quotaError, setQuotaError] = useState(false);

  useEffect(() => {
    const onQuota = () => setQuotaError(true);
    window.addEventListener("gmp-quota-exceeded", onQuota);
    return () => window.removeEventListener("gmp-quota-exceeded", onQuota);
  }, []);

  useEffect(() => {
    if (!mapsApiKey) {
      fetch("/api/public-config")
        .then((r) => r.json())
        .then((d) => {
          if (d?.googleMapsApiKey) {
            setMapsApiKey(String(d.googleMapsApiKey).trim());
          }
        })
        .catch(() => {});
    }
  }, [mapsApiKey]);

  const places: MapLocationPlace[] = useMemo(() => {
    const baseLat = farmCoords.lat;
    const baseLng = farmCoords.lng;
    // Deterministic offsets around farm coordinates so pins render realistically near farmer location
    const mandiOffsets = [
      [0.018, 0.024],
      [-0.014, 0.031],
      [0.032, -0.022],
      [-0.026, -0.019],
    ];
    const eqOffsets = [
      [0.011, -0.015],
      [-0.021, 0.012],
      [0.025, 0.008],
    ];
    const soilOffsets = [
      [-0.009, -0.024],
      [0.006, 0.014],
      [-0.028, 0.022],
    ];

    const list: MapLocationPlace[] = [];

    MARKETS.slice(0, 4).forEach((m, idx) => {
      const [dLat, dLng] = mandiOffsets[idx % mandiOffsets.length];
      list.push({
        id: m.id,
        category: "mandi",
        lat: baseLat + dLat,
        lng: baseLng + dLng,
        name: L(m.name, safeLang),
        sub: L(m.location, safeLang),
        distanceKm: m.distance,
        badgeText:
          safeLang === "te"
            ? "APMC మండి"
            : safeLang === "hi"
            ? "APMC मंडी"
            : "APMC Mandi",
        image: FEATURE_IMAGES.mandi,
        pinColor: "#C86D14",
      });
    });

    EQUIPMENT.slice(0, 3).forEach((eq, idx) => {
      const [dLat, dLng] = eqOffsets[idx % eqOffsets.length];
      list.push({
        id: eq.id,
        category: "equipment",
        lat: baseLat + dLat,
        lng: baseLng + dLng,
        name: L(eq.name, safeLang),
        sub: `${L(eq.owner, safeLang)} · ₹${eq.priceHour}${safeLang === "te" ? "/గం" : safeLang === "hi" ? "/घं" : "/hr"}`,
        distanceKm: eq.distance,
        phone: eq.ownerPhone,
        badgeText:
          safeLang === "te"
            ? "ట్రాక్టర్ / యంత్రం"
            : safeLang === "hi"
            ? "ट्रैक्टर / मशीन"
            : "Tractor & Machinery",
        image: eq.image,
        pinColor: "#143D2B",
      });
    });

    SOIL_AGENCIES.slice(0, 3).forEach((lab, idx) => {
      const [dLat, dLng] = soilOffsets[idx % soilOffsets.length];
      list.push({
        id: lab.id,
        category: "soil",
        lat: baseLat + dLat,
        lng: baseLng + dLng,
        name: L(lab.name, safeLang),
        sub: `${L(lab.fee, safeLang)} · ${L(lab.timings, safeLang)}`,
        distanceKm: lab.distance,
        phone: lab.phone,
        badgeText:
          safeLang === "te"
            ? "భూసార ల్యాబ్"
            : safeLang === "hi"
            ? "मृदा लैब"
            : "Soil Testing Lab",
        image: FEATURE_IMAGES.soil,
        pinColor: "#2563EB",
      });
    });

    const topVet = VET_DOCTORS[0];
    if (topVet) {
      list.push({
        id: topVet.id,
        category: "agri_care",
        lat: baseLat + 0.015,
        lng: baseLng - 0.008,
        name: L(topVet.clinicName, safeLang),
        sub: `${L(topVet.name, safeLang)} · ${L(topVet.timings, safeLang)}`,
        distanceKm: topVet.distanceKm,
        phone: topVet.phone,
        badgeText:
          safeLang === "te"
            ? "పశువైద్య ఆసుపత్రి"
            : safeLang === "hi"
            ? "पशु अस्पताल"
            : "Vet Polyclinic",
        image: FEATURE_IMAGES.vet,
        pinColor: "#B91C1C",
      });
    }

    const topFert = FERTILIZER_CATALOG[0];
    if (topFert) {
      list.push({
        id: "fert_shop_1",
        category: "agri_care",
        lat: baseLat - 0.012,
        lng: baseLng + 0.011,
        name: L(topFert.shop.name, safeLang),
        sub: L(topFert.shop.location, safeLang),
        distanceKm: topFert.shop.distanceKm,
        phone: topFert.shop.phone,
        badgeText:
          safeLang === "te"
            ? "ఎరువుల దుకాణం"
            : safeLang === "hi"
            ? "खाद व उर्वरक दुकान"
            : "Fertilizer Shop",
        image: FEATURE_IMAGES.fertilizer,
        pinColor: "#15803D",
      });
    }

    return list.sort((a, b) => a.distanceKm - b.distanceKm);
  }, [farmCoords, safeLang]);

  const visiblePlaces = useMemo(
    () => (category === "all" ? places : places.filter((p) => p.category === category)),
    [places, category]
  );

  const selectedPlace = useMemo(
    () => visiblePlaces.find((p) => p.id === selectedPlaceId) || null,
    [visiblePlaces, selectedPlaceId]
  );

  const handleLocateMe = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setFarmCoords(next);
        setMapCenter(next);
      },
      () => {},
      { enableHighAccuracy: true, timeout: 6000 }
    );
  };

  const titleText =
    safeLang === "te"
      ? "సమీప మండి, ట్రాక్టర్లు & ల్యాబ్‌ల మ్యాప్"
      : safeLang === "hi"
      ? "नजदीकी मंडी, ट्रैक्टर व लैब मानचित्र"
      : "Nearby Mandis, Tractors & Labs Map";

  const categories: Array<{ id: CategoryId; label: string; icon: any }> = [
    {
      id: "all",
      label: safeLang === "te" ? "అన్నీ" : safeLang === "hi" ? "सभी" : "All",
      icon: MapPin,
    },
    {
      id: "mandi",
      label: safeLang === "te" ? "మండీలు" : safeLang === "hi" ? "मंडियां" : "Mandis",
      icon: Store,
    },
    {
      id: "equipment",
      label: safeLang === "te" ? "ట్రాక్టర్లు" : safeLang === "hi" ? "ट्रैक्टर" : "Tractors",
      icon: Tractor,
    },
    {
      id: "soil",
      label: safeLang === "te" ? "నేల ల్యాబ్" : safeLang === "hi" ? "मृदा लैब" : "Soil Labs",
      icon: FlaskConical,
    },
    {
      id: "agri_care",
      label: safeLang === "te" ? "ఎరువులు / వైద్యం" : safeLang === "hi" ? "खाद / पशु डॉक्टर" : "Fertilizer & Vet",
      icon: Stethoscope,
    },
  ];

  const kmUnit = safeLang === "te" ? "కి.మీ" : safeLang === "hi" ? "किमी" : "km";

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(14, 43, 30, 0.58)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
        padding: 12,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: C.card,
          borderRadius: 18,
          width: "100%",
          maxWidth: 860,
          maxHeight: "92vh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          border: `1px solid ${C.border}`,
          boxShadow: "0 18px 44px rgba(14,43,30,0.28)",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: C.primary,
            color: "#fff",
            padding: "12px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: C.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <MapPin size={20} color="#fff" />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 800, fontSize: 15.5, lineHeight: 1.25 }}>{titleText}</div>
              <div style={{ fontSize: 12, opacity: 0.88, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                📍 {loc}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              type="button"
              onClick={handleLocateMe}
              style={{
                background: "rgba(255,255,255,0.16)",
                border: "1px solid rgba(255,255,255,0.25)",
                color: "#fff",
                borderRadius: 8,
                padding: "6px 10px",
                minHeight: 38,
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <LocateFixed size={14} />
              <span>{safeLang === "te" ? "నా స్థానం" : safeLang === "hi" ? "मेरा स्थान" : "My Farm"}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              style={{
                background: "rgba(255,255,255,0.16)",
                border: "1px solid rgba(255,255,255,0.25)",
                borderRadius: 8,
                width: 38,
                height: 38,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <X size={18} color="#fff" />
            </button>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div
          style={{
            display: "flex",
            gap: 8,
            padding: "10px 14px",
            background: C.paper,
            borderBottom: `1px solid ${C.border}`,
            overflowX: "auto",
          }}
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategory(cat.id);
                  setSelectedPlaceId(null);
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 12px",
                  minHeight: 38,
                  borderRadius: 10,
                  border: `1.5px solid ${active ? C.primary : C.border}`,
                  background: active ? C.primary : "#fff",
                  color: active ? "#fff" : C.ink,
                  fontSize: 12.5,
                  fontWeight: 700,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                <Icon size={14} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Google Map Canvas */}
        <div style={{ position: "relative", background: "#E5EDE7" }}>
          {mapsApiKey && !quotaError ? (
            <div className="h-[320px] sm:h-[360px] w-full">
              <APIProvider apiKey={mapsApiKey} language={safeLang} region="IN">
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
                  defaultCenter={farmCoords}
                  center={mapCenter}
                  defaultZoom={12}
                  gestureHandling="greedy"
                  style={{ width: "100%", height: "100%" }}
                  onCenterChanged={(ev) => {
                    if (ev.detail?.center) {
                      setMapCenter(ev.detail.center);
                    }
                  }}
                >
                  {/* Farmer Home Marker */}
                  <AdvancedMarker
                    position={farmCoords}
                    title={loc}
                    onClick={() => setMapCenter(farmCoords)}
                  >
                    <Pin background="#047857" borderColor="#FFFFFF" glyphColor="#FFFFFF" />
                  </AdvancedMarker>

                  {/* Nearby Farmer Service Markers */}
                  {visiblePlaces.map((place) => (
                    <AdvancedMarker
                      key={place.id}
                      position={{ lat: place.lat, lng: place.lng }}
                      title={place.name}
                      onClick={() => {
                        setSelectedPlaceId(place.id);
                        setMapCenter({ lat: place.lat, lng: place.lng });
                      }}
                    >
                      <Pin
                        background={place.pinColor}
                        borderColor="#FFFFFF"
                        glyphColor="#FFFFFF"
                      />
                    </AdvancedMarker>
                  ))}

                  {selectedPlace && (
                    <InfoWindow
                      position={{ lat: selectedPlace.lat, lng: selectedPlace.lng }}
                      onCloseClick={() => setSelectedPlaceId(null)}
                    >
                      <div style={{ maxWidth: 230, padding: "2px 4px", color: C.ink }}>
                        <div style={{ fontSize: 11, fontWeight: 800, color: C.accent, marginBottom: 2 }}>
                          {selectedPlace.badgeText} · {selectedPlace.distanceKm} {kmUnit}
                        </div>
                        <div style={{ fontWeight: 800, fontSize: 13.5, marginBottom: 3 }}>
                          {selectedPlace.name}
                        </div>
                        <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 8 }}>
                          {selectedPlace.sub}
                        </div>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          <a
                            href={`https://www.google.com/maps/dir/?api=1&destination=${selectedPlace.lat},${selectedPlace.lng}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4,
                              padding: "5px 9px",
                              borderRadius: 6,
                              background: C.primary,
                              color: "#fff",
                              fontSize: 11.5,
                              fontWeight: 700,
                              textDecoration: "none",
                            }}
                          >
                            <Navigation size={11} />
                            {safeLang === "te" ? "దారి చూడండి" : safeLang === "hi" ? "रास्ता देखें" : "Directions"}
                          </a>
                          {selectedPlace.phone && (
                            <a
                              href={`tel:${selectedPlace.phone}`}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 4,
                                padding: "5px 9px",
                                borderRadius: 6,
                                background: C.leafLight,
                                color: C.primary,
                                fontSize: 11.5,
                                fontWeight: 700,
                                textDecoration: "none",
                              }}
                            >
                              <Phone size={11} />
                              {safeLang === "te" ? "కాల్" : safeLang === "hi" ? "कॉल" : "Call"}
                            </a>
                          )}
                        </div>
                      </div>
                    </InfoWindow>
                  )}
                </GoogleMap>
              </APIProvider>
            </div>
          ) : (
            <div style={{ padding: 18, background: C.paper, borderBottom: `1px solid ${C.border}`, textAlign: "center" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 14px",
                  borderRadius: 10,
                  background: "#FEF3C7",
                  border: "1px solid #F59E0B",
                  color: "#92400E",
                  fontSize: 13,
                  fontWeight: 700,
                  marginBottom: 10,
                }}
              >
                <AlertTriangle size={16} />
                <span>
                  {quotaError
                    ? safeLang === "te"
                      ? "గూగుల్ మ్యాప్స్ రోజువారీ పరిమితి ముగిసింది. క్రింది స్థానిక చిరునామా జాబితా & దిశ లింక్‌లను వాడండి."
                      : safeLang === "hi"
                      ? "Google Maps की दैनिक सीमा पूरी हो गई है। नीचे दी गई सूची और दिशा लिंक का उपयोग करें।"
                      : "Google Maps daily quota exceeded. Use the verified directory cards and route links below."
                    : safeLang === "te"
                    ? "మ్యాప్ వీక్షణ లోడ్ అవుతోంది లేదా కీ లేదు. క్రింది సమీప కేంద్రాల దిశలు తెరవండి."
                    : safeLang === "hi"
                    ? "नक्शा लोड हो रहा है। नीचे दिए गए नजदीकी केंद्रों की सूची व दिशा लिंक देखें।"
                    : "Interactive map preview unavailable right now. Open Google Maps directions from any card below."}
                </span>
              </div>
              <div>
                <a
                  href={`https://www.google.com/maps/search/agriculture+mandi+near+${encodeURIComponent(loc)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "9px 16px",
                    borderRadius: 10,
                    background: C.primary,
                    color: "#fff",
                    fontSize: 13,
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  <ExternalLink size={14} />
                  {safeLang === "te" ? "గూగుల్ మ్యాప్స్‌లో తెరవండి" : safeLang === "hi" ? "Google Maps में खोलें" : "Open Area in Google Maps"}
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Directory List with Audio & Directions */}
        <div style={{ padding: 14, background: C.card, overflowY: "auto", flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: C.inkSoft, marginBottom: 10, textTransform: "uppercase" }}>
            {safeLang === "te"
              ? `సమీప రైతు సేవా కేంద్రాలు (${visiblePlaces.length})`
              : safeLang === "hi"
              ? `नजदीकी कृषि सेवा केंद्र (${visiblePlaces.length})`
              : `Verified Farmer Locations Nearby (${visiblePlaces.length})`}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 10 }}>
            {visiblePlaces.map((place) => {
              const isSelected = selectedPlaceId === place.id;
              return (
                <div
                  key={place.id}
                  onClick={() => {
                    setSelectedPlaceId(place.id);
                    setMapCenter({ lat: place.lat, lng: place.lng });
                  }}
                  style={{
                    background: isSelected ? C.leafLight : C.paper,
                    border: `1.5px solid ${isSelected ? C.primary : C.border}`,
                    padding: 10,
                    borderRadius: 12,
                    display: "flex",
                    gap: 10,
                    cursor: "pointer",
                  }}
                >
                  {place.image && (
                    <img
                      src={place.image}
                      alt={place.name}
                      style={{
                        width: 54,
                        height: 54,
                        borderRadius: 10,
                        objectFit: "cover",
                        flexShrink: 0,
                        border: `1px solid ${C.border}`,
                      }}
                    />
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
                      <span
                        style={{
                          fontSize: 10.5,
                          fontWeight: 800,
                          color: "#fff",
                          background: place.pinColor,
                          padding: "2px 6px",
                          borderRadius: 5,
                        }}
                      >
                        {place.badgeText}
                      </span>
                      <span className="tabular-nums" style={{ fontSize: 11.5, fontWeight: 700, color: C.primary }}>
                        {place.distanceKm} {kmUnit}
                      </span>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: 13.5, color: C.ink, marginTop: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {place.name}
                    </div>
                    <div style={{ fontSize: 11.5, color: C.inkSoft, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {place.sub}
                    </div>
                    <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }} onClick={(e) => e.stopPropagation()}>
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          padding: "5px 9px",
                          borderRadius: 7,
                          background: C.primary,
                          color: "#fff",
                          fontSize: 11.5,
                          fontWeight: 700,
                          textDecoration: "none",
                        }}
                      >
                        <Navigation size={12} />
                        {safeLang === "te" ? "దిశలు" : safeLang === "hi" ? "रास्ता" : "Route"}
                      </a>
                      {place.phone && (
                        <a
                          href={`tel:${place.phone}`}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            padding: "5px 9px",
                            borderRadius: 7,
                            background: "#fff",
                            border: `1px solid ${C.primary}`,
                            color: C.primary,
                            fontSize: 11.5,
                            fontWeight: 700,
                            textDecoration: "none",
                          }}
                        >
                          <Phone size={12} />
                          {safeLang === "te" ? "కాల్" : safeLang === "hi" ? "कॉल" : "Call"}
                        </a>
                      )}
                      <SpeakButton
                        compact
                        lang={safeLang}
                        id={`map-${place.id}`}
                        text={`${place.name}. ${place.badgeText}. ${place.distanceKm} ${kmUnit}. ${place.sub}`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
