// Speech utility combining server-side Gemini 3.8 Flash Lite TTS with native Web Speech fallback

const ttsAudioCache = new Map<string, string>();
let activeAudioElement: HTMLAudioElement | null = null;
let activePlayId: string | null = null;

function notifySpeechState(playId: string | null) {
  activePlayId = playId;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("bhm-speech-state", { detail: { activePlayId: playId } }));
  }
}

export function getActiveSpeechId(): string | null {
  return activePlayId;
}

export function cleanSpeechText(text: string): string {
  return String(text || "")
    .replace(/[*#_`~>]/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/\n+/g, ". ")
    .replace(/\s+/g, " ")
    .trim();
}

export function stopFarmerSpeech() {
  if (activeAudioElement) {
    try {
      activeAudioElement.pause();
      activeAudioElement.currentTime = 0;
    } catch {}
    activeAudioElement = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
  notifySpeechState(null);
}

function findMatchingBrowserVoice(lang: string): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;
  const targetPrefix = lang === "te" ? "te" : lang === "hi" ? "hi" : "en";
  return (
    voices.find((v) => v.lang.toLowerCase() === `${targetPrefix}-in`) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix)) ||
    null
  );
}

function speakWithBrowserSynthesis(text: string, lang: string, playId: string, onEnd?: () => void): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const bcp = lang === "te" ? "te-IN" : lang === "hi" ? "hi-IN" : "en-IN";
    const voice = findMatchingBrowserVoice(lang);
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang;
    } else {
      u.lang = bcp;
    }
    u.rate = lang === "te" || lang === "hi" ? 0.88 : 0.96;
    u.onend = () => {
      if (activePlayId === playId) notifySpeechState(null);
      onEnd?.();
    };
    u.onerror = () => {
      if (activePlayId === playId) notifySpeechState(null);
      onEnd?.();
    };
    (window as any).__bhmUtterance = u;
    notifySpeechState(playId);
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}

export interface SpeakCallbacks {
  onLoading?: (loading: boolean) => void;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

export async function speakFarmerText(
  rawText: string,
  lang: string,
  playId: string,
  callbacks: SpeakCallbacks = {}
): Promise<void> {
  const cleaned = cleanSpeechText(rawText).slice(0, 800);
  if (!cleaned) return;

  // Toggle stop if clicking the currently playing button
  if (activePlayId === playId) {
    stopFarmerSpeech();
    callbacks.onEnd?.();
    return;
  }

  stopFarmerSpeech();

  const cacheKey = `${lang}::${cleaned}`;
  const playBase64Wav = (b64: string) => {
    const audio = new Audio(`data:audio/wav;base64,${b64}`);
    activeAudioElement = audio;
    audio.onended = () => {
      if (activeAudioElement === audio) activeAudioElement = null;
      if (activePlayId === playId) notifySpeechState(null);
      callbacks.onEnd?.();
    };
    audio.onerror = () => {
      if (activeAudioElement === audio) activeAudioElement = null;
      if (activePlayId === playId) notifySpeechState(null);
      callbacks.onError?.("Audio playback failed");
    };
    notifySpeechState(playId);
    callbacks.onStart?.();
    audio.play().catch(() => {
      speakWithBrowserSynthesis(cleaned, lang, playId, callbacks.onEnd);
    });
  };

  if (ttsAudioCache.has(cacheKey)) {
    playBase64Wav(ttsAudioCache.get(cacheKey)!);
    return;
  }

  // Prefer native voice immediately if this device has a matching local regional voice (zero server latency)
  const localVoice = findMatchingBrowserVoice(lang);
  if (localVoice) {
    callbacks.onStart?.();
    const ok = speakWithBrowserSynthesis(cleaned, lang, playId, callbacks.onEnd);
    if (ok) return;
  }

  // Otherwise use Gemini 3.8 Flash Lite TTS server endpoint for natural Telugu / Hindi / Indian English speech
  callbacks.onLoading?.(true);
  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: cleaned, lang }),
    });
    const data = await res.json();
    callbacks.onLoading?.(false);

    if (res.ok && data?.success && data?.audioBase64) {
      if (ttsAudioCache.size >= 24) {
        const firstKey = ttsAudioCache.keys().next().value;
        if (firstKey) ttsAudioCache.delete(firstKey);
      }
      ttsAudioCache.set(cacheKey, data.audioBase64);
      playBase64Wav(data.audioBase64);
      return;
    }

    // Last-chance fallback to browser synthesis even if voice wasn't listed explicitly
    const ok = speakWithBrowserSynthesis(cleaned, lang, playId, callbacks.onEnd);
    if (ok) {
      callbacks.onStart?.();
      return;
    }
    callbacks.onError?.(data?.error || "Voice playback unavailable");
  } catch (err: any) {
    callbacks.onLoading?.(false);
    const ok = speakWithBrowserSynthesis(cleaned, lang, playId, callbacks.onEnd);
    if (ok) {
      callbacks.onStart?.();
      return;
    }
    callbacks.onError?.(err?.message || "Voice playback failed");
  }
}
