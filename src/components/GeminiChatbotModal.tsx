import React, { useState, useRef, useEffect } from "react";
import { Bot, Send, X, Loader2, Sparkles, AlertTriangle, RotateCcw } from "lucide-react";
import { C } from "../data";
import { FEATURE_IMAGES } from "../data/visualAssets";
import { SpeakButton } from "./SpeakButton";
import { useT } from "../translations";

interface ChatMsg {
  role: "user" | "model";
  text: string;
  isError?: boolean;
  retryPrompt?: string;
}

const VISUAL_CHIPS = [
  {
    id: "mandi",
    img: FEATURE_IMAGES.mandi,
    query: { en: "Show mandi prices", te: "మండి ధరలు చూపించు", hi: "मंडी भाव दिखाएं" },
    label: { en: "Mandi Rates", te: "మండి ధరలు", hi: "मंडी भाव" },
  },
  {
    id: "pest",
    img: FEATURE_IMAGES.pest,
    query: { en: "Cotton pest care spray dose", te: "పత్తిలో పురుగు మందు మోతాదు చెప్పండి", hi: "कपास में कीट व दवा की मात्रा बताएं" },
    label: { en: "Pest Care", te: "పురుగు మందు", hi: "कीट दवा" },
  },
  {
    id: "fertilizer",
    img: FEATURE_IMAGES.fertilizer,
    query: { en: "Which fertilizer is best for my crop?", te: "నా పంటకు ఏ ఎరువు వేయాలి?", hi: "मेरी फसल के लिए कौन सी खाद डालें?" },
    label: { en: "Fertilizer", te: "ఎరువులు", hi: "खाद-उर्वरक" },
  },
  {
    id: "tractor",
    img: FEATURE_IMAGES.tractor,
    query: { en: "Open equipment rental", te: "యంత్రాల అద్దె చూపించు", hi: "ट्रैक्टर व मशीन किराया दिखाएं" },
    label: { en: "Tractors", te: "ట్రాక్టర్ అద్దె", hi: "ट्रैक्टर किराया" },
  },
];

export function GeminiChatbotModal({ onClose, profile, lang, go }: any) {
  const t = useT(lang);
  const k = lang === "te" || lang === "hi" ? lang : "en";
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "model",
      text:
        k === "te"
          ? "నమస్కారం! నేను మీ భూమిత్ర AI వ్యవసాయ మిత్ర. చిన్న పదాలు లేదా మీ భాషలో పంట, పురుగు మందు, ఎరువు, మండి ధర లేదా ట్రాక్టర్ అద్దె గురించి అడగండి."
          : k === "hi"
          ? "नमस्ते! मैं आपका भूमित्र AI कृषि सहायक हूँ। आसान शब्दों में अपनी फसल, कीट दवा, खाद, मंडी भाव या ट्रैक्टर किराए के बारे में पूछें।"
          : "Hello! I am BhuMitra AI. Ask about crops, pests, fertilizer, mandi prices, or say simple words like 'purugu', 'khaad', 'tractor', or 'mandi'.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const send = async (overrideText?: string) => {
    const raw = typeof overrideText === "string" ? overrideText : input;
    if (!raw.trim() || loading) return;
    const userText = raw.trim();
    if (typeof overrideText !== "string") setInput("");

    const baseHistory = messages.filter((m) => !m.isError);
    const newMsgs: ChatMsg[] = [...baseHistory, { role: "user", text: userText }];
    setMessages(newMsgs);
    setLoading(true);

    try {
      // Step 1: Broken-word / Regional Phonetic Intent Classification (Server-Side)
      const nlpRes = await fetch("/api/nlp/intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: userText, lang: k }),
      });

      if (nlpRes.ok) {
        const nlp = await nlpRes.json();
        if (nlp?.screen && nlp.confidence >= 0.72 && go) {
          setMessages([...newMsgs, { role: "model", text: nlp.reply || nlp.screen }]);
          setLoading(false);
          setTimeout(() => {
            onClose();
            go(nlp.screen);
          }, 550);
          return;
        }
      }

      // Step 2: Live Server-Side Gemini Agronomy Q&A (Strict Selected Language + Village Vocabulary)
      const systemPrompt = `You are Bhumitra, an Indian farming companion. Farmer profile: location ${profile?.location || "Telangana"}, farm size ${profile?.farmSize || "3 acres"}, soil type ${profile?.soilType || "Black soil"}, crops ${(profile?.crops || ["Cotton", "Paddy"]).join(", ")}. Answer ONLY in ${k === "te" ? "simple Telugu (తెలుగు)" : k === "hi" ? "simple Hindi (हिन्दी)" : "simple Indian English"} using short sentences and simple village words.`;

      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: userText,
          lang: k,
          systemInstruction: systemPrompt,
          history: newMsgs.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const errMsg =
          data?.error ||
          (k === "te"
            ? "AI సర్వర్ అందుబాటులో లేదు. దయచేసి మళ్ళీ ప్రయత్నించండి."
            : k === "hi"
            ? "AI सेवा अभी उपलब्ध नहीं है। कृपया पुनः प्रयास करें।"
            : "AI service is currently unavailable. Please try again.");
        setMessages([...newMsgs, { role: "model", text: errMsg, isError: true, retryPrompt: userText }]);
        setLoading(false);
        return;
      }

      const reply = data?.text || "";
      if (!reply) {
        throw new Error("Empty AI response");
      }
      setMessages([...newMsgs, { role: "model", text: reply }]);
    } catch {
      const netErr =
        k === "te"
          ? "నెట్‌వర్క్ లేదా AI సర్వర్ కనెక్ట్ కాలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి."
          : k === "hi"
          ? "नेटवर्क या AI सर्वर से संपर्क नहीं हो सका। कृपया पुनः प्रयास करें।"
          : "Could not reach the AI server. Check your connection and retry.";
      setMessages([...newMsgs, { role: "model", text: netErr, isError: true, retryPrompt: userText }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(14, 43, 30, 0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 16 }}>
      <div style={{ background: C.card, borderRadius: 16, width: "100%", maxWidth: 600, height: "84vh", display: "flex", flexDirection: "column", overflow: "hidden", border: `1px solid ${C.border}`, boxShadow: "0 16px 40px rgba(14,43,30,0.22)" }}>
        <div style={{ background: C.primary, color: "#fff", padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Bot size={20} color="#fff" />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 16, display: "flex", alignItems: "center", gap: 6 }}>
                {k === "te" ? "భూమిత్ర చాట్ సహాయకుడు" : k === "hi" ? "भूमित्र चैट सहायक" : "BhuMitra Assistant"}
                <Sparkles size={14} color="#FDE047" />
              </div>
              <div style={{ fontSize: 11.5, opacity: 0.85 }}>
                {k === "te" ? "చిన్న పదాలు కూడా అర్థం చేసుకుని సమాధానం చెప్తుంది" : k === "hi" ? "सरल शब्दों को भी समझकर जवाब देता है" : "Understands simple & local farming words"}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("cancel") || "Close"}
            style={{ background: "rgba(255,255,255,0.16)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, width: 40, height: 40, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <X size={18} color="#fff" />
          </button>
        </div>

        <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 12, background: C.paper }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: "flex", gap: 10, justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
              {m.role === "model" && (
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: m.isError ? "#FEE2E2" : C.leafLight,
                    border: `1px solid ${m.isError ? "#FCA5A5" : C.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {m.isError ? <AlertTriangle size={16} color="#B91C1C" /> : <Bot size={16} color={C.primary} />}
                </div>
              )}
              <div
                style={{
                  maxWidth: "80%",
                  padding: "10px 14px",
                  borderRadius: 12,
                  fontSize: 14,
                  lineHeight: 1.55,
                  background: m.role === "user" ? C.primary : m.isError ? "#FEF2F2" : "#fff",
                  color: m.role === "user" ? "#fff" : m.isError ? "#991B1B" : C.ink,
                  border: m.role === "model" ? `1px solid ${m.isError ? "#FCA5A5" : C.border}` : "none",
                  whiteSpace: "pre-line",
                }}
              >
                <div>{m.text}</div>
                {m.role === "model" && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
                    <SpeakButton text={m.text} lang={k} id={`chatbot-msg-${i}`} compact />
                    {m.isError && m.retryPrompt && (
                      <button
                        type="button"
                        onClick={() => send(m.retryPrompt)}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          padding: "5px 10px",
                          minHeight: 36,
                          borderRadius: 8,
                          background: "#B91C1C",
                          color: "#fff",
                          border: "none",
                          fontSize: 12,
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        <RotateCcw size={13} />
                        <span>{t("retry_btn") || (k === "te" ? "మళ్ళీ ప్రయత్నించండి" : k === "hi" ? "पुनः प्रयास" : "Retry")}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: C.leafLight, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Bot size={16} color={C.primary} />
              </div>
              <div style={{ background: "#fff", padding: "10px 14px", borderRadius: 12, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: C.inkSoft }}>
                <Loader2 size={15} className="bhm-spin" /> {k === "te" ? "ఆలోచిస్తోంది..." : k === "hi" ? "सोच रहा है..." : "Thinking..."}
              </div>
            </div>
          )}
        </div>

        {/* Visual Picture Quick Topics */}
        <div style={{ padding: "8px 12px", background: C.sky, borderTop: `1px solid ${C.border}`, display: "flex", gap: 8, overflowX: "auto" }}>
          {VISUAL_CHIPS.map((vc) => (
            <button
              key={vc.id}
              type="button"
              onClick={() => send(vc.query[k])}
              style={{
                flexShrink: 0,
                padding: "4px 10px 4px 4px",
                borderRadius: 10,
                border: `1px solid ${C.border}`,
                background: "#fff",
                color: C.primary,
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <img src={vc.img} alt={vc.label[k]} style={{ width: 24, height: 24, borderRadius: 6, objectFit: "cover" }} />
              <span>{vc.label[k]}</span>
            </button>
          ))}
        </div>

        <div style={{ padding: 12, background: C.card, borderTop: `1px solid ${C.border}`, display: "flex", gap: 8 }}>
          <input
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder={k === "te" ? "చిన్న పదాలు అయినా టైప్ చేయండి (ఉదా: పురుగు మందు)..." : k === "hi" ? "सरल शब्द लिखें (उदा: कीट दवा, खाद, मंडी)..." : "Type simple words (e.g. cotton spray, mandi rate)..."}
            style={{ flex: 1, minHeight: 44, padding: "10px 14px", borderRadius: 10, border: `1px solid ${C.border}`, fontSize: 14, outline: "none", color: C.ink }}
          />
          <button
            type="button"
            onClick={() => send()}
            disabled={!input.trim() || loading}
            aria-label={t("send") || "Send"}
            style={{ background: input.trim() ? C.primary : C.border, color: "#fff", border: "none", borderRadius: 10, minWidth: 48, minHeight: 44, padding: "0 16px", cursor: input.trim() ? "pointer" : "not-allowed", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

