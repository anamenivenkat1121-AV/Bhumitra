/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Mic, MicOff, Volume2, X, Radio, RotateCcw } from "lucide-react";
import { C } from "../data";
import { useT } from "../translations";
import { SpeakButton } from "./SpeakButton";

interface GeminiLiveVoiceModalProps {
  onClose: () => void;
  lang: string;
  profile?: any;
}

type LiveState = "connecting" | "listening" | "speaking" | "paused" | "error";

const LIVE_LABELS = {
  en: {
    brand: "BhuMitra Live Voice",
    connecting: "Connecting to Voice AI...",
    preparing: "Preparing voice session...",
    listening: "Listening... Speak now",
    paused: "Microphone paused",
    speaking: "BhuMitra AI Speaking...",
    micErr: "Microphone access denied or unavailable",
    connErr: "Voice connection unavailable right now.",
    closed: "Voice session closed.",
    initErr: "Voice initialization failed.",
    badge_connecting: "Connecting...",
    badge_listening: "Listening",
    badge_speaking: "Speaking",
    badge_paused: "Paused",
    badge_error: "Connection Error",
    retry: "Reconnect Voice",
  },
  te: {
    brand: "భూమిత్ర లైవ్ వాయిస్",
    connecting: "వాయిస్ AI కి కనెక్ట్ అవుతోంది...",
    preparing: "వాయిస్ సెషన్ సిద్ధమవుతోంది...",
    listening: "వింటున్నాను... ఇప్పుడు మాట్లాడండి",
    paused: "మైక్రోఫోన్ ఆపబడింది",
    speaking: "భూమిత్ర AI మాట్లాడుతోంది...",
    micErr: "మైక్రోఫోన్ అనుమతి లేదు లేదా అందుబాటులో లేదు",
    connErr: "వాయిస్ కనెక్షన్ ప్రస్తుతం అందుబాటులో లేదు.",
    closed: "వాయిస్ సెషన్ ముగిసింది.",
    initErr: "వాయిస్ ప్రారంభం విఫలమైంది.",
    badge_connecting: "కనెక్ట్ అవుతోంది...",
    badge_listening: "వింటోంది",
    badge_speaking: "మాట్లాడుతోంది",
    badge_paused: "ఆపివేయబడింది",
    badge_error: "కనెక్షన్ లోపం",
    retry: "మళ్ళీ కనెక్ట్ చేయండి",
  },
  hi: {
    brand: "भूमित्र लाइव वॉयस",
    connecting: "वॉयस AI से जुड़ रहा है...",
    preparing: "वॉयस सत्र तैयार हो रहा है...",
    listening: "सुन रहा हूँ... अब बोलिए",
    paused: "माइक्रोफ़ोन रुका हुआ है",
    speaking: "भूमित्र AI बोल रहा है...",
    micErr: "माइक्रोफ़ोन की अनुमति नहीं मिली या उपलब्ध नहीं है",
    connErr: "वॉयस कनेक्शन अभी उपलब्ध नहीं है।",
    closed: "वॉयस सत्र बंद हो गया।",
    initErr: "वॉयस शुरू नहीं हो सका।",
    badge_connecting: "जुड़ रहा है...",
    badge_listening: "सुन रहा है",
    badge_speaking: "बोल रहा है",
    badge_paused: "रुका हुआ",
    badge_error: "कनेक्शन त्रुटि",
    retry: "पुनः कनेक्ट करें",
  },
};

export function GeminiLiveVoiceModal({ onClose, lang, profile }: GeminiLiveVoiceModalProps) {
  const t = useT(lang);
  const k = lang === "te" || lang === "hi" ? lang : "en";
  const LTXT = LIVE_LABELS[k];

  const [active, setActive] = useState(true);
  const [liveState, setLiveState] = useState<LiveState>("connecting");
  const [statusText, setStatusText] = useState(LTXT.connecting);
  const [sessionAttempt, setSessionAttempt] = useState(0);
  const [transcript, setTranscript] = useState(
    k === "te"
      ? "నమస్కారం! నేను మీ భూమిత్ర AI లైవ్ సహాయకుడిని. మాట్లాడండి, నేను వింటున్నాను."
      : k === "hi"
      ? "नमस्ते! मैं आपका भूमित्र AI लाइव सहायक हूँ। बोलिए, मैं सुन रहा हूँ।"
      : "Hello! I am BhuMitra Voice AI. Speak naturally in simple words."
  );

  const wsRef = useRef<WebSocket | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const nextPlayTimeRef = useRef<number>(0);
  const activeRef = useRef<boolean>(true);
  const scheduledSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const outputTranscriptBufRef = useRef<string>("");

  const langRule =
    k === "te"
      ? "Speak ONLY in simple village Telugu (తెలుగు). Even if the farmer uses broken words like purugu, mandu, dhar, beej, understand them and reply warmly in Telugu."
      : k === "hi"
      ? "Speak ONLY in simple village Hindi (हिन्दी). Even if the farmer uses short words like khaad, beej, bhav, keeda, understand them and reply warmly in Hindi."
      : "Speak ONLY in simple, friendly Indian English with short clear sentences for farmers.";

  const systemInstructionText = `You are BhuMitra AI, a real-time farming companion. ${langRule} Current context: Farmer ${profile?.name || "Ramesh Naik"} from ${profile?.location || "Telangana"}, crops ${(profile?.crops || ["Cotton"]).join(", ")}. Keep answers brief (2-3 short sentences).`;

  const stopScheduledPlayback = useCallback(() => {
    for (const node of scheduledSourcesRef.current) {
      try {
        node.stop();
        node.disconnect();
      } catch {}
    }
    scheduledSourcesRef.current.clear();
    nextPlayTimeRef.current = 0;
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function startMicrophoneCapture(ws: WebSocket) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            channelCount: 1,
            sampleRate: 16000,
            echoCancellation: true,
            noiseSuppression: true,
          },
        });
        if (!isMounted) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        mediaStreamRef.current = stream;

        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
        audioContextRef.current = audioCtx;

        const source = audioCtx.createMediaStreamSource(stream);
        sourceRef.current = source;

        const processor = audioCtx.createScriptProcessor(4096, 1, 1);
        processorRef.current = processor;

        processor.onaudioprocess = (e) => {
          if (!activeRef.current || ws.readyState !== WebSocket.OPEN) return;
          const inputData = e.inputBuffer.getChannelData(0);

          const pcm16 = new Int16Array(inputData.length);
          for (let i = 0; i < inputData.length; i++) {
            const s = Math.max(-1, Math.min(1, inputData[i]));
            pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
          }

          const uint8 = new Uint8Array(pcm16.buffer);
          let binary = "";
          const len = uint8.byteLength;
          for (let i = 0; i < len; i++) {
            binary += String.fromCharCode(uint8[i]);
          }
          const b64Data = btoa(binary);

          ws.send(JSON.stringify({ type: "audio", audio: b64Data }));
        };

        source.connect(processor);
        processor.connect(audioCtx.destination);

        setLiveState(activeRef.current ? "listening" : "paused");
        setStatusText(activeRef.current ? LTXT.listening : LTXT.paused);
      } catch (micErr) {
        console.error("Microphone access error:", micErr);
        if (isMounted) {
          setStatusText(LTXT.micErr);
          setLiveState("error");
        }
      }
    }

    function initLiveAPI() {
      try {
        setLiveState("connecting");
        setStatusText(LTXT.connecting);

        const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
        const wsUrl = `${protocol}//${window.location.host}/api/live`;
        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
          if (!isMounted) return;
          setStatusText(LTXT.preparing);
          ws.send(
            JSON.stringify({
              type: "setup",
              lang: k,
              systemInstruction: systemInstructionText,
            })
          );
        };

        ws.onmessage = async (event) => {
          if (!isMounted) return;
          try {
            let data: any;
            if (event.data instanceof Blob) {
              const text = await event.data.text();
              data = JSON.parse(text);
            } else {
              data = JSON.parse(event.data);
            }

            if (data.type === "ready") {
              await startMicrophoneCapture(ws);
              return;
            }

            if (data.type === "error") {
              setStatusText(data.message || LTXT.connErr);
              setLiveState("error");
              return;
            }

            if (data.type === "interrupted") {
              stopScheduledPlayback();
              outputTranscriptBufRef.current = "";
              setLiveState(activeRef.current ? "listening" : "paused");
              setStatusText(activeRef.current ? LTXT.listening : LTXT.paused);
              return;
            }

            if (data.type === "text" && data.text) {
              setTranscript(data.text);
            }

            if (data.type === "outputTranscript" && data.text) {
              outputTranscriptBufRef.current = (outputTranscriptBufRef.current + " " + data.text).trim();
              setTranscript(outputTranscriptBufRef.current);
            }

            if (data.type === "audio" && data.audio) {
              setLiveState("speaking");
              setStatusText(LTXT.speaking);
              playAudioChunk(data.audio);
            }

            if (data.type === "turnComplete") {
              outputTranscriptBufRef.current = "";
              const outCtx = outputAudioContextRef.current;
              if (!outCtx || outCtx.currentTime >= nextPlayTimeRef.current - 0.05) {
                setLiveState(activeRef.current ? "listening" : "paused");
                setStatusText(activeRef.current ? LTXT.listening : LTXT.paused);
              }
            }

            if (data.type === "closed") {
              setStatusText(LTXT.closed);
            }
          } catch (err) {
            console.error("Error parsing WebSocket message:", err);
          }
        };

        ws.onerror = () => {
          if (isMounted) {
            setStatusText(LTXT.connErr);
            setLiveState("error");
          }
        };

        ws.onclose = () => {
          if (isMounted) {
            setStatusText((prev) => (prev === LTXT.connErr ? prev : LTXT.closed));
          }
        };
      } catch {
        if (isMounted) {
          setStatusText(LTXT.initErr);
          setLiveState("error");
        }
      }
    }

    initLiveAPI();

    return () => {
      isMounted = false;
      stopScheduledPlayback();
      if (wsRef.current) {
        try { wsRef.current.close(); } catch {}
      }
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (processorRef.current) {
        processorRef.current.disconnect();
      }
      if (sourceRef.current) {
        sourceRef.current.disconnect();
      }
      if (audioContextRef.current) {
        try { audioContextRef.current.close(); } catch {}
      }
      if (outputAudioContextRef.current) {
        try { outputAudioContextRef.current.close(); } catch {}
      }
    };
  }, [sessionAttempt, k]);

  const playAudioChunk = async (base64Audio: string) => {
    try {
      const binaryString = atob(base64Audio);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      const pcm16 = new Int16Array(bytes.buffer);
      const float32 = new Float32Array(pcm16.length);
      for (let i = 0; i < pcm16.length; i++) {
        float32[i] = pcm16[i] / 32768.0;
      }

      if (!outputAudioContextRef.current) {
        outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const outCtx = outputAudioContextRef.current;
      if (outCtx.state === "suspended") {
        await outCtx.resume();
      }

      const audioBuffer = outCtx.createBuffer(1, float32.length, 24000);
      audioBuffer.copyToChannel(float32, 0);

      const sourceNode = outCtx.createBufferSource();
      sourceNode.buffer = audioBuffer;
      sourceNode.connect(outCtx.destination);

      const currentTime = outCtx.currentTime;
      const startTime = Math.max(currentTime, nextPlayTimeRef.current);
      sourceNode.start(startTime);
      nextPlayTimeRef.current = startTime + audioBuffer.duration;
      scheduledSourcesRef.current.add(sourceNode);

      sourceNode.onended = () => {
        scheduledSourcesRef.current.delete(sourceNode);
        if (outCtx.currentTime >= nextPlayTimeRef.current - 0.05) {
          setLiveState(activeRef.current ? "listening" : "paused");
          setStatusText(activeRef.current ? LTXT.listening : LTXT.paused);
        }
      };
    } catch (e) {
      console.error("Audio playback error:", e);
    }
  };

  const toggleMute = () => {
    if (active) {
      activeRef.current = false;
      setActive(false);
      setLiveState("paused");
      setStatusText(LTXT.paused);
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((tr) => (tr.enabled = false));
      }
    } else {
      activeRef.current = true;
      setActive(true);
      setLiveState("listening");
      setStatusText(LTXT.listening);
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((tr) => (tr.enabled = true));
      }
    }
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(14, 43, 30, 0.65)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 16 }}>
      <div style={{ background: C.card, borderRadius: 18, width: "100%", maxWidth: 450, padding: 26, textAlign: "center", border: `1px solid ${C.border}`, boxShadow: "0 16px 40px rgba(0,0,0,0.28)", position: "relative" }}>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("cancel") || "Close"}
          style={{ position: "absolute", top: 14, right: 14, background: C.sky, border: `1px solid ${C.border}`, borderRadius: 10, width: 42, height: 42, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <X size={18} color={C.ink} />
        </button>

        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: C.leafLight, color: C.primary, border: `1px solid ${C.border}`, padding: "5px 12px", borderRadius: 8, fontSize: 12, fontWeight: 700, marginBottom: 12 }}>
          <Radio size={14} className={liveState === "connecting" ? "bhm-spin" : ""} /> {LTXT.brand}
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 14 }}>
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 800,
              padding: "4px 10px",
              borderRadius: 6,
              background:
                liveState === "connecting"
                  ? C.accentLight
                  : liveState === "listening"
                  ? C.leafLight
                  : liveState === "speaking"
                  ? "#FEF3C7"
                  : liveState === "error"
                  ? "#FEE2E2"
                  : C.sky,
              color:
                liveState === "connecting"
                  ? C.accent
                  : liveState === "listening"
                  ? C.primary
                  : liveState === "speaking"
                  ? "#92400E"
                  : liveState === "error"
                  ? "#B91C1C"
                  : C.inkSoft,
            }}
          >
            {liveState === "connecting" && LTXT.badge_connecting}
            {liveState === "listening" && LTXT.badge_listening}
            {liveState === "speaking" && LTXT.badge_speaking}
            {liveState === "paused" && LTXT.badge_paused}
            {liveState === "error" && LTXT.badge_error}
          </span>
        </div>

        <div style={{ fontWeight: 800, fontSize: 20, color: C.ink, marginBottom: 4 }}>
          {t("live_voice_title") || "Live Voice Assistant"}
        </div>
        <div style={{ fontSize: 13, color: liveState === "error" ? "#B91C1C" : C.inkSoft, marginBottom: 20, fontWeight: liveState === "error" ? 700 : 500 }}>
          {statusText}
        </div>

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 6, height: 52, marginBottom: 20 }}>
          {[40, 70, 100, 60, 85, 50, 90, 65].map((h, i) => (
            <div
              key={i}
              style={{
                width: 6,
                height: liveState === "listening" ? `${h}%` : liveState === "speaking" ? `${Math.min(100, h * 1.15)}%` : "18%",
                background: liveState === "speaking" ? C.accent : liveState === "listening" ? C.leaf : liveState === "error" ? "#FCA5A5" : C.border,
                borderRadius: 4,
                transition: "height 0.2s ease-in-out",
              }}
            />
          ))}
        </div>

        <div style={{ background: C.paper, border: `1px solid ${C.border}`, borderRadius: 12, padding: 14, fontSize: 14, color: C.ink, marginBottom: 22, minHeight: 82, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, lineHeight: 1.5, position: "relative" }}>
          {liveState === "speaking" && (
            <div style={{ position: "absolute", top: 6, right: 8, display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: C.accent, fontWeight: 700 }}>
              <Volume2 size={13} /> {LTXT.badge_speaking}
            </div>
          )}
          <div>&ldquo;{transcript}&rdquo;</div>
          <SpeakButton text={transcript} lang={k} id="live-transcript-speak" compact />
        </div>

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 14 }}>
          {liveState === "error" ? (
            <button
              type="button"
              onClick={() => setSessionAttempt((a) => a + 1)}
              style={{
                height: 48,
                padding: "0 20px",
                borderRadius: 14,
                background: C.primary,
                border: "none",
                color: "#fff",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              <RotateCcw size={18} />
              <span>{LTXT.retry}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={active ? t("mute") : t("unmute")}
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: active ? C.primary : C.danger,
                border: "none",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              {active ? <Mic size={26} /> : <MicOff size={26} />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

