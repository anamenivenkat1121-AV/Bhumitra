import React, { useEffect, useId, useState } from "react";
import { Loader2, Volume2, VolumeX } from "lucide-react";
import { C } from "../data";
import { getActiveSpeechId, speakFarmerText, stopFarmerSpeech } from "../utils/speech";

interface SpeakButtonProps {
  text: string;
  lang: string;
  id?: string;
  compact?: boolean;
  darkBg?: boolean;
  labelOverride?: string;
  className?: string;
}

export function SpeakButton({
  text,
  lang,
  id,
  compact = false,
  darkBg = false,
  labelOverride,
  className = "",
}: SpeakButtonProps) {
  const autoId = useId();
  const playId = id || `speak-${autoId}`;
  const [activeId, setActiveId] = useState<string | null>(() => getActiveSpeechId());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ activePlayId: string | null }>;
      setActiveId(custom.detail?.activePlayId || null);
    };
    window.addEventListener("bhm-speech-state", handler);
    return () => window.removeEventListener("bhm-speech-state", handler);
  }, []);

  const isPlaying = activeId === playId;

  const listenLabel =
    labelOverride ||
    (lang === "te" ? "వినండి" : lang === "hi" ? "सुनें" : "Listen");
  const stopLabel =
    lang === "te" ? "ఆపండి" : lang === "hi" ? "रोकें" : "Stop";

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) {
      stopFarmerSpeech();
      return;
    }
    speakFarmerText(text, lang, playId, {
      onLoading: setLoading,
      onEnd: () => setLoading(false),
      onError: () => setLoading(false),
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isPlaying ? stopLabel : listenLabel}
      title={isPlaying ? stopLabel : listenLabel}
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        minHeight: compact ? 36 : 40,
        padding: compact ? "5px 10px" : "6px 12px",
        borderRadius: 10,
        border: darkBg
          ? "1px solid rgba(255,255,255,0.28)"
          : `1px solid ${isPlaying ? C.primary : C.border}`,
        background: isPlaying
          ? darkBg
            ? C.accent
            : C.primary
          : darkBg
          ? "rgba(255,255,255,0.14)"
          : "#FFFFFF",
        color: isPlaying || darkBg ? "#FFFFFF" : C.primary,
        fontSize: compact ? 12 : 12.5,
        fontWeight: 700,
        cursor: loading ? "wait" : "pointer",
        flexShrink: 0,
        whiteSpace: "nowrap",
        transition: "all 0.15s ease",
      }}
    >
      {loading ? (
        <Loader2 size={14} className="bhm-spin" />
      ) : isPlaying ? (
        <VolumeX size={14} />
      ) : (
        <Volume2 size={14} />
      )}
      <span>{isPlaying ? stopLabel : listenLabel}</span>
    </button>
  );
}
