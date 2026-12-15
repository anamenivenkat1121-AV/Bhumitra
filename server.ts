import express from "express";
import http from "http";
import path from "path";
import fs from "fs";
import { GoogleGenAI, Modality, ThinkingLevel, Type, type LiveServerMessage } from "@google/genai";
import { WebSocketServer, WebSocket } from "ws";
import dotenv from "dotenv";

dotenv.config();

// Prevent uncaught errors from crashing Cloud Run service
process.on("uncaughtException", (err) => {
  console.error("Uncaught exception in Bhumitra server:", err);
});
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled rejection in Bhumitra server:", reason);
});

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: "25mb" }));

type SupportedLang = "en" | "te" | "hi";

function normalizeLang(lang: unknown): SupportedLang {
  if (lang === "te" || lang === "hi") return lang;
  return "en";
}

function getGoogleMapsPublicKey(): string {
  return (
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    ""
  ).trim();
}

// Server-side Gemini initialization
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function getGeminiLiveClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      apiVersion: "v1beta",
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function getLocalizedErrorMsg(
  code: "API_KEY_MISSING" | "API_KEY_INVALID" | "QUOTA_EXCEEDED" | "UPSTREAM_ERROR",
  lang: SupportedLang
): string {
  const msgs: Record<typeof code, Record<SupportedLang, string>> = {
    API_KEY_MISSING: {
      en: "AI service key (GEMINI_API_KEY) is missing on the server. Add it in Settings > Secrets and try again.",
      te: "సర్వర్‌లో AI కీ (GEMINI_API_KEY) సెటప్ చేయబడలేదు. దయచేసి Settings > Secrets లో కీ జోడించి మళ్ళీ ప్రయత్నించండి.",
      hi: "सर्वर पर AI कुंजी (GEMINI_API_KEY) सेट नहीं है। कृपया Settings > Secrets में कुंजी जोड़कर फिर प्रयास करें।",
    },
    API_KEY_INVALID: {
      en: "Server AI key (GEMINI_API_KEY) is invalid or restricted. Check Settings > Secrets.",
      te: "సర్వర్ AI కీ చెల్లనిదిగా ఉంది లేదా పరిమితం చేయబడింది. Settings > Secrets తనిఖీ చేయండి.",
      hi: "सर्वर AI कुंजी अमान्य है। कृपया Settings > Secrets जांचें।",
    },
    QUOTA_EXCEEDED: {
      en: "AI service is busy or quota limit reached. Please wait a moment and tap Retry.",
      te: "AI సేవ ప్రస్తుతం బిజీగా ఉంది లేదా కోటా ముగిసింది. కొద్దిసేపటి తర్వాత మళ్ళీ ప్రయత్నించండి.",
      hi: "AI सेवा अभी व्यस्त है या सीमा पूरी हो गई है। कृपया थोड़ी देर बाद पुनः प्रयास करें।",
    },
    UPSTREAM_ERROR: {
      en: "Could not reach AI service right now. Check connection and tap Retry.",
      te: "ప్రస్తుతం AI సేవను సంప్రదించలేకపోయాము. దయచేసి మళ్ళీ ప్రయత్నించండి.",
      hi: "अभी AI सेवा से संपर्क नहीं हो सका। कृपया फिर से प्रयास करें।",
    },
  };
  return msgs[code][lang];
}

function classifyGeminiError(err: any, lang: SupportedLang) {
  const statusNum = Number(err?.status || err?.code || 0);
  const rawMsg = String(err?.message || "");
  if (statusNum === 401 || statusNum === 403 || /api key|permission|unauthenticated|forbidden/i.test(rawMsg)) {
    return {
      status: statusNum === 403 ? 403 : 401,
      errorCode: "API_KEY_INVALID" as const,
      error: getLocalizedErrorMsg("API_KEY_INVALID", lang),
    };
  }
  if (statusNum === 429 || /quota|resource_exhausted|rate limit/i.test(rawMsg)) {
    return {
      status: 429,
      errorCode: "QUOTA_EXCEEDED" as const,
      error: getLocalizedErrorMsg("QUOTA_EXCEEDED", lang),
    };
  }
  return {
    status: 502,
    errorCode: "UPSTREAM_ERROR" as const,
    error: getLocalizedErrorMsg("UPSTREAM_ERROR", lang),
  };
}

// Health check endpoints for Cloud Run and monitoring
app.get(["/healthz", "/_ah/health", "/health"], (_req, res) => {
  res.status(200).send("OK");
});

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "Bhumitra AI Backend",
    aiConfigured: Boolean((process.env.GEMINI_API_KEY || "").trim()),
    mapsConfigured: Boolean(getGoogleMapsPublicKey()),
    time: new Date().toISOString(),
  });
});

// Public client configuration (never exposes GEMINI_API_KEY)
app.get("/api/public-config", (_req, res) => {
  res.json({
    googleMapsApiKey: getGoogleMapsPublicKey(),
    aiConfigured: Boolean((process.env.GEMINI_API_KEY || "").trim()),
  });
});

function buildAssistantSystemInstruction(selectedLang: SupportedLang, customInstruction?: string): string {
  const strictLanguageRule =
    selectedLang === "te"
      ? "CRITICAL LANGUAGE RULE: Reply ONLY in simple, everyday Telugu script (తెలుగు) that any village farmer can easily understand. Use short sentences, simple numbers, and clear bullet points. Do NOT answer in English unless a chemical product name is needed alongside Telugu."
      : selectedLang === "hi"
      ? "CRITICAL LANGUAGE RULE: Reply ONLY in simple, everyday Hindi script (हिन्दी) that any village farmer can easily understand. Use short sentences, simple numbers, and clear bullet points. Do NOT answer in English unless a chemical name is needed alongside Hindi."
      : "CRITICAL LANGUAGE RULE: Reply ONLY in simple, everyday Indian English with short sentences and clear bullet points.";

  if (customInstruction && customInstruction.trim()) {
    return `${customInstruction.trim()}\n\n${strictLanguageRule}`;
  }

  return `You are BhuMitra AI (భూమిత్ర / भूमित्र), a patient, warm farming advisor for Indian farmers, including farmers who know only basic words.
You also understand broken words, typos, and regional phonetics (e.g. 'purugu'/'keeda' = pest, 'mandu'/'dawai' = medicine/spray, 'bhav'/'dhar' = market price, 'khaad'/'eruvu' = fertilizer, 'matti' = soil, 'boru' = borewell).
When giving fertilizer advice, cover:
1. Simple chemical & organic options with clear dosage per acre.
2. Easy step-by-step usage & safety precautions.
3. Practical local timing and irrigation notes.
${strictLanguageRule}`;
}

function buildAssistantContents(prompt: string | undefined, image: any, history: any): any[] {
  const contents: any[] = [];
  const trimmedPrompt = (prompt || "").trim();

  if (Array.isArray(history) && history.length > 0) {
    const normalizedHistory = history
      .map((msg) => ({
        role: msg?.role === "user" ? "user" : "model",
        text: String(msg?.text || msg?.content || "").trim(),
      }))
      .filter((msg) => msg.text.length > 0);

    while (normalizedHistory.length > 0 && normalizedHistory[0].role === "model") {
      normalizedHistory.shift();
    }

    if (
      normalizedHistory.length > 0 &&
      normalizedHistory[normalizedHistory.length - 1].role === "user" &&
      trimmedPrompt &&
      normalizedHistory[normalizedHistory.length - 1].text === trimmedPrompt
    ) {
      normalizedHistory.pop();
    }

    for (const msg of normalizedHistory) {
      const prev = contents[contents.length - 1];
      if (prev && prev.role === msg.role) {
        prev.parts.push({ text: msg.text });
      } else {
        contents.push({
          role: msg.role,
          parts: [{ text: msg.text }],
        });
      }
    }
  }

  const currentParts: any[] = [];
  if (image && image.data) {
    currentParts.push({
      inlineData: {
        mimeType: image.mimeType || "image/jpeg",
        data: image.data,
      },
    });
  }
  if (trimmedPrompt) {
    currentParts.push({ text: trimmedPrompt });
  }

  if (currentParts.length > 0) {
    const prev = contents[contents.length - 1];
    if (prev && prev.role === "user") {
      prev.parts.push(...currentParts);
    } else {
      contents.push({
        role: "user",
        parts: currentParts,
      });
    }
  }

  return contents;
}

const ASSISTANT_CANDIDATE_MODELS = ["gemini-4-hydrogen", "gemini-3.1-flash-lite"];

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
    promise
      .then((val) => {
        clearTimeout(timer);
        resolve(val);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

// Fast broken-word / Tenglish / Hinglish / regional phonetic pre-matcher
type IntentScreen =
  | "home"
  | "crop"
  | "pest"
  | "fertilizer"
  | "market"
  | "soil"
  | "equipment"
  | "cattle"
  | "schemes"
  | "finance"
  | "experts"
  | "community";

interface LocalIntentMatch {
  action: "navigate" | "answer";
  targetScreen?: IntentScreen;
  cropKey?: string;
  confidence: number;
  feedback: Record<SupportedLang, string>;
}

const CROP_STEMS: Array<{ cropKey: string; tokens: string[] }> = [
  { cropKey: "cotton", tokens: ["cotton", "patti", "kapas", "rui", "bt", "పత్తి", "దూది", "कपास"] },
  { cropKey: "paddy", tokens: ["paddy", "rice", "vari", "dhan", "dhanya", "వరి", "ధాన్యం", "धान", "चावल"] },
  { cropKey: "chilli", tokens: ["chilli", "mirchi", "mirapa", "mirch", "మిర్చి", "మిరప", "मिर्च"] },
  { cropKey: "maize", tokens: ["maize", "corn", "makka", "mokka", "jonna", "మొక్కజొన్న", "मक्का"] },
  { cropKey: "groundnut", tokens: ["groundnut", "peanut", "palli", "verusenaga", "moongfali", "mungfali", "వేరుశనగ", "పల్లీ", "मूंगफली"] },
  { cropKey: "chickpea", tokens: ["chickpea", "gram", "chana", "senaga", "shanaga", "శనగ", "శెనగ", "चना"] },
  { cropKey: "turmeric", tokens: ["turmeric", "pasupu", "haldi", "పసుపు", "हल्दी"] },
  { cropKey: "wheat", tokens: ["wheat", "godhuma", "gehu", "గోధుమ", "गेहूं", "गेहूँ"] },
  { cropKey: "sugarcane", tokens: ["sugarcane", "cheruku", "ganna", "చెరకు", "गन्ना"] },
  { cropKey: "tomato", tokens: ["tomato", "tamata", "టమాటా", "टमाटर"] },
  { cropKey: "onion", tokens: ["onion", "ulli", "pyaj", "pyaz", "ఉల్లి", "प्याज"] },
];

const SCREEN_STEMS: Array<{
  screen: IntentScreen;
  tokens: string[];
  feedback: Record<SupportedLang, string>;
}> = [
  {
    screen: "pest",
    tokens: ["pest", "bug", "worm", "insect", "disease", "spot", "curl", "purugu", "mandu", "tegu", "rog", "keed", "kida", "sundi", "dawai", "spray", "scan", "leaf", "పురుగు", "తెగులు", "రోగ", "ఆకు", "मच्छर", "कीट", "रोग", "सुंडी", "दवा", "पत्ती"],
    feedback: {
      en: "Opening Pest & Leaf Scanner",
      te: "ఆకు & పురుగుల స్కానర్ తెరుస్తున్నాను",
      hi: "पत्ती व कीट स्कैनर खोल रहा हूँ",
    },
  },
  {
    screen: "fertilizer",
    tokens: ["fert", "urea", "dap", "potash", "npk", "manure", "compost", "eruvu", "khaad", "khad", "yuria", "ఎరువు", "యూరియా", "పొటాష్", "खाद", "उर्वरक", "यूरिया"],
    feedback: {
      en: "Opening Fertilizer Store & Guide",
      te: "ఎరువుల సలహా & స్టోర్ తెరుస్తున్నాను",
      hi: "खाद सलाह और स्टोर खोल रहा हूँ",
    },
  },
  {
    screen: "market",
    tokens: ["market", "mandi", "rate", "price", "sell", "bhav", "dam", "dhar", "dhara", "retu", "bech", "ammu", "మార్కెట్", "మండి", "ధర", "రేటు", "అమ్మ", "मंडी", "भाव", "रेट", "बेच"],
    feedback: {
      en: "Opening Mandi Market Rates",
      te: "మండి ధరల విభాగం తెరుస్తున్నాను",
      hi: "मंडी भाव अनुभाग खोल रहा हूँ",
    },
  },
  {
    screen: "soil",
    tokens: ["soil", "lab", "test", "ph", "matti", "mitti", "bhusara", "mrida", "మట్టి", "భూసార", "నేల", "मिट्टी", "मृदा", "लैब"],
    feedback: {
      en: "Opening Soil Health & Labs",
      te: "భూసార పరీక్ష ల్యాబ్స్ తెరుస్తున్నాను",
      hi: "मृदा परीक्षण लैब खोल रहा हूँ",
    },
  },
  {
    screen: "equipment",
    tokens: ["equip", "tractor", "rent", "tool", "motor", "pump", "bore", "solar", "harvester", "rotavator", "tiller", "sprayer", "yantra", "addhe", "kiraya", "ట్రాక్టర్", "యంత్ర", "అద్దె", "మోటార్", "బోర్", "సోలార్", "ट्रैक्टर", "किराया", "मोटर", "पंप"],
    feedback: {
      en: "Opening Tractor & Pump Rental",
      te: "ట్రాక్టర్ & మోటార్ల అద్దె తెరుస్తున్నాను",
      hi: "ट्रैक्टर और पंप किराया खोल रहा हूँ",
    },
  },
  {
    screen: "cattle",
    tokens: ["cattle", "cow", "buffalo", "goat", "sheep", "milk", "dairy", "vet", "poultry", "pashu", "aavu", "gedhe", "paalu", "gai", "bhains", "doodh", "bakri", "పశు", "ఆవు", "గేదె", "పాలు", "వైద్య", "पशु", "गाय", "भैंस", "दूध", "बकरी"],
    feedback: {
      en: "Opening Livestock & Vet Care",
      te: "పశుసంవర్ధక & వైద్యం తెరుస్తున్నాను",
      hi: "पशुपालन व डॉक्टर अनुभाग खोल रहा हूँ",
    },
  },
  {
    screen: "schemes",
    tokens: ["scheme", "subsidy", "govt", "kisan", "bima", "bharosa", "yojana", "sarkar", "pathakam", "ప్రభుత్వ", "పథక", "సబ్సిడీ", "కిసాన్", "योजना", "सब्सिडी", "सरकार", "किसान"],
    feedback: {
      en: "Opening Government Schemes",
      te: "ప్రభుత్వ పథకాలు తెరుస్తున్నాను",
      hi: "सरकारी योजनाएं खोल रहा हूँ",
    },
  },
  {
    screen: "finance",
    tokens: ["loan", "finance", "credit", "kcc", "bank", "emi", "runam", "appu", "karz", "byaj", "రుణం", "అప్పు", "లోన్", "బ్యాంక్", "ऋण", "लोन", "कर्ज", "ब्याज", "बैंक"],
    feedback: {
      en: "Opening KCC & Farm Loans",
      te: "వ్యవసాయ రుణాల విభాగం తెరుస్తున్నాను",
      hi: "कृषि ऋण एवं KCC अनुभाग खोल रहा हूँ",
    },
  },
  {
    screen: "experts",
    tokens: ["expert", "doctor", "agronom", "call", "consult", "salah", "nipun", "వైద్య", "నిపుణ", "सलाह", "विशेषज्ञ"],
    feedback: {
      en: "Opening Agri Experts",
      te: "వ్యవసాయ నిపుణులను తెరుస్తున్నాను",
      hi: "कृषि विशेषज्ञ अनुभाग खोल रहा हूँ",
    },
  },
  {
    screen: "community",
    tokens: ["communit", "forum", "group", "post", "other farmer", "సంఘం", "समुदाय"],
    feedback: {
      en: "Opening Farmer Community",
      te: "రైతు సంఘం తెరుస్తున్నాను",
      hi: "किसान समुदाय खोल रहा हूँ",
    },
  },
];

function matchBrokenFarmerPhrase(text: string): LocalIntentMatch | null {
  const q = text.toLowerCase().trim();
  if (!q) return null;

  let detectedCrop: string | undefined;
  for (const item of CROP_STEMS) {
    if (item.tokens.some((tok) => q.includes(tok))) {
      detectedCrop = item.cropKey;
      break;
    }
  }

  for (const item of SCREEN_STEMS) {
    if (item.tokens.some((tok) => q.includes(tok))) {
      const wantsOpen =
        q.split(/\s+/).length <= 4 ||
        /(open|show|go|take|teruv|chup|khol|dikha|చూప|తెరు|खोल|दिखा)/i.test(q);
      return {
        action: wantsOpen ? "navigate" : "answer",
        targetScreen: item.screen,
        cropKey: detectedCrop,
        confidence: 0.88,
        feedback: item.feedback,
      };
    }
  }

  if (detectedCrop) {
    return {
      action: q.split(/\s+/).length <= 3 ? "navigate" : "answer",
      targetScreen: "crop",
      cropKey: detectedCrop,
      confidence: 0.82,
      feedback: {
        en: `Opening ${detectedCrop} crop guide`,
        te: `${detectedCrop} పంట వివరాలు తెరుస్తున్నాను`,
        hi: `${detectedCrop} फसल गाइड खोल रहा हूँ`,
      },
    };
  }

  return null;
}

// Multilingual Broken-Word & Phonetic Farmer Intent Classifier
app.post("/api/nlp/intent", async (req, res) => {
  const text = String(req.body?.text || "").trim();
  const selectedLang = normalizeLang(req.body?.lang);

  if (!text) {
    return res.status(400).json({ success: false, error: "Text query is required" });
  }

  // Try AI classification first when query is rich or conversational; fast-path obvious 1-3 word navigation taps
  const localMatch = matchBrokenFarmerPhrase(text);
  const ai = getGeminiClient();

  if (localMatch && localMatch.action === "navigate" && text.split(/\s+/).length <= 3) {
    return res.json({
      success: true,
      action: "navigate",
      targetScreen: localMatch.targetScreen,
      cropKey: localMatch.cropKey || null,
      confidence: localMatch.confidence,
      localizedFeedback: localMatch.feedback[selectedLang],
      source: "regional_stem_lexicon",
    });
  }

  if (!ai) {
    if (localMatch) {
      return res.json({
        success: true,
        action: localMatch.action,
        targetScreen: localMatch.targetScreen,
        cropKey: localMatch.cropKey || null,
        confidence: localMatch.confidence,
        localizedFeedback: localMatch.feedback[selectedLang],
        isFallback: true,
        source: "offline_lexicon",
      });
    }
    return res.status(503).json({
      success: false,
      errorCode: "API_KEY_MISSING",
      error: getLocalizedErrorMsg("API_KEY_MISSING", selectedLang),
    });
  }

  const intentSchema = {
    type: Type.OBJECT,
    properties: {
      action: { type: Type.STRING, enum: ["navigate", "answer"] },
      targetScreen: {
        type: Type.STRING,
        enum: [
          "home",
          "crop",
          "pest",
          "fertilizer",
          "market",
          "soil",
          "equipment",
          "cattle",
          "schemes",
          "finance",
          "experts",
          "community",
        ],
      },
      cropKey: { type: Type.STRING },
      confidence: { type: Type.NUMBER },
      localizedFeedback: { type: Type.STRING },
    },
    required: ["action", "targetScreen", "confidence", "localizedFeedback"],
  };

  const nlpPrompt = `Classify this Indian farmer's query even if it uses broken words, spelling mistakes, Tenglish (e.g. 'purugu mandu', 'patti dhar', 'matti test'), Hinglish (e.g. 'keeda dawai', 'mandi bhav', 'khaad dalo'), Telugu, Hindi, or English.
Query: "${text}"
User UI Language: ${selectedLang === "te" ? "Telugu" : selectedLang === "hi" ? "Hindi" : "English"}.
Rules:
- Set action="navigate" if they want to open a section or check a tool/price/scheme, else action="answer" if they ask a specific farming question.
- cropKey should be one of: cotton, paddy, chilli, maize, groundnut, chickpea, turmeric, wheat, sugarcane, tomato, onion (or empty string if none).
- localizedFeedback MUST be a short 1-sentence friendly response in ${selectedLang === "te" ? "Telugu script (తెలుగు)" : selectedLang === "hi" ? "Hindi script (हिन्दी)" : "simple English"}.`;

  for (const modelName of ASSISTANT_CANDIDATE_MODELS) {
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: modelName,
          contents: [{ role: "user", parts: [{ text: nlpPrompt }] }],
          config: {
            responseMimeType: "application/json",
            responseSchema: intentSchema,
            ...(modelName === "gemini-4-hydrogen" ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } : {}),
          },
        }),
        9000,
        `nlp-${modelName}`
      );
      const parsed = JSON.parse(response.text || "{}");
      if (parsed && parsed.targetScreen) {
        return res.json({
          success: true,
          action: parsed.action === "navigate" ? "navigate" : "answer",
          targetScreen: parsed.targetScreen,
          cropKey: parsed.cropKey || localMatch?.cropKey || null,
          confidence: Number(parsed.confidence ?? 0.85),
          localizedFeedback: String(parsed.localizedFeedback || localMatch?.feedback[selectedLang] || ""),
          model: modelName,
        });
      }
    } catch (err: any) {
      console.warn(`NLP intent model ${modelName} error:`, err?.status || err?.message);
    }
  }

  if (localMatch) {
    return res.json({
      success: true,
      action: localMatch.action,
      targetScreen: localMatch.targetScreen,
      cropKey: localMatch.cropKey || null,
      confidence: localMatch.confidence,
      localizedFeedback: localMatch.feedback[selectedLang],
      isFallback: true,
      source: "offline_lexicon",
    });
  }

  return res.status(502).json({
    success: false,
    errorCode: "UPSTREAM_ERROR",
    error: getLocalizedErrorMsg("UPSTREAM_ERROR", selectedLang),
  });
});

// Natural Multilingual Voice Synthesis (Gemini 3.8 Flash Lite TTS -> unary audio/wav base64)
app.post("/api/tts", async (req, res) => {
  const text = String(req.body?.text || "").trim().slice(0, 800);
  const selectedLang = normalizeLang(req.body?.lang);

  if (!text) {
    return res.status(400).json({ success: false, error: "Text is required" });
  }

  const ai = getGeminiClient();
  if (!ai) {
    return res.status(503).json({
      success: false,
      errorCode: "API_KEY_MISSING",
      error: getLocalizedErrorMsg("API_KEY_MISSING", selectedLang),
    });
  }

  const styleHint =
    selectedLang === "te"
      ? "Speak slowly and clearly in warm Telugu for a village farmer."
      : selectedLang === "hi"
      ? "Speak slowly and clearly in warm Hindi for a village farmer."
      : "Speak warmly and clearly in simple Indian English for a farmer.";

  try {
    const response = await withTimeout(
      ai.models.generateContent({
        model: "gemini-3.8-flash-lite-tts",
        contents: [
          {
            role: "user",
            parts: [{ text: `${styleHint}\n${text}` }],
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: "Kore" },
            },
          },
        },
      }),
      12000,
      "gemini-3.8-flash-lite-tts"
    );

    const inlinePart = response.candidates?.[0]?.content?.parts?.find((p: any) => p?.inlineData?.data);
    const audioBase64 = inlinePart?.inlineData?.data;
    if (!audioBase64) {
      return res.status(502).json({
        success: false,
        errorCode: "UPSTREAM_ERROR",
        error: getLocalizedErrorMsg("UPSTREAM_ERROR", selectedLang),
      });
    }

    // Response from unary generateContent TTS is already a complete WAV file (RIFF header + 24kHz mono PCM)
    return res.json({
      success: true,
      audioBase64,
      mimeType: inlinePart?.inlineData?.mimeType || "audio/wav",
    });
  } catch (err: any) {
    const classified = classifyGeminiError(err, selectedLang);
    console.warn("TTS endpoint error:", classified.errorCode, err?.message);
    return res.status(classified.status).json({
      success: false,
      errorCode: classified.errorCode,
      error: classified.error,
    });
  }
});

// Single-turn or Multi-turn Agricultural AI Assistant endpoint (Honest errors, ZERO fake AI masking)
app.post("/api/assistant", async (req, res) => {
  const { prompt, systemInstruction, image, lang, history } = req.body;
  const selectedLang = normalizeLang(lang);

  if (!prompt && !image) {
    return res.status(400).json({ success: false, error: "Prompt or image is required" });
  }

  const ai = getGeminiClient();
  if (!ai) {
    return res.status(503).json({
      success: false,
      errorCode: "API_KEY_MISSING",
      error: getLocalizedErrorMsg("API_KEY_MISSING", selectedLang),
    });
  }

  const resolvedSystemInstruction = buildAssistantSystemInstruction(selectedLang, systemInstruction);
  const contents = buildAssistantContents(prompt, image, history);

  let lastErr: any = null;
  for (const modelName of ASSISTANT_CANDIDATE_MODELS) {
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: modelName,
          contents,
          config: {
            systemInstruction: resolvedSystemInstruction,
            ...(modelName === "gemini-4-hydrogen" ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } : {}),
          },
        }),
        12000,
        modelName
      );

      const replyText = response.text || "";
      if (replyText.trim()) {
        return res.json({
          success: true,
          text: replyText.trim(),
          model: modelName,
        });
      }
    } catch (modelErr: any) {
      lastErr = modelErr;
      console.warn(`Model ${modelName} unavailable (${modelErr?.status || modelErr?.message}), trying next model...`);
    }
  }

  const classified = classifyGeminiError(lastErr, selectedLang);
  return res.status(classified.status).json({
    success: false,
    errorCode: classified.errorCode,
    error: classified.error,
  });
});

// Server-Sent Events (SSE) Streaming Agricultural AI Assistant endpoint (Honest SSE errors)
app.post("/api/assistant/stream", async (req, res) => {
  const { prompt, systemInstruction, image, lang, history } = req.body;
  const selectedLang = normalizeLang(lang);

  if (!prompt && !image) {
    return res.status(400).json({ success: false, error: "Prompt or image is required" });
  }

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const ai = getGeminiClient();
  if (!ai) {
    res.write(
      `data: ${JSON.stringify({
        error: true,
        errorCode: "API_KEY_MISSING",
        message: getLocalizedErrorMsg("API_KEY_MISSING", selectedLang),
        done: true,
      })}\n\n`
    );
    return res.end();
  }

  const resolvedSystemInstruction = buildAssistantSystemInstruction(selectedLang, systemInstruction);
  const contents = buildAssistantContents(prompt, image, history);

  let lastErr: any = null;
  for (const modelName of ASSISTANT_CANDIDATE_MODELS) {
    try {
      const stream = await withTimeout(
        ai.models.generateContentStream({
          model: modelName,
          contents,
          config: {
            systemInstruction: resolvedSystemInstruction,
            ...(modelName === "gemini-4-hydrogen" ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } : {}),
          },
        }),
        12000,
        `${modelName} stream`
      );

      let emittedAny = false;
      for await (const chunk of stream) {
        const chunkText = chunk.text || "";
        if (chunkText) {
          emittedAny = true;
          res.write(`data: ${JSON.stringify({ text: chunkText, model: modelName })}\n\n`);
        }
      }

      if (emittedAny) {
        res.write(`data: ${JSON.stringify({ done: true, model: modelName })}\n\n`);
        return res.end();
      }
    } catch (modelErr: any) {
      lastErr = modelErr;
      console.warn(`Streaming model ${modelName} unavailable (${modelErr?.status || modelErr?.message}), trying next model...`);
    }
  }

  const classified = classifyGeminiError(lastErr, selectedLang);
  res.write(
    `data: ${JSON.stringify({
      error: true,
      errorCode: classified.errorCode,
      message: classified.error,
      done: true,
    })}\n\n`
  );
  return res.end();
});

function setupLiveWebSocketServer(server: http.Server) {
  const wss = new WebSocketServer({ noServer: true });

  server.on("upgrade", (req, socket, head) => {
    const reqUrl = req.url || "";
    if (reqUrl.startsWith("/api/live")) {
      wss.handleUpgrade(req, socket, head, (ws) => {
        wss.emit("connection", ws, req);
      });
    }
  });

  wss.on("connection", (clientWs) => {
    let session: Awaited<ReturnType<GoogleGenAI["live"]["connect"]>> | null = null;
    let isClosing = false;
    let connecting = false;
    let readySent = false;

    const sendToClient = (payload: Record<string, unknown>) => {
      if (!isClosing && clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    const cleanup = () => {
      if (isClosing) return;
      isClosing = true;
      if (session) {
        try {
          session.close();
        } catch {
          // ignore close errors
        }
        session = null;
      }
    };

    clientWs.on("message", async (rawData) => {
      if (isClosing) return;
      let msg: any;
      try {
        msg = JSON.parse(rawData.toString());
      } catch {
        return;
      }

      if (msg.type === "setup") {
        if (session || connecting) return;
        connecting = true;
        const selectedLang = normalizeLang(msg.lang);

        const ai = getGeminiLiveClient();
        if (!ai) {
          sendToClient({
            type: "error",
            errorCode: "API_KEY_MISSING",
            message: getLocalizedErrorMsg("API_KEY_MISSING", selectedLang),
          });
          cleanup();
          clientWs.close();
          return;
        }

        const langStrictRule =
          selectedLang === "te"
            ? "Always reply strictly in simple, everyday spoken Telugu (తెలుగు) using short 1-2 sentence answers a village farmer understands immediately."
            : selectedLang === "hi"
            ? "Always reply strictly in simple, everyday spoken Hindi (हिन्दी) using short 1-2 sentence answers a village farmer understands immediately."
            : "Always reply strictly in simple, everyday Indian English using short 1-2 sentence answers.";

        const defaultLiveInstruction =
          `You are BhuMitra AI, a warm real-time farming companion. Understand broken words in Telugu, Hindi, and English. Help farmers check crops, pests, mandi prices, soil labs, fertilizer doses, and tractor rentals. ${langStrictRule}`;

        const finalLiveInstruction = msg.systemInstruction
          ? `${msg.systemInstruction}\n${langStrictRule}`
          : defaultLiveInstruction;

        try {
          session = await ai.live.connect({
            model: "gemini-3.8-live",
            config: {
              responseModalities: [Modality.AUDIO],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: "Puck",
                  },
                },
              },
              inputAudioTranscription: {},
              outputAudioTranscription: {},
              systemInstruction: finalLiveInstruction,
            },
            callbacks: {
              onopen: () => {
                if (!readySent && !isClosing) {
                  readySent = true;
                  sendToClient({ type: "ready" });
                }
              },
              onmessage: (message: LiveServerMessage) => {
                if (isClosing) return;
                const content = message.serverContent;
                if (content?.modelTurn?.parts) {
                  for (const part of content.modelTurn.parts) {
                    if (part.text) {
                      sendToClient({ type: "text", text: part.text });
                    }
                    if (part.inlineData?.data) {
                      sendToClient({ type: "audio", audio: part.inlineData.data });
                    }
                  }
                }
                if (content?.inputTranscription?.text) {
                  sendToClient({ type: "inputTranscript", text: content.inputTranscription.text });
                }
                if (content?.outputTranscription?.text) {
                  sendToClient({ type: "outputTranscript", text: content.outputTranscription.text });
                }
                if (content?.interrupted) {
                  sendToClient({ type: "interrupted" });
                }
                if (content?.turnComplete) {
                  sendToClient({ type: "turnComplete" });
                }
              },
              onerror: (err: any) => {
                console.error("Gemini Live API session error:", err);
                const classified = classifyGeminiError(err, selectedLang);
                sendToClient({
                  type: "error",
                  errorCode: classified.errorCode,
                  message: classified.error,
                });
              },
              onclose: () => {
                if (!isClosing) {
                  sendToClient({ type: "closed" });
                  cleanup();
                  if (clientWs.readyState === WebSocket.OPEN) {
                    clientWs.close();
                  }
                }
              },
            },
          });

          if (!readySent && !isClosing) {
            readySent = true;
            sendToClient({ type: "ready" });
          }
        } catch (err: any) {
          console.error("Failed to connect Gemini Live API on server:", err);
          const classified = classifyGeminiError(err, selectedLang);
          sendToClient({
            type: "error",
            errorCode: classified.errorCode,
            message: classified.error,
          });
          cleanup();
          if (clientWs.readyState === WebSocket.OPEN) {
            clientWs.close();
          }
        } finally {
          connecting = false;
        }
        return;
      }

      if (!session) return;

      if ((msg.type === "audio" || msg.audio) && typeof msg.audio === "string") {
        try {
          session.sendRealtimeInput({
            audio: { data: msg.audio, mimeType: "audio/pcm;rate=16000" },
          });
        } catch (err) {
          console.error("Error forwarding audio to Gemini Live:", err);
        }
      } else if (msg.type === "video" && typeof msg.video === "string") {
        try {
          session.sendRealtimeInput({
            video: { data: msg.video, mimeType: "image/jpeg" },
          });
        } catch (err) {
          console.error("Error forwarding video to Gemini Live:", err);
        }
      } else if (msg.type === "text" && typeof msg.text === "string") {
        try {
          session.sendRealtimeInput({
            text: msg.text,
          });
        } catch (err) {
          console.error("Error forwarding text to Gemini Live:", err);
        }
      }
    });

    clientWs.on("close", cleanup);
    clientWs.on("error", cleanup);
  });
}

async function startServer() {
  const distPath = path.join(process.cwd(), "dist");
  const indexPath = path.join(distPath, "index.html");
  const rootIndexPath = path.join(process.cwd(), "index.html");

  const isAisDev = Boolean(process.env.K_SERVICE?.startsWith("ais-dev"));
  const isProduction = process.env.NODE_ENV === "production" && !isAisDev;

  if (!isProduction) {
    try {
      const { createServer: createViteServer } = await import("vite");
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);

      app.use("*", async (req, res, next) => {
        const url = req.originalUrl;
        if (url.startsWith("/api/") || url === "/healthz" || url === "/_ah/health" || url === "/health") {
          return next();
        }
        try {
          const rawTemplate = fs.existsSync(rootIndexPath)
            ? fs.readFileSync(rootIndexPath, "utf-8")
            : fs.readFileSync(indexPath, "utf-8");
          const html = await vite.transformIndexHtml(url, rawTemplate);
          res.status(200).set({ "Content-Type": "text/html" }).end(html);
        } catch (e: any) {
          vite.ssrFixStacktrace?.(e);
          console.error("Vite index transform error:", e);
          if (fs.existsSync(indexPath)) {
            res.sendFile(indexPath);
          } else if (fs.existsSync(rootIndexPath)) {
            res.sendFile(rootIndexPath);
          } else {
            next(e);
          }
        }
      });
      console.log("Vite development middleware mounted successfully");
    } catch (viteErr) {
      console.warn("Could not start Vite dev middleware, serving available assets:", viteErr);
      if (fs.existsSync(distPath)) {
        app.use(express.static(distPath));
      }
      app.get("*", (_req, res) => {
        if (fs.existsSync(indexPath)) {
          res.sendFile(indexPath);
        } else if (fs.existsSync(rootIndexPath)) {
          res.sendFile(rootIndexPath);
        } else {
          res.status(200).send("<!doctype html><html><head><title>BhuMitra 2.0</title></head><body><div id=\"root\">Loading BhuMitra...</div></body></html>");
        }
      });
    }
  } else {
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
    }
    app.get("*", (_req, res) => {
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else if (fs.existsSync(rootIndexPath)) {
        res.sendFile(rootIndexPath);
      } else {
        res.status(200).send("<!doctype html><html><head><title>BhuMitra 2.0</title></head><body><div id=\"root\">Loading BhuMitra...</div></body></html>");
      }
    });
  }

  const server = http.createServer(app);
  setupLiveWebSocketServer(server);

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`BhuMitra Server running on http://0.0.0.0:${PORT} (Mode: ${isProduction ? "production" : "development/vite"})`);
  });
}

startServer();
