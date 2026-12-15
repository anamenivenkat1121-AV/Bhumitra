import React, { useState } from "react";
import farmerEmblemImg from "../assets/images/bhumitra_farmer_emblem_1792057543549.jpg";
import farmersCropLogoImg from "../assets/images/bhumitra_farmers_crop_logo_1792057543251.jpg";

interface BhumitraLogoProps {
  size?: number;
  className?: string;
  withText?: boolean;
  textColor?: string;
  subtextColor?: string;
  tagline?: string;
  appName?: string;
  variant?: "badge" | "emblem";
}

export const BhumitraLogo: React.FC<BhumitraLogoProps> = ({
  size = 40,
  className = "",
  withText = false,
  textColor = "#FFFFFF",
  subtextColor = "rgba(255, 255, 255, 0.75)",
  tagline,
  appName = "BhuMitra",
  variant = "badge",
}) => {
  const [fallbackStep, setFallbackStep] = useState<0 | 1 | 2>(0);

  const primarySrc = variant === "emblem" ? farmerEmblemImg : farmersCropLogoImg;
  const publicFallbackSrc = variant === "emblem" ? "/bhumitra_emblem.jpg" : "/bhumitra_logo.jpg";
  const activeSrc = fallbackStep === 0 ? primarySrc : publicFallbackSrc;

  return (
    <div
      className={`inline-flex items-center gap-3 ${className}`}
      style={{ userSelect: "none" }}
    >
      <div
        style={{
          width: size,
          height: size,
          minWidth: size,
          minHeight: size,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          padding: 2,
          background: "linear-gradient(135deg, #10B981, #F59E0B, #059669)",
          boxShadow: "0 4px 14px rgba(16, 185, 129, 0.26)",
          flexShrink: 0,
        }}
      >
        {fallbackStep < 2 ? (
          <img
            src={activeSrc}
            alt="BhuMitra Farmers & Crops Logo"
            onError={() => setFallbackStep((prev) => (prev === 0 ? 1 : 2))}
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              objectFit: "cover",
              display: "block",
            }}
          />
        ) : (
          /* High-fidelity Vector SVG Fallback: Farmers & Golden Crop Harvest (NOT a seedling plant) */
          <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: "100%", height: "100%", borderRadius: "50%", display: "block" }}
          >
            <defs>
              <linearGradient id="bhmBgSky" x1="50" y1="0" x2="50" y2="60" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FEF3C7" />
                <stop offset="60%" stopColor="#FDE68A" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
              <linearGradient id="bhmFieldGrad" x1="0" y1="50" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#047857" />
                <stop offset="50%" stopColor="#065F46" />
                <stop offset="100%" stopColor="#064E3B" />
              </linearGradient>
              <linearGradient id="bhmWheatGrain" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="60%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
            </defs>

            {/* Circular Background Sky & Golden Dawn */}
            <circle cx="50" cy="50" r="48" fill="url(#bhmBgSky)" />

            {/* Rising Sun Glow */}
            <circle cx="50" cy="46" r="22" fill="#FBBF24" opacity="0.6" />

            {/* Terraced Crop Fields */}
            <path
              d="M 2 64 Q 25 54 50 62 Q 75 70 98 60 L 98 98 L 2 98 Z"
              fill="url(#bhmFieldGrad)"
            />
            {/* Furrow lines */}
            <path d="M 10 74 Q 50 68 90 76" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            <path d="M 18 84 Q 50 78 82 86" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />

            {/* Farmer 1: Indian Male Farmer with Turban (Pagri) */}
            <g transform="translate(18, 30)">
              {/* Turban (Pagri) */}
              <ellipse cx="16" cy="11" rx="8" ry="6" fill="#0284C7" />
              <path d="M 10 11 C 12 7, 20 6, 22 10 C 24 13, 19 16, 16 16 Z" fill="#38BDF8" />
              {/* Face */}
              <circle cx="16" cy="18" r="5.5" fill="#D97706" />
              {/* Mustache */}
              <path d="M 13 20 Q 16 22 19 20" stroke="#451A03" strokeWidth="1" strokeLinecap="round" />
              {/* Kurta / Body */}
              <path d="M 8 26 C 9 22, 23 22, 24 26 L 25 40 L 7 40 Z" fill="#F8FAFC" />
            </g>

            {/* Farmer 2: Indian Woman Farmer with Saree Pallu */}
            <g transform="translate(42, 32)">
              {/* Saree drape / Pallu over head */}
              <path d="M 11 9 C 14 6, 21 6, 24 9 C 26 13, 27 20, 26 26 L 9 26 C 8 20, 9 13, 11 9 Z" fill="#B91C1C" />
              {/* Face */}
              <circle cx="17.5" cy="16.5" r="5" fill="#D97706" />
              {/* Bindi */}
              <circle cx="17.5" cy="14" r="0.8" fill="#B91C1C" />
              {/* Saree & Blouse */}
              <path d="M 10 24 C 11 21, 24 21, 25 24 L 26 38 L 9 38 Z" fill="#DC2626" />
              <path d="M 11 24 L 22 36" stroke="#FDE047" strokeWidth="1.5" strokeLinecap="round" />
            </g>

            {/* Bountiful Golden Crop Sheaf / Wheat Stalks in Center Foreground */}
            <g transform="translate(44, 46)">
              {/* Wheat stalk stems */}
              <path d="M 6 36 L 6 12" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M 6 36 L -2 16" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 6 36 L 14 16" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
              {/* Grains / Kernels */}
              <ellipse cx="6" cy="10" rx="2.5" ry="4" fill="url(#bhmWheatGrain)" />
              <ellipse cx="3" cy="15" rx="2.2" ry="3.5" transform="rotate(-25 3 15)" fill="url(#bhmWheatGrain)" />
              <ellipse cx="9" cy="15" rx="2.2" ry="3.5" transform="rotate(25 9 15)" fill="url(#bhmWheatGrain)" />
              <ellipse cx="3" cy="22" rx="2" ry="3.2" transform="rotate(-30 3 22)" fill="url(#bhmWheatGrain)" />
              <ellipse cx="9" cy="22" rx="2" ry="3.2" transform="rotate(30 9 22)" fill="url(#bhmWheatGrain)" />
              <ellipse cx="-2" cy="14" rx="2" ry="3" transform="rotate(-35 -2 14)" fill="url(#bhmWheatGrain)" />
              <ellipse cx="14" cy="14" rx="2" ry="3" transform="rotate(35 14 14)" fill="url(#bhmWheatGrain)" />
            </g>

            {/* Circular Crest Outer Golden Border */}
            <circle cx="50" cy="50" r="47" stroke="#F59E0B" strokeWidth="2.5" />
          </svg>
        )}
      </div>

      {withText && (
        <div className="flex flex-col">
          <div
            style={{
              fontSize: size * 0.44,
              fontWeight: 800,
              letterSpacing: -0.3,
              color: textColor,
              lineHeight: 1.1,
              display: "flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <span>{appName}</span>
            <span
              style={{
                fontSize: Math.max(9, Math.round(size * 0.22)),
                background: "linear-gradient(135deg, #F59E0B, #10B981)",
                color: "#FFFFFF",
                padding: "1px 6px",
                borderRadius: 999,
                fontWeight: 700,
                letterSpacing: 0.2,
                textTransform: "uppercase",
              }}
            >
              AI
            </span>
          </div>
          {tagline && (
            <div
              style={{
                fontSize: Math.max(10, Math.round(size * 0.25)),
                color: subtextColor,
                fontWeight: 500,
                marginTop: 2,
                lineHeight: 1.2,
              }}
            >
              {tagline}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
