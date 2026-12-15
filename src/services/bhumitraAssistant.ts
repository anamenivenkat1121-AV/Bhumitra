/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AssistantRequestOptions {
  prompt: string;
  lang?: string;
  profile?: any;
  history?: Array<{ role: string; text: string }>;
  image?: { data: string; mimeType: string };
}

export interface AssistantResponse {
  success: boolean;
  text: string;
  targetScreen?: string | null;
  actionMessage?: string;
  source?: string;
}

export const FEATURE_ROUTES: Array<{ keywords: string[]; screen: string; teMsg: string; hiMsg: string; enMsg: string }> = [
  {
    keywords: ["rent", "equipment", "tractor", "machine", "అద్దె", "యంత్ర", "కిराया", "मशीन", "ट्रैक्टर"],
    screen: "equipment",
    teMsg: "యంత్రాల అద్దె విభాగాన్ని తెరుస్తున్నాను.",
    hiMsg: "मशीनरी किराया अनुभाग खोल रहा हूँ.",
    enMsg: "Opening Equipment Rental now.",
  },
  {
    keywords: ["soil", "lab", "testing", "భూసార", "మట్టి", "मृदा", "लैब", "मिट्टी"],
    screen: "soil",
    teMsg: "భూసార పరీక్షా ల్యాబ్స్ విభాగాన్ని తెరుస్తున్నాను.",
    hiMsg: "मृदा परीक्षण लैब अनुभाग खोल रहा हूँ.",
    enMsg: "Opening Soil Testing Labs now.",
  },
  {
    keywords: ["finance", "loan", "credit", "kcc", "రుణ", "లోన్", "ऋण", "वित्त"],
    screen: "finance",
    teMsg: "వ్యవసాయ రుణాలు & ఆర్థిక సహాయం విభాగాన్ని తెరుస్తున్నాను.",
    hiMsg: "कृषि वित्त और ऋण योजनाएं अनुभाग खोल रहा हूँ.",
    enMsg: "Opening Agri Finance & Loans now.",
  },
  {
    keywords: ["scheme", "subsidy", "pm-kisan", "పథకం", "సబ్సిడీ", "योजना", "सब्सिडी"],
    screen: "schemes",
    teMsg: "ప్రభుత్వ పథకాలు విభాగాన్ని తెరుస్తున్నాను.",
    hiMsg: "सरकारी योजनाएं अनुभाग खोल रहा हूँ.",
    enMsg: "Opening Government Schemes now.",
  },
  {
    keywords: ["market", "price", "mandi", "rate", "ధర", "మండి", "మార్కెట్", "भाव", "मंडी"],
    screen: "market",
    teMsg: "మార్కెట్ ధరలు & అమ్మకం విభాగాన్ని తెరుస్తున్నాను.",
    hiMsg: "मंडी भाव और बिक्री अनुभाग खोल रहा हूँ.",
    enMsg: "Opening Market Prices & Selling now.",
  },
  {
    keywords: ["crop", "rotation", "plan", "పంట", "ప్లానర్", "फसल", "चक्र"],
    screen: "crop",
    teMsg: "పంట మార్పిడి ప్లానర్ విభాగాన్ని తెరుస్తున్నాను.",
    hiMsg: "फसल चक्र योजना अनुभाग खोल रहा हूँ.",
    enMsg: "Opening Crop Rotation Planner now.",
  },
  {
    keywords: ["pest", "disease", "insect", "పురుగు", "వ్యాధి", "कीट", "रोग"],
    screen: "pest",
    teMsg: "పురుగు & వ్యాధి గుర్తింపు విభాగాన్ని తెరుస్తున్నాను.",
    hiMsg: "कीट और रोग पहचान अनुभाग खोल रहा हूँ.",
    enMsg: "Opening Pest & Disease Detection now.",
  },
  {
    keywords: ["fertilizer", "urea", "dap", "vermicompost", "dose", "which fertilizer", "store", "dealer", "shop", "delivery", "ఎరువు", "యూరియా", "డిఎపి", "షాప్", "డీలర్", "డెలివరీ", "బుక్", "ఖాద్", "खाद", "उर्वरक", "दुकान", "डीलर", "डिलीवरी"],
    screen: "fertilizer",
    teMsg: "ఎరువుల సలహా, డీలర్లు & స్టోర్ డెలివరీ విభాగాన్ని తెరుస్తున్నాను.",
    hiMsg: "उर्वरक सलाह, डीलर और खाद स्टोर डिलीवरी अनुभाग खोल रहा हूँ.",
    enMsg: "Opening Fertilizer Advisory, Dealers & Delivery Store.",
  },
  {
    keywords: [
      "cattle", "cow", "buffalo", "sheep", "goat", "poultry", "chicken", "livestock", "veterinary", "dairy", "milk", "vet",
      "పశువులు", "ఆవు", "గేదె", "గొర్రెలు", "మేకలు", "పౌల్ట్రీ", "కోళ్లు", "పశువైద్య", "పాలు",
      "मवेशी", "पशुपालन", "गाय", "भैंस", "भेड़", "बकरी", "मुर्गी", "पशु चिकित्सक", "दूध", "डेयरी"
    ],
    screen: "cattle",
    teMsg: "పశుసంవర్ధక, పశువైద్య సేవలు & కొనుగోలు/అమ్మకం విభాగాన్ని తెరుస్తున్నాను.",
    hiMsg: "पशुपालन, पशु चिकित्सा व खरीद/बिक्री अनुभाग खोल रहा हूँ.",
    enMsg: "Opening Cattle & Livestock Hub now.",
  },
  {
    keywords: ["expert", "doctor", "consult", "నిపుణుడు", "సంప్రదింపు", "विशेषज्ञ", "परामर्श"],
    screen: "experts",
    teMsg: "నిపుణుల సంప్రదింపు విభాగాన్ని తెరుస్తున్నాను.",
    hiMsg: "विशेषज्ञ परामर्श अनुभाग खोल रहा हूँ.",
    enMsg: "Opening Expert Consultation now.",
  },
  {
    keywords: ["community", "forum", "chat", "సంఘం", "కమ్యూనిటీ", "कम्युनिटी"],
    screen: "community",
    teMsg: "రైతు కమ్యూనిటీ విభాగాన్ని తెరుస్తున్నాను.",
    hiMsg: "किसान कम्युनिटी अनुभाग खोल रहा हूँ.",
    enMsg: "Opening Farmer Community now.",
  },
  {
    keywords: ["profile", "account", "settings", "ప్రొఫైల్", "ఖాతా", "प्रोफाइल"],
    screen: "profile",
    teMsg: "రైతు ప్రొఫైల్ విభాగాన్ని తెరుస్తున్నాను.",
    hiMsg: "किसान प्रोफ़ाइल अनुभाग खोल रहा हूँ.",
    enMsg: "Opening Farmer Profile now.",
  },
];

export async function processAssistantQuery(options: AssistantRequestOptions): Promise<AssistantResponse> {
  const { prompt, lang = "en", profile, history, image } = options;
  const qLower = (prompt || "").toLowerCase();

  // Check feature routing intent
  for (const route of FEATURE_ROUTES) {
    if (route.keywords.some((kw) => qLower.includes(kw))) {
      const msg = lang === "te" ? route.teMsg : lang === "hi" ? route.hiMsg : route.enMsg;
      return {
        success: true,
        text: msg,
        targetScreen: route.screen,
        actionMessage: msg,
        source: "intent_router",
      };
    }
  }

  // Call server-side assistant API
  try {
    const systemInstruction = `You are Bhumitra AI (భూమిత్ర AI / भूमित्र AI), an expert agronomy and agricultural assistant for Indian farmers.
Farmer profile: Name: ${profile?.name || "Farmer"}, Location: ${profile?.location || "Telangana"}, Land: ${profile?.farmSize || "3.5 acres"}, Soil: ${profile?.soilType || "Black soil"}, Crops: ${profile?.crops?.join(", ") || "Cotton, Paddy"}.
Reply ONLY and FLUENTLY in ${lang === "te" ? "Telugu (తెలుగు)" : lang === "hi" ? "Hindi (हिन्दी)" : "Indian English"}.
Keep advice practical, short, structured with bullet points, and actionable.`;

    const response = await fetch("/api/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt,
        lang,
        history: history || [],
        image: image ? { data: image.data, mimeType: image.mimeType } : undefined,
        systemInstruction,
      }),
    });

    const data = await response.json();
    if (data?.success && data?.text) {
      return {
        success: true,
        text: data.text,
        source: data.source || "server_gemini",
      };
    }
  } catch (e) {
    console.warn("Assistant server call failed:", e);
  }

  // Fallback response if network / server fails
  return {
    success: true,
    text: getFallbackAnswer(prompt, lang, profile),
    source: "client_fallback",
  };
}

function getFallbackAnswer(query: string, lang: string, profile: any): string {
  const q = (query || "").toLowerCase();
  const cropName = profile?.crops?.[0] || "crops";

  if (lang === "te") {
    if (q.includes("పురుగు") || q.includes("వ్యాధి") || q.includes("ఆకు") || q.includes("తెగులు")) {
      return `🔍 **భూమిత్ర వ్యవసాయ డాక్టర్ సలహా:** మీ ${cropName} పంటలో పురుగు లేదా ఆకు తెగులు నివారణకు 5% వేప గింజల కషాయం (NSKE) లేదా వేప నూనె (5 మి.లీ / లీటరు నీటికి) పిచికారీ చేయండి. అవసరమైతే 'పురుగు & వ్యాధి గుర్తింపు' విభాగంలో ఫోటో అప్‌లోడ్ చేయండి.`;
    }
    if (q.includes("ఎరువు") || q.includes("యూరియా")) {
      return `🌱 **ఎరువుల యాజమాన్యం:** మీ నేల స్వభావం (${profile?.soilType || "నల్లరేగడి"}) మరియు పంట దశకు తగినట్లుగా సిఫార్సు చేసిన మోతాదులో నత్రజని (యూరియా), భాస్వరం మరియు పొటాష్ ఎరువులను వేయండి.`;
    }
    if (q.includes("ధర") || q.includes("మండి") || q.includes("మార్కెట్")) {
      return `💰 **మండి ధరలు:** ప్రస్తుత మార్కెట్లో పత్తి క్వింటాలుకు ₹7,450 - ₹7,850 వరకు మరియు వరి ధాన్యం ₹2,320 - ₹2,550 వరకు పలుకుతున్నాయి.`;
    }
    return `🌾 **భూమిత్ర రైతు సలహా:** మీ ${profile?.location || "ప్రాంతం"} లో సాగు చేస్తున్న ${cropName} పంటకు తగిన సమయంలో నీటి తడులు, సమతుల్య ఎరువులు అందించి అధిక దిగుబడులు సాధించండి.`;
  }

  if (lang === "hi") {
    if (q.includes("कीट") || q.includes("रोग") || q.includes("पत्ता") || q.includes("सुंडी")) {
    return `🔍 **भूमित्र कृषि डॉक्टर सलाह:** आपकी ${cropName} फसल में कीट या रोग नियंत्रण के लिए 5% नीम तेल या नीम अर्क का छिड़काव करें। विस्तृत जांच के लिए 'कीट पहचान' अनुभाग का उपयोग करें।`;
    }
    if (q.includes("खाद") || q.includes("यूरिया") || q.includes("उर्वरक")) {
      return `🌱 **उर्वरक प्रबंधन:** अपनी मिट्टी (${profile?.soilType || "काली मिट्टी"}) के अनुसार संतुलित मात्रा में यूरिया और NPK खादों का उपयोग करें।`;
    }
    if (q.includes("भाव") || q.includes("मंडी") || q.includes("रेट")) {
      return `💰 **मंडी भाव:** वर्तमान में कपास ₹7,400 - ₹7,800 प्रति क्विंटल और धान ₹2,320 - ₹2,600 प्रति क्विंटल चल रहा है।`;
    }
    return `🌾 **किसान मित्र सलाह:** अपने ${profile?.location || "क्षेत्र"} में ${cropName} की फसल के लिए समय पर सिंचाई और संतुलित खाद का प्रबंधन करें।`;
  }

  return `🌾 **Bhumitra Agronomy Advisory:** For your ${cropName} crop in ${profile?.location || "your area"}, ensure timely irrigation, balanced NPK fertilizer application based on your soil test, and regular scouting for pests. Explore our app sections for detailed planning.`;
}
