import React, { useState, useRef, useEffect } from "react";
import {
  Bot, Mic, MicOff, Send, Sparkles, Camera, Image as ImageIcon,
  RefreshCw, Copy, Check, Trash2, ArrowLeft, Globe, AlertCircle,
  ChevronRight, CheckCircle2, Wheat, ShieldCheck, BookOpen
} from "lucide-react";
import { C } from "../data";
import { useT, LANGUAGES, LANG_NAMES } from "../translations";
import { SpeakButton } from "./SpeakButton";
import { speakFarmerText, stopFarmerSpeech } from "../utils/speech";
import { getCropImage, FEATURE_IMAGES } from "../data/visualAssets";

interface Message {
  id: string;
  role: "user" | "model";
  text: string;
  image?: string;
  timestamp: string;
  category?: string;
  isError?: boolean;
  retryQuery?: string;
  isOfflineGuide?: boolean;
}

interface BhumitraAIAssistantProps {
  profile: any;
  lang: string;
  onSetLang?: (code: string) => void;
  onBack?: () => void;
  go?: (screen: string) => void;
  setSelectedCrop?: (crop: string) => void;
  notify?: (msg: string) => void;
}

export function BhumitraAIAssistant({ profile, lang, onSetLang, onBack, go, setSelectedCrop, notify }: BhumitraAIAssistantProps) {
  const t = useT(lang);
  const [activeTab, setActiveTab] = useState<"voice" | "chat" | "doctor">("voice");
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<{ data: string; mimeType: string; preview: string } | null>(null);
  const [doctorDiagnosis, setDoctorDiagnosis] = useState<any | null>(null);
  const [doctorError, setDoctorError] = useState<{ message: string; preview: string; base64: string; mimeType: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const speechLang = lang === "te" ? "te-IN" : lang === "hi" ? "hi-IN" : "en-IN";

  // Regional Welcome Messages
  const getGreeting = (currentLang: string) => {
    if (currentLang === "te") {
      return `నమస్కారం ${profile?.name || "రైతు"} గారు! నేను మీ భూమిత్ర AI సహాయకుడిని. ${profile?.location || "మీ ప్రాంతం"}లో మీ ${profile?.crops?.join(", ") || "పంటల"} సాగు, ఎరువుల మోతాదు, గులాబీ రంగు పురుగు లేదా తెల్లదోమ నివారణ, నేటి మండి ధరల గురించి నన్ను ఏదైనా అడగండి.`;
    }
    if (currentLang === "hi") {
      return `नमस्ते ${profile?.name || "किसान"} जी! मैं आपका भूमित्र AI सहायक हूँ। ${profile?.location || "आपके क्षेत्र"} में ${profile?.crops?.join(", ") || "फसलों"} की सुरक्षा, खाद व यूरिया की मात्रा, कीट नियंत्रण और आज के मंडी भाव के बारे में कोई भी सवाल पूछें।`;
    }
    return `Hello ${profile?.name || "Farmer"}! I am your Bhumitra AI Assistant. Ask me anything about crop protection, fertilizer schedules for your ${profile?.crops?.join(", ") || "crops"}, pest diagnosis, government schemes, or Mandi rates near ${profile?.location || "your area"}.`;
  };

  // Initialize or update conversation on language change
  useEffect(() => {
    const greetingMsg: Message = {
      id: "welcome-" + Date.now(),
      role: "model",
      text: getGreeting(lang),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages([greetingMsg]);
    setDoctorDiagnosis(null);
    setDoctorError(null);
    stopFarmerSpeech();
  }, [lang, profile?.name, profile?.crops]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const speakText = (text: string, msgId?: string) => {
    speakFarmerText(text, lang, msgId);
  };

  const stopSpeaking = () => {
    stopFarmerSpeech();
  };

  // Speech Recognition (Voice to Text)
  const toggleListening = () => {
    if (listening) {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
      setListening(false);
      return;
    }

    stopSpeaking();
    setTranscript("");
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      const msg =
        lang === "te"
          ? "ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు అందుబాటులో లేదు. దయచేసి చాట్ ద్వారా టైప్ చేయండి."
          : lang === "hi"
          ? "इस ब्राउज़र में वॉयस पहचान उपलब्ध नहीं है। कृपया चैट में अपना प्रश्न टाइप करें।"
          : "Voice recognition is not supported in this browser. Switched to text chat.";
      notify?.(msg);
      setActiveTab("chat");
      return;
    }

    try {
      const rec = new SR();
      rec.lang = speechLang;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.continuous = false;

      rec.onstart = () => setListening(true);
      rec.onresult = (e: any) => {
        const result = e.results[e.results.length - 1];
        const text = result[0]?.transcript || "";
        setTranscript(text);
        if (result.isFinal && text.trim()) {
          rec.stop();
          setListening(false);
          handleSendMessage(text.trim());
        }
      };

      rec.onerror = (e: any) => {
        console.error("Speech recognition error:", e);
        setListening(false);
      };

      rec.onend = () => setListening(false);

      rec.start();
      recognitionRef.current = rec;
    } catch (e) {
      console.error("Speech Recognition start error:", e);
      setListening(false);
    }
  };

  // Fallback localized agronomic responses in Telugu, Hindi & English
  const getLocalizedFallback = (query: string, currentLang: string): string => {
    const q = query.toLowerCase();

    if (currentLang === "te") {
      if (q.includes("పత్తి") || q.includes("పురుగు") || q.includes("గులాబీ") || q.includes("cotton") || q.includes("దోమ")) {
        return `🌾 **పత్తి పంటలో గులాబీ రంగు పురుగు & తెల్లదోమ నివారణ చర్యలు:**
1. **లింగాకర్షక బుట్టలు (Pheromone Traps):** ఎకరానికి 4-5 బుట్టలను అమర్చి పురుగు ఉధృతిని గమనించండి.
2. **సేంద్రీయ నియంత్రణ:** 5% వేప గింజల కషాయం (NSKE) లేదా వేప నూనె (5 మి.లీ / లీటరు నీటికి) పిచికారీ చేయండి.
3. **రసాయన పిచికారీ:** పురుగు తీవ్రత అధికంగా ఉంటే ప్రొఫెనోఫాస్ 50% EC (2 మి.లీ/లీటరు) లేదా ఎమామెక్టిన్ బెంజోయేట్ 5% SG (0.4 గ్రా/లీటరు) పిచికారీ చేయండి.
4. **సలహా:** సాయంత్రం వేళల్లో పిచికారీ చేయడం వల్ల అధిక ఫలితం ఉంటుంది.`;
      }
      if (q.includes("వరి") || q.includes("ధాన్యం") || q.includes("paddy") || q.includes("వరికి") || q.includes("ఎరువు")) {
        return `🌱 **వరి పంటకు సిఫార్సు చేసిన ఎరువుల యాజమాన్యం:**
1. **ఆఖరి దుక్కిలో (Basal):** ఎకరానికి 50 కేజీల DAP + 25 కేజీల పొటాష్ + 10 కేజీల జింక్ సల్ఫేట్ వేయండి.
2. **మొదటి దఫా (పిలకల దశ - 20-25 రోజులు):** 25-30 కేజీల యూరియా + 10 కేజీల వేపపిండి కలపండి.
3. **రెండవ దఫా (చిరుపొట్ట దశ - 40-45 రోజులు):** 25 కేజీల యూరియా + 15 కేజీల పొటాష్ (MOP) వేయండి.
4. **నీటి యాజమాన్యం:** ఎరువులు వేసే సమయంలో పొలంలో పలుచటి నీరు మాత్రమే ఉండేలా చూసుకోండి.`;
      }
      if (q.includes("ధర") || q.includes("మండి") || q.includes("మార్కెట్") || q.includes("రేటు") || q.includes("price") || q.includes("mandi")) {
        return `💰 **నేటి ప్రధాన మార్కెట్ / మండి ధరలు (వరంగల్ / ఖమ్మం / గుంటూరు):**
- **పత్తి (Cotton):** ₹7,450 - ₹7,850 / క్వింటాలు (నాణ్యతను బట్టి)
- **వరి ధాన్యం (Paddy BPT):** ₹2,320 - ₹2,550 / క్వింటాలు (MSP గ్రేడ్-A: ₹2,320)
- **మిర్చి (Red Chilli Teja):** ₹16,500 - ₹18,200 / క్వింటాలు
- **మొక్కజొన్న (Maize):** ₹2,090 - ₹2,220 / క్వింటాలు
- **వేరుశనగ (Groundnut):** ₹6,200 - ₹6,600 / క్వింటాలు
👉 మీ పంటను విక్రయించడానికి 'మార్కెట్ విక్రయం' (Sell Crop) విభాగంలో నమోదు చేసుకోండి.`;
      }
      if (q.includes("పథకం") || q.includes("సబ్సిడీ") || q.includes("స్కీమ్") || q.includes("scheme") || q.includes("రైతు బంధు") || q.includes("pm-kisan")) {
        return `🏛️ **రైతులకు అందుబాటులో ఉన్న ముఖ్య ప్రభుత్వ పథకాలు:**
1. **PM-కిసాన్ సమ్మాన్ నిధి:** ప్రతి రైతుకు సంవత్సరానికి ₹6,000 (3 దఫాలుగా ₹2,000 చొప్పున బ్యాంక్ ఖాతాలో జమ).
2. **రైతు భరోసా / రైతు బంధు:** సాగు పెట్టుబడి సహాయంగా ఎకరానికి నిధుల జమ.
3. **పీఎం కృషి సించాయి యోజన (PMKSY):** డ్రిప్ మరియు స్ప్రింక్లర్ సెట్లపై 70% నుండి 90% వరకు సబ్సిడీ.
4. **రైతు బీమా / PMFBY:** పంట నష్టం జరిగితే ఆర్థిక రక్షణ కొరకు స్వల్ప ప్రీమియంతో పంట బీమా.`;
      }
      if (q.includes("నేల") || q.includes("నల్లరేగడి") || q.includes("సారం") || q.includes("soil")) {
        return `🌍 **నల్లరేగడి నేలల యాజమాన్యం & పంట ప్రణాళిక:**
- **లక్షణాలు:** తేమను నిలుపుకునే గుణం అధికం, సున్నం మరియు మెగ్నీషియం సమృద్ధిగా ఉంటాయి.
- **అనువైన పంటలు:** పత్తి, శనగ, కందులు, జొన్నలు, సోయాబీన్, మిరప.
- **సలహా:** మురుగునీరు పోయే సదుపాయం కల్పించాలి. జిప్సం మరియు సేంద్రీయ ఎరువులను వాడటం వల్ల నేల గుల్లబారి వేర్లు బలంగా నాటుకుంటాయి.`;
      }
      return `🌾 **రైతు సలహా:** మీ పొలంలో సరైన పోషక యాజమాన్యం, సకాలంలో కలుపు తీత మరియు వాతావరణ ఆధారిత నీటి తడులు ఇవ్వడం ద్వారా అధిక దిగుబడులు సాధించవచ్చు. భూమిత్రలో ఎరువుల రికమండేషన్ లేదా పంట డాక్టర్ విభాగం ద్వారా మరింత సహాయం పొందండి.`;
    }

    if (currentLang === "hi") {
      if (q.includes("कपास") || q.includes("कीट") || q.includes("सुंडी") || q.includes("cotton") || q.includes("मक्खी")) {
        return `🌾 **कपास में गुलाबी सुंडी और सफेद मक्खी नियंत्रण उपाय:**
1. **फेरोमोन ट्रैप:** प्रति एकड़ 4-5 फेरोमोन ट्रैप लगाकर कीटों की निगरानी करें।
2. **जैविक रोकथाम:** 5% नीम बीज अर्क (NSKE) या नीम का तेल (5 मिली प्रति लीटर पानी) का छिड़काव करें।
3. **रासायनिक दवा:** प्रकोप अधिक होने पर प्रोफेनोफॉस 50% EC (2 मिली/लीटर) या इमामेक्टिन बेंजोएट 5% SG (0.4 ग्राम/लीटर) का छिड़काव करें।
4. **सलाह:** कीटनाशक का छिड़काव हमेशा शाम के समय करें।`;
      }
      if (q.includes("धान") || q.includes("चावल") || q.includes("paddy") || q.includes("खाद") || q.includes("यूरिया")) {
        return `🌱 **धान की फसल में संतुलित खाद प्रबंधन:**
1. **बुवाई / रोपाई के समय (Basal):** 50 किलो DAP + 25 किलो पोटाश (MOP) + 10 किलो जिंक सल्फेट प्रति एकड़।
2. **पहली टॉप ड्रेसिंग (कल्ले फूटते समय - 20-25 दिन):** 25-30 किलो यूरिया + 10 किलो नीम खली।
3. **दूसरी टॉप ड्रेसिंग (गोभ अवस्था - 40-45 दिन):** 25 किलो यूरिया + 15 किलो पोटाश।
4. **सिंचाई:** खाद डालते समय खेत में हल्का पानी रखें।`;
      }
      if (q.includes("भाव") || q.includes("मंडी") || q.includes("रेट") || q.includes("price") || q.includes("mandi")) {
        return `💰 **आज के प्रमुख मंडी भाव (ताजा अनुमान):**
- **कपास (Cotton):** ₹7,400 - ₹7,800 / क्विंटल
- **धान (Paddy Basmati/Common):** ₹2,320 - ₹2,600 / क्विंटल (MSP: ₹2,320)
- **मक्का (Maize):** ₹2,050 - ₹2,200 / क्विंटल
- **चना (Chickpea):** ₹5,800 - ₹6,150 / क्विंटल
- **मूंगफली (Groundnut):** ₹6,100 - ₹6,500 / क्विंटल
👉 अपनी फसल बेचने के लिए 'फसल बेचें' (Sell Crop) विकल्प का उपयोग करें।`;
      }
      if (q.includes("योजना") || q.includes("सब्सिडी") || q.includes("scheme") || q.includes("pm-kisan")) {
        return `🏛️ **किसानों के लिए प्रमुख सरकारी योजनाएं:**
1. **पीएम किसान सम्मान निधि:** पात्र किसानों को ₹6,000 सालाना (प्रत्येक 4 माह में ₹2,000 की 3 किस्तें)।
2. **पीएम कृषि सिंचाई योजना (ड्रिप/स्प्रिंकलर):** सूक्ष्म सिंचाई संयंत्रों पर 70% से 90% तक सरकारी अनुदान।
3. **प्रधानमंत्री फसल बीमा योजना (PMFBY):** मौसम या आपदा से नुकसान होने पर नाममात्र प्रीमियम में सुरक्षा।
4. **किसान क्रेडिट कार्ड (KCC):** 4% रियायती ब्याज दर पर कृषि ऋण सुविधा।`;
      }
      if (q.includes("मिट्टी") || q.includes("काली") || q.includes("soil")) {
        return `🌍 **काली मिट्टी (रेगुर) का प्रबंधन और फसल योजना:**
- **विशेषताएं:** नमी सोखने की उच्च क्षमता, चूना और मैग्नीशियम से भरपूर।
- **उपयुक्त फसलें:** कपास, चना, तुअर/अरहर, ज्वार, सोयाबीन और गेहूं।
- **सलाह:** जलभराव से बचें, उचित जल निकासी नालियां बनाएं और जैविक खाद का प्रयोग करें।`;
      }
      return `🌾 **किसान मित्र सलाह:** अपनी फसल में संतुलित खाद, समय पर खरपतवार नियंत्रण और मौसम अनुसार सिंचाई करें। किसी भी समस्या के लिए कृषि विशेषज्ञ से परामर्श लें।`;
    }

    // English Fallback
    if (q.includes("cotton") || q.includes("pest") || q.includes("bollworm") || q.includes("whitefly")) {
      return `🌾 **Pest Control Advisory for Cotton:**
1. **Pheromone Traps:** Install 4-5 pheromone traps per acre to monitor pink bollworm infestation.
2. **Organic Bio-spray:** Spray Neem Oil (5ml per liter water) or 5% NSKE during early vegetative stage.
3. **Chemical Recommendation:** If economic threshold is crossed, spray Profenofos 50% EC (2ml/L) or Emamectin Benzoate 5% SG (0.4g/L).
4. **Best Practice:** Apply sprays in the late afternoon for optimal efficacy.`;
    }
    if (q.includes("paddy") || q.includes("rice") || q.includes("fertilizer") || q.includes("urea")) {
      return `🌱 **Recommended Fertilizer Schedule for Paddy:**
1. **Basal Dose (at transplanting):** 50 kg DAP + 25 kg MOP (Potash) + 10 kg Zinc Sulphate per acre.
2. **First Top Dressing (Tillering stage, 20-25 days):** 25-30 kg Urea + 10 kg Neem cake powder.
3. **Second Top Dressing (Panicle initiation, 40-45 days):** 25 kg Urea + 15 kg MOP.
4. **Water Management:** Maintain 2-3 cm shallow standing water during fertilizer application.`;
    }
    if (q.includes("price") || q.includes("mandi") || q.includes("rate") || q.includes("market")) {
      return `💰 **Today's Estimated Mandi Market Prices:**
- **Cotton:** ₹7,450 - ₹7,850 / quintal
- **Paddy (Common / Grade-A):** ₹2,320 - ₹2,550 / quintal (MSP: ₹2,320)
- **Maize:** ₹2,080 - ₹2,220 / quintal
- **Chickpea (Gram):** ₹5,850 - ₹6,200 / quintal
- **Groundnut:** ₹6,150 - ₹6,550 / quintal
👉 Navigate to the 'Sell Crop' hub to book a mandi slot or arrange farm pickup.`;
    }
    if (q.includes("scheme") || q.includes("subsidy") || q.includes("pm-kisan")) {
      return `🏛️ **Key Government Schemes for Farmers:**
1. **PM-KISAN Samman Nidhi:** ₹6,000 per year direct income support in three ₹2,000 installments.
2. **Pradhan Mantri Krishi Sinchayee Yojana (PMKSY):** Up to 70%-90% subsidy on Drip and Sprinkler systems.
3. **PM Fasal Bima Yojana (PMFBY):** Low-cost crop insurance against weather hazards and crop failure.
4. **Kisan Credit Card (KCC):** Institutional credit at a concessional 4% effective interest rate.`;
    }
    return `🌾 **Agronomist Recommendation:** Maintain balanced NPK nutrition based on your soil health card, practice timely weed management, and monitor soil moisture. Explore our 'Farm' and 'Rent' sections for modern equipment and crop planners.`;
  };

  // Send message to Gemini server with broken-word NLP intent detection & honest errors
  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query && !selectedImage) return;

    if (!textToSend) setInputText("");

    // 1. Server-side broken-word / phonetic farmer NLP intent check (only when user has nav context & no image)
    if (query && !selectedImage && go) {
      try {
        const intentRes = await fetch("/api/nlp/intent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: query, lang }),
        });
        if (intentRes.ok) {
          const intentData = await intentRes.json();
          const wordCount = query.split(/\s+/).length;
          if (
            intentData?.success &&
            intentData?.intent &&
            intentData.intent !== "ask_ai" &&
            intentData.intent !== "unknown" &&
            (intentData.confidence >= 0.78 || (wordCount <= 4 && intentData.confidence >= 0.65))
          ) {
            const intentToScreen: Record<string, string> = {
              equipment_rental: "equipment",
              soil_testing: "soil",
              agri_finance: "finance",
              govt_schemes: "schemes",
              mandi_market: "market",
              crop_advisory: "crop",
              pest_doctor: "pest",
              fertilizer_hub: "fertilizer",
              experts: "experts",
              community: "community",
              cattle_hub: "cattle",
            };
            const targetScreen = intentToScreen[intentData.intent];
            if (targetScreen) {
              const confirmMsg = intentData.reply || (
                lang === "te" ? "మీరు అడిగిన విభాగాన్ని తెరుస్తున్నాను." :
                lang === "hi" ? "आपका चुना हुआ अनुभाग खोल रहा हूँ।" :
                "Opening that section now."
              );
              const userMsg: Message = {
                id: "user-" + Date.now(),
                role: "user",
                text: query,
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              };
              const modelMsgId = "model-" + Date.now();
              const modelMsg: Message = {
                id: modelMsgId,
                role: "model",
                text: confirmMsg,
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              };
              setMessages((prev) => [...prev, userMsg, modelMsg]);
              if (activeTab === "voice") {
                speakText(confirmMsg, modelMsgId);
              }
              setTimeout(() => go(targetScreen), 450);
              return;
            }
          }
        }
      } catch {
        // Proceed cleanly to /api/assistant if intent call cannot reach server
      }
    }

    const userMsgId = "user-" + Date.now();
    const userMsg: Message = {
      id: userMsgId,
      role: "user",
      text: query || (lang === "te" ? "పంట ఫోటో విశ్లేషణ" : lang === "hi" ? "फसल फोटो विश्लेषण" : "Crop photo analysis"),
      image: selectedImage?.preview,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);

    const imageToProcess = selectedImage;
    setSelectedImage(null);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: query || "Analyze this crop image and explain any pest or nutrient issue in very simple farming steps.",
          lang,
          history: newMessages.filter((m) => !m.isError).slice(-6).map((m) => ({ role: m.role, text: m.text })),
          image: imageToProcess ? { data: imageToProcess.data, mimeType: imageToProcess.mimeType } : undefined,
          systemInstruction: `You are Bhumitra AI, a helpful farming advisor for Indian farmers who may only know simple everyday words.
Farmer profile: Name: ${profile?.name || "Farmer"}, Location: ${profile?.location || "Telangana"}, Land: ${profile?.farmSize || "3.5 acres"}, Soil: ${profile?.soilType || "Black soil"}, Crops: ${profile?.crops?.join(", ") || "Cotton, Paddy"}.
CRITICAL RULES:
1. Reply STRICTLY and 100% in ${lang === "te" ? "Telugu (తెలుగు)" : lang === "hi" ? "Hindi (हिन्दी)" : "simple Indian English"}. Never mix other languages.
2. Use easy everyday village words, numbered 1-2-3 steps, exact spoon/ml/gram per liter doses, and short friendly sentences so it is easy to listen to.`,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success || !data?.text) {
        const errMsg =
          data?.error ||
          (lang === "te"
            ? "AI సర్వర్ అందుబాటులో లేదు. దయచేసి మళ్లీ ప్రయత్నించండి."
            : lang === "hi"
            ? "AI सेवा अभी उपलब्ध नहीं है। कृपया पुनः प्रयास करें।"
            : "AI service is currently unavailable. Please retry.");
        const errModelMsg: Message = {
          id: "err-" + Date.now(),
          role: "model",
          text: errMsg,
          isError: true,
          retryQuery: query,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, errModelMsg]);
      } else {
        const modelMsgId = "model-" + Date.now();
        const modelMsg: Message = {
          id: modelMsgId,
          role: "model",
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, modelMsg]);
        if (activeTab === "voice") {
          speakText(data.text, modelMsgId);
        }
      }
    } catch {
      const netErr =
        lang === "te"
          ? "నెట్‌వర్క్ కనెక్షన్ లోపం. దయచేసి మళ్లీ ప్రయత్నించండి."
          : lang === "hi"
          ? "नेटवर्क कनेक्शन में समस्या है। कृपया पुनः प्रयास करें।"
          : "Network error reaching AI server. Please check your connection and retry.";
      const errModelMsg: Message = {
        id: "err-" + Date.now(),
        role: "model",
        text: netErr,
        isError: true,
        retryQuery: query,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errModelMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleShowOfflineGuide = (query: string) => {
    const offlineText = getLocalizedFallback(query, lang);
    const guideId = "offline-" + Date.now();
    const guideMsg: Message = {
      id: guideId,
      role: "model",
      text: offlineText,
      isOfflineGuide: true,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, guideMsg]);
  };

  // Image Upload for Crop Doctor
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64String = (event.target?.result as string).split(",")[1];
      const preview = event.target?.result as string;
      setSelectedImage({
        data: base64String,
        mimeType: file.type || "image/jpeg",
        preview,
      });

      // If in Doctor tab, perform automatic disease analysis
      if (activeTab === "doctor") {
        runDoctorDiagnosis(base64String, file.type || "image/jpeg", preview);
      }
    };
    reader.readAsDataURL(file);
  };

  const runDoctorDiagnosis = async (base64: string, mimeType: string, preview: string) => {
    setLoading(true);
    setDoctorDiagnosis(null);
    setDoctorError(null);

    const diagnosisPrompt =
      lang === "te"
        ? "ఈ పంట ఫోటోను విశ్లేషించి వ్యాధి లేదా పురుగు పేరు, తీవ్రత, సేంద్రీయ నివారణ మరియు రసాయన నివారణ చర్యలను సులభమైన తెలుగులో వివరించండి."
        : lang === "hi"
        ? "इस फसल की फोटो का विश्लेषण करके रोग या कीट का नाम, गंभीरता, जैविक रोकथाम और रासायनिक उपचार सरल हिन्दी में बताएं।"
        : "Analyze this crop photo and diagnose the pest/disease, severity level, organic remedy, and chemical treatment in simple farmer language.";

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: diagnosisPrompt,
          lang,
          image: { data: base64, mimeType },
          systemInstruction: `You are Bhumitra AI Crop Doctor. Analyze crop leaf/stem images for Indian agriculture. Respond STRICTLY in ${lang === "te" ? "Telugu" : lang === "hi" ? "Hindi" : "simple Indian English"} using short village-friendly steps.`,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success || !data?.text) {
        const errMsg =
          data?.error ||
          (lang === "te"
            ? "పంట ఫోటో AI విశ్లేషణ ఇప్పుడు అందుబాటులో లేదు. దయచేసి మళ్లీ ప్రయత్నించండి."
            : lang === "hi"
            ? "फसल फोटो AI जांच अभी उपलब्ध नहीं है। कृपया पुनः प्रयास करें।"
            : "Crop photo AI diagnosis is currently unavailable. Please retry.");
        setDoctorError({ message: errMsg, preview, base64, mimeType });
        setLoading(false);
        return;
      }

      const text = data.text;
      setDoctorDiagnosis({
        image: preview,
        analysis: text,
      });

      const userMsg: Message = {
        id: "doctor-user-" + Date.now(),
        role: "user",
        text: lang === "te" ? "పంట వ్యాధి ఫోటో నిర్ధారణ" : lang === "hi" ? "फसल रोग फोटो जांच" : "Crop Disease Photo Check",
        image: preview,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      const modelMsg: Message = {
        id: "doctor-model-" + Date.now(),
        role: "model",
        text: text,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, userMsg, modelMsg]);
      speakText(text, modelMsg.id);
    } catch {
      const netErr =
        lang === "te"
          ? "నెట్‌వర్క్ లోపం వల్ల ఫోటో నిర్ధారణ కాలేదు. మళ్లీ ప్రయత్నించండి."
          : lang === "hi"
          ? "नेटवर्क समस्या के कारण फोटो जांच नहीं हो सकी। पुनः प्रयास करें।"
          : "Network error while analyzing photo. Please try again.";
      setDoctorError({ message: netErr, preview, base64, mimeType });
    }
    setLoading(false);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(id);
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  // Quick Regional Prompt Chips
  const REGIONAL_PROMPTS = {
    te: [
      { label: "🐛 పత్తిలో గులాబీ పురుగు నివారణ", query: "పత్తి పంటలో గులాబీ రంగు పురుగు నివారణ పద్ధతులు మరియు మందులు తెలపండి." },
      { label: "🌱 వరికి మొదటి దఫా ఎరువులు", query: "వరి పంటలో మొదటి దఫా వేయవలసిన ఎరువుల మోతాదు మరియు సమయం తెలపండి." },
      { label: "💰 నేటి మండి మార్కెట్ ధరలు", query: "నేటి వరంగల్ మరియు ఖమ్మం మార్కెట్లలో పత్తి, వరి, మిర్చి మండి ధరలు ఎంత ఉన్నాయి?" },
      { label: "🏛️ PM-కిసాన్ & రైతు సబ్సిడీలు", query: "రైతులకు అందుబాటులో ఉన్న ముఖ్య ప్రభుత్వ పథకాలు మరియు సబ్సిడీ వివరాలు తెలపండి." },
      { label: "🌍 నల్లరేగడి నేలలో ఏ పంట వేయాలి?", query: "నల్లరేగడి నేలకు అనువైన పంటలు మరియు భూసార నిర్వహణ పద్ధతులు తెలపండి." },
      { label: "🌿 వేప నూనె / జీవామృతం తయారీ", query: "సేంద్రీయ పురుగుమందు వేప కషాయం మరియు జీవామృతం ఎలా తయారు చేసుకోవాలి?" },
    ],
    hi: [
      { label: "🐛 कपास में गुलाबी सुंडी नियंत्रण", query: "कपास में गुलाबी सुंडी और सफेद मक्खी के प्रभावी नियंत्रण के उपाय बताएं।" },
      { label: "🌱 धान में खाद और यूरिया की मात्रा", query: "धान की फसल में यूरिया, डीएपी और पोटाश डालने का सही समय और मात्रा क्या है?" },
      { label: "💰 आज के ताजा मंडी भाव", query: "आज के प्रमुख अनाज, कपास और मक्का के मंडी भाव क्या चल रहे हैं?" },
      { label: "🏛️ पीएम किसान व सरकारी सब्सिडी", query: "पीएम किसान सम्मान निधि और ड्रिप सिंचाई सब्सिडी के बारे में जानकारी दें।" },
      { label: "🌍 काली मिट्टी के लिए सर्वोत्तम फसल", query: "काली मिट्टी में अधिक पैदावार के लिए कौन सी फसलें और खाद प्रबंधन उपयुक्त हैं?" },
      { label: "🌿 जैविक कीटनाशक / नीमास्त्र विधि", query: "घर पर जैविक कीटनाशक नीमास्त्र और जीवामृत तैयार करने की विधि बताएं।" },
    ],
    en: [
      { label: "🐛 Pink Bollworm in Cotton", query: "How to control pink bollworm and sucking pests in cotton crops?" },
      { label: "🌱 Fertilizer Schedule for Paddy", query: "What is the complete basal and top-dressing fertilizer schedule for paddy?" },
      { label: "💰 Today's Mandi Market Prices", query: "What are today's prevailing Mandi market rates for cotton, paddy, and chilli?" },
      { label: "🏛️ PM-KISAN & Govt Subsidies", query: "Explain PM-KISAN, PMKSY drip irrigation subsidies, and PMFBY insurance." },
      { label: "🌍 Best Crops for Black Soil", query: "What are the most profitable crop rotations and soil practices for black regur soil?" },
      { label: "🌿 Organic Bio-Pesticide Prep", query: "How to prepare organic bio-pesticides like Neemastra and Jeevamrutham?" },
    ],
  };

  const currentPrompts = REGIONAL_PROMPTS[lang as "te" | "hi" | "en"] || REGIONAL_PROMPTS.en;

  return (
    <div style={{ maxWidth: 840, margin: "0 auto", padding: "14px 16px 84px" }}>
      {/* Top Header Card */}
      <div
        style={{
          background: C.primary,
          borderRadius: 16,
          padding: "18px 20px",
          color: "#fff",
          marginBottom: 14,
          border: `1px solid ${C.primary2}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {onBack && (
              <button
                onClick={onBack}
                aria-label={t("back_to_home")}
                style={{
                  background: "rgba(255,255,255,0.14)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  borderRadius: 10,
                  width: 44,
                  height: 44,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "#fff",
                }}
              >
                <ArrowLeft size={19} />
              </button>
            )}
            <div style={{ width: 44, height: 44, borderRadius: 12, background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Bot size={24} color="#fff" />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 19, display: "flex", alignItems: "center", gap: 8, letterSpacing: "-0.01em" }}>
                {t("ai_assistant_title")}
                <span style={{ fontSize: 11, background: "rgba(255,255,255,0.16)", padding: "2px 8px", borderRadius: 6, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <Sparkles size={11} color="#FDE047" /> {lang === "te" ? "స్మార్ట్ అగ్రి AI" : lang === "hi" ? "स्मार्ट एग्री AI" : "Smart Agri AI"}
                </span>
              </div>
              <div style={{ fontSize: 12.5, opacity: 0.88, marginTop: 2 }}>
                {t("ai_assistant_subtitle")}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(0,0,0,0.22)", padding: 4, borderRadius: 10 }}>
            <Globe size={14} style={{ opacity: 0.85, marginLeft: 6, marginRight: 2 }} />
            {LANGUAGES.map((l) => {
              const isSelected = lang === l.code;
              return (
                <button
                  key={l.code}
                  onClick={() => onSetLang && onSetLang(l.code)}
                  style={{
                    background: isSelected ? C.accent : "transparent",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "6px 10px",
                    minHeight: 36,
                    fontSize: 12,
                    fontWeight: isSelected ? 800 : 600,
                    cursor: "pointer",
                  }}
                >
                  {l.native}
                </button>
              );
            })}
          </div>
        </div>

        {/* Farmer Context Strip */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontSize: 12, background: "rgba(0,0,0,0.18)", padding: "8px 12px", borderRadius: 10 }}>
          <span style={{ fontWeight: 700, color: "#FDE047", display: "flex", alignItems: "center", gap: 4 }}>
            <CheckCircle2 size={14} /> {t("ai_context_badge")}:
          </span>
          <span>{profile?.location || "Warangal, TS"}</span>
          <span>•</span>
          <span className="tabular-nums">{profile?.farmSize || "3.5"}</span>
          <span>•</span>
          <span>{profile?.crops?.join(", ") || "Cotton, Paddy"}</span>
          <span>•</span>
          <span>{profile?.soilType || "Black soil"}</span>
        </div>
      </div>

      {/* Mode Navigation Tabs */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, marginBottom: 14, background: C.sky, padding: 5, borderRadius: 12, border: `1px solid ${C.border}` }}>
        <button
          onClick={() => { setActiveTab("voice"); stopSpeaking(); }}
          style={{
            minHeight: 44, padding: "8px 10px", borderRadius: 9, border: "none", cursor: "pointer",
            background: activeTab === "voice" ? "#fff" : "transparent",
            color: activeTab === "voice" ? C.primary : C.inkSoft,
            fontWeight: activeTab === "voice" ? 800 : 600,
            fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            boxShadow: activeTab === "voice" ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
          }}
        >
          <Mic size={17} /> {t("ai_mode_voice")}
        </button>

        <button
          onClick={() => { setActiveTab("chat"); stopSpeaking(); }}
          style={{
            minHeight: 44, padding: "8px 10px", borderRadius: 9, border: "none", cursor: "pointer",
            background: activeTab === "chat" ? "#fff" : "transparent",
            color: activeTab === "chat" ? C.primary : C.inkSoft,
            fontWeight: activeTab === "chat" ? 800 : 600,
            fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            boxShadow: activeTab === "chat" ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
          }}
        >
          <Bot size={17} /> {t("ai_mode_chat")}
        </button>

        <button
          onClick={() => { setActiveTab("doctor"); stopSpeaking(); }}
          style={{
            minHeight: 44, padding: "8px 10px", borderRadius: 9, border: "none", cursor: "pointer",
            background: activeTab === "doctor" ? "#fff" : "transparent",
            color: activeTab === "doctor" ? C.primary : C.inkSoft,
            fontWeight: activeTab === "doctor" ? 800 : 600,
            fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            boxShadow: activeTab === "doctor" ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
          }}
        >
          <Camera size={17} /> {t("ai_mode_doctor")}
        </button>
      </div>

      {/* MODE 1: VOICE ASSISTANT */}
      {activeTab === "voice" && (
        <div style={{ background: C.card, borderRadius: 16, padding: 22, border: `1px solid ${C.border}`, textAlign: "center" }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: C.accent, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
            {lang === "te" ? "ప్రత్యక్ష వాయిస్ సంభాషణ" : lang === "hi" ? "लाइव वॉयस बातचीत" : "Live Regional Voice Assistant"}
          </div>

          <div style={{ fontSize: 18, fontWeight: 800, color: C.ink, marginBottom: 6 }}>
            {listening ? t("ai_voice_active_listening") : t("ai_voice_tap_prompt")}
          </div>

          <p style={{ fontSize: 13.5, color: C.inkSoft, maxWidth: 480, margin: "0 auto 22px", lineHeight: 1.5 }}>
            {lang === "te"
              ? "మీ ప్రాంతీయ తెలుగు మాండలికంలో పంటలు, తెగుళ్ళు, ఎరువులు లేదా మార్కెట్ ధరల గురించి మాట్లాడండి."
              : lang === "hi"
              ? "अपनी हिन्दी भाषा में फसल सुरक्षा, खाद, मंडी भाव या सरकारी योजनाओं के बारे में बोलें।"
              : "Speak naturally in English or your regional language for instant spoken agronomy advice."}
          </p>

          <div style={{ position: "relative", width: 128, height: 128, margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <button
              onClick={toggleListening}
              aria-label={listening ? t("stop_btn") : t("ai_mode_voice")}
              style={{
                width: 104, height: 104, borderRadius: 24, border: "none", cursor: "pointer",
                background: listening ? C.danger : C.accent, color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: listening ? "0 8px 20px rgba(185,28,28,0.32)" : "0 8px 20px rgba(200,109,20,0.28)",
              }}
            >
              {listening ? <MicOff size={42} /> : <Mic size={42} />}
            </button>
          </div>

          {/* Audio Waveform Bars */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 6, height: 28, marginBottom: 18 }}>
            {[30, 65, 100, 45, 80, 55, 90, 40, 70, 35].map((h, i) => (
              <div
                key={i}
                style={{
                  width: 4,
                  height: listening ? `${h}%` : "18%",
                  background: listening ? C.accent : C.border,
                  borderRadius: 4,
                  transition: "height 0.2s ease-in-out",
                }}
              />
            ))}
          </div>

          {transcript && (
            <div style={{ background: C.paper, borderRadius: 12, padding: "12px 16px", marginBottom: 18, textAlign: "left", border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.inkSoft, marginBottom: 4, textTransform: "uppercase" }}>
                {t("you_said")} ({speechLang})
              </div>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: C.ink }}>
                &ldquo;{transcript}&rdquo;
              </div>
            </div>
          )}

          {messages.length > 0 && messages[messages.length - 1].role === "model" && (() => {
            const lastMsg = messages[messages.length - 1];
            return (
              <div
                style={{
                  background: lastMsg.isError ? "#FEF2F2" : C.leafLight,
                  borderRadius: 14,
                  padding: "14px 18px",
                  textAlign: "left",
                  border: `1px solid ${lastMsg.isError ? "#FCA5A5" : C.border}`,
                  marginBottom: 20,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8, gap: 8, flexWrap: "wrap" }}>
                  <div style={{ fontSize: 12.5, fontWeight: 800, color: lastMsg.isError ? C.danger : C.primary, display: "flex", alignItems: "center", gap: 6 }}>
                    {lastMsg.isError ? <AlertCircle size={16} /> : <Bot size={16} />}
                    <span>
                      {t("bhumitra_ai")} ({LANG_NAMES[lang as "te" | "hi" | "en"] || "English"})
                    </span>
                    {lastMsg.isOfflineGuide && (
                      <span style={{ fontSize: 10.5, background: "#FEF3C7", color: "#92400E", padding: "2px 6px", borderRadius: 6 }}>
                        {lang === "te" ? "ఆఫ్‌లైన్ గైడ్" : lang === "hi" ? "ऑफ़लाइन गाइड" : "Offline Guide"}
                      </span>
                    )}
                  </div>
                  <SpeakButton text={lastMsg.text} lang={lang} id={lastMsg.id} compact />
                </div>

                <div style={{ fontSize: 14.5, lineHeight: 1.6, color: lastMsg.isError ? "#991B1B" : C.ink, whiteSpace: "pre-line" }}>
                  {lastMsg.text}
                </div>

                {lastMsg.isError && lastMsg.retryQuery && (
                  <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                    <button
                      type="button"
                      onClick={() => handleSendMessage(lastMsg.retryQuery)}
                      style={{
                        background: C.danger, color: "#fff", border: "none", borderRadius: 8,
                        padding: "8px 14px", fontSize: 12.5, fontWeight: 700, cursor: "pointer",
                        display: "inline-flex", alignItems: "center", gap: 6,
                      }}
                    >
                      <RefreshCw size={13} /> {t("retry_btn")}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleShowOfflineGuide(lastMsg.retryQuery!)}
                      style={{
                        background: "#fff", color: C.ink, border: `1px solid ${C.border}`, borderRadius: 8,
                        padding: "8px 14px", fontSize: 12.5, fontWeight: 700, cursor: "pointer",
                        display: "inline-flex", alignItems: "center", gap: 6,
                      }}
                    >
                      <BookOpen size={13} /> {lang === "te" ? "ప్రాథమిక ఆఫ్‌లైన్ గైడ్" : lang === "hi" ? "बेसिक ऑफ़लाइन गाइड देखें" : "View Basic Offline Guide"}
                    </button>
                  </div>
                )}
              </div>
            );
          })()}

          {/* Quick Regional Suggestions */}
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>
              {t("ai_quick_prompts_title")}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {currentPrompts.slice(0, 4).map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p.query)}
                  style={{
                    background: "#fff", border: `1px solid ${C.border}`, borderRadius: 10,
                    padding: "10px 12px", minHeight: 44, fontSize: 13, fontWeight: 600, color: C.ink, cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Suggested Crops Quick Jump */}
          <div style={{ textAlign: "left", marginTop: 18 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.primary, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em", display: "flex", alignItems: "center", gap: 6 }}>
              <Wheat size={14} color={C.accent} />
              {lang === "te" ? "సిఫార్సు చేయబడిన పంటలు (ఎంచుకోవడానికి నొక్కండి):" : lang === "hi" ? "अनुशंसित फसलें (चयन हेतु क्लिक करें):" : "Open Crop Advisory Hub"}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {[
                { key: "cotton", name: lang === "te" ? "పత్తి" : lang === "hi" ? "कपास" : "Cotton" },
                { key: "chilli", name: lang === "te" ? "మిర్చి" : lang === "hi" ? "मिर्च" : "Chilli" },
                { key: "paddy", name: lang === "te" ? "వరి (ధాన్యం)" : lang === "hi" ? "धान (चावल)" : "Paddy" },
                { key: "maize", name: lang === "te" ? "మొక్కజొన్న" : lang === "hi" ? "मक्का" : "Maize" },
                { key: "chickpea", name: lang === "te" ? "శనగలు" : lang === "hi" ? "चना" : "Chickpea" },
                { key: "turmeric", name: lang === "te" ? "పసుపు" : lang === "hi" ? "हल्दी" : "Turmeric" },
              ].map((cropItem) => (
                <button
                  key={cropItem.key}
                  type="button"
                  onClick={() => {
                    if (typeof setSelectedCrop === "function") {
                      setSelectedCrop(cropItem.key);
                    }
                    if (profile && profile.crops && !profile.crops.includes(cropItem.name)) {
                      profile.crops = [...profile.crops, cropItem.name];
                    }
                    notify?.(`${lang === "te" ? "ఎంచుకున్న పంట" : lang === "hi" ? "चुनी गई फसल" : "Selected Crop"}: ${cropItem.name}`);
                    go?.("crop");
                  }}
                  style={{
                    background: C.paper,
                    border: `1px solid ${C.border}`,
                    borderRadius: 10,
                    padding: "6px 10px",
                    minHeight: 44,
                    fontSize: 13,
                    fontWeight: 700,
                    color: C.primary,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <img
                    src={getCropImage(cropItem.key)}
                    alt={cropItem.name}
                    style={{ width: 28, height: 28, borderRadius: 6, objectFit: "cover", flexShrink: 0 }}
                  />
                  <span>{cropItem.name}</span>
                  <ChevronRight size={14} color={C.leaf} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: CHAT & QUESTIONS */}
      {activeTab === "chat" && (
        <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden", display: "flex", flexDirection: "column", height: "640px" }}>
          <div style={{ background: C.paper, padding: "10px 16px", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: C.inkSoft }}>
              {lang === "te" ? "తెలుగు వ్యవసాయ సంభాషణ" : lang === "hi" ? "हिन्दी कृषि संवाद" : "Multilingual Farming Chat"}
            </div>
            <button
              onClick={() => {
                setMessages([{
                  id: "reset-" + Date.now(),
                  role: "model",
                  text: getGreeting(lang),
                  timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                }]);
                stopSpeaking();
              }}
              style={{ background: "none", border: "none", color: C.inkSoft, fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, minHeight: 36 }}
            >
              <Trash2 size={14} /> {t("ai_clear_chat")}
            </button>
          </div>

          <div ref={chatScrollRef} style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 14, background: C.paper }}>
            {messages.map((m) => {
              const isUser = m.role === "user";
              const isCopied = copiedMsgId === m.id;

              return (
                <div key={m.id} style={{ display: "flex", gap: 10, justifyContent: isUser ? "flex-end" : "flex-start" }}>
                  {!isUser && (
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: m.isError ? "#FEE2E2" : C.leafLight, border: `1px solid ${m.isError ? "#FCA5A5" : C.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                      {m.isError ? <AlertCircle size={17} color={C.danger} /> : <Bot size={17} color={C.primary} />}
                    </div>
                  )}

                  <div style={{ maxWidth: "82%", display: "flex", flexDirection: "column", alignItems: isUser ? "flex-end" : "flex-start" }}>
                    {m.image && (
                      <img src={m.image} alt="Upload preview" style={{ maxWidth: 220, maxHeight: 180, borderRadius: 10, marginBottom: 6, objectFit: "cover", border: `1px solid ${C.border}` }} />
                    )}

                    <div style={{
                      padding: "11px 14px", borderRadius: 12, fontSize: 14, lineHeight: 1.55,
                      background: isUser ? C.primary : m.isError ? "#FEF2F2" : "#fff",
                      color: isUser ? "#fff" : m.isError ? "#991B1B" : C.ink,
                      border: isUser ? "none" : `1px solid ${m.isError ? "#FCA5A5" : C.border}`,
                      whiteSpace: "pre-line",
                    }}>
                      {m.isOfflineGuide && (
                        <div style={{ fontSize: 10.5, fontWeight: 800, color: "#92400E", background: "#FEF3C7", display: "inline-block", padding: "2px 6px", borderRadius: 5, marginBottom: 6 }}>
                          {lang === "te" ? "ఆఫ్‌లైన్ ప్రాథమిక గైడ్" : lang === "hi" ? "ऑफ़लाइन बेसिक गाइड" : "Offline Basic Guide"}
                        </div>
                      )}
                      <div>{m.text}</div>
                    </div>

                    {!isUser && (
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 4, paddingLeft: 2, flexWrap: "wrap" }}>
                        <span className="tabular-nums" style={{ fontSize: 11, color: C.inkSoft }}>{m.timestamp}</span>

                        <SpeakButton text={m.text} lang={lang} id={m.id} compact />

                        {!m.isError && (
                          <button
                            onClick={() => copyToClipboard(m.text, m.id)}
                            style={{ background: "none", border: "none", cursor: "pointer", color: isCopied ? C.primary : C.inkSoft, display: "flex", alignItems: "center", gap: 3, fontSize: 11.5, fontWeight: 600 }}
                          >
                            {isCopied ? <Check size={13} color={C.primary} /> : <Copy size={13} />}
                            {isCopied ? t("ai_copied") : t("ai_copy_advice")}
                          </button>
                        )}

                        {m.isError && m.retryQuery && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleSendMessage(m.retryQuery)}
                              style={{ background: C.danger, color: "#fff", border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 11.5, fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 }}
                            >
                              <RefreshCw size={12} /> {t("retry_btn")}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleShowOfflineGuide(m.retryQuery!)}
                              style={{ background: "#fff", color: C.ink, border: `1px solid ${C.border}`, borderRadius: 6, padding: "4px 10px", fontSize: 11.5, fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 }}
                            >
                              <BookOpen size={12} /> {lang === "te" ? "ఆఫ్‌లైన్ గైడ్" : lang === "hi" ? "ऑफ़लाइन गाइड" : "Offline Guide"}
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: C.leafLight, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Bot size={17} color={C.primary} />
                </div>
                <div style={{ background: "#fff", padding: "10px 14px", borderRadius: 12, border: `1px solid ${C.border}`, fontSize: 13, color: C.inkSoft, display: "flex", alignItems: "center", gap: 8 }}>
                  <RefreshCw size={14} className="bhm-spin" /> {t("thinking_label")}
                </div>
              </div>
            )}
          </div>

          <div style={{ padding: "8px 12px", background: C.sky, borderTop: `1px solid ${C.border}`, overflowX: "auto", whiteSpace: "nowrap", display: "flex", gap: 6 }}>
            {currentPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p.query)}
                style={{
                  background: "#fff", border: `1px solid ${C.border}`, borderRadius: 8,
                  padding: "6px 10px", fontSize: 12, fontWeight: 600, color: C.ink, cursor: "pointer",
                  flexShrink: 0
                }}
              >
                {p.label}
              </button>
            ))}
          </div>

          {selectedImage && (
            <div style={{ padding: "8px 16px", background: C.sky, display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `1px solid ${C.border}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <img src={selectedImage.preview} alt="Preview" style={{ width: 36, height: 36, borderRadius: 8, objectFit: "cover" }} />
                <span style={{ fontSize: 12.5, fontWeight: 600, color: C.ink }}>
                  {lang === "te" ? "ఫోటో పంపడానికి సిద్ధంగా ఉంది" : lang === "hi" ? "फ़ोटो भेजने के लिए तैयार है" : "Photo ready to send"}
                </span>
              </div>
              <button onClick={() => setSelectedImage(null)} style={{ background: "none", border: "none", color: C.danger, fontSize: 12, cursor: "pointer", fontWeight: 700 }}>
                {lang === "te" ? "తీసివేయండి" : lang === "hi" ? "हटाएं" : "Remove"}
              </button>
            </div>
          )}

          <div style={{ padding: 12, background: C.card, borderTop: `1px solid ${C.border}`, display: "flex", gap: 8, alignItems: "center" }}>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleImageSelect}
            />

            <button
              onClick={() => fileInputRef.current?.click()}
              aria-label={t("ai_upload_photo_btn")}
              style={{
                width: 44, height: 44, borderRadius: 10, background: C.paper, border: `1px solid ${C.border}`,
                display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: C.inkSoft, flexShrink: 0
              }}
            >
              <Camera size={20} />
            </button>

            <button
              onClick={toggleListening}
              aria-label={listening ? t("stop_btn") : t("ai_mode_voice")}
              style={{
                width: 44, height: 44, borderRadius: 10,
                background: listening ? C.danger : C.paper,
                border: `1px solid ${listening ? C.danger : C.border}`,
                color: listening ? "#fff" : C.inkSoft,
                display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0
              }}
            >
              <Mic size={20} />
            </button>

            <input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder={lang === "te" ? "మీ ప్రశ్న ఇక్కడ టైప్ చేయండి..." : lang === "hi" ? "अपना प्रश्न यहाँ टाइप करें..." : "Ask Bhumitra AI about farming..."}
              style={{
                flex: 1, minHeight: 44, padding: "10px 14px", borderRadius: 10, border: `1px solid ${C.border}`,
                fontSize: 14, outline: "none", color: C.ink
              }}
            />

            <button
              onClick={() => handleSendMessage()}
              disabled={(!inputText.trim() && !selectedImage) || loading}
              aria-label={t("ai_send_query")}
              style={{
                background: (inputText.trim() || selectedImage) ? C.primary : C.border,
                color: "#fff", border: "none", borderRadius: 10, width: 48, height: 44, flexShrink: 0,
                cursor: (inputText.trim() || selectedImage) ? "pointer" : "not-allowed",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      {/* MODE 3: AI CROP DOCTOR */}
      {activeTab === "doctor" && (
        <div style={{ background: C.card, borderRadius: 16, padding: 20, border: `1px solid ${C.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{ width: 42, height: 42, borderRadius: 10, background: C.leafLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Camera size={22} color={C.primary} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 17, color: C.ink }}>{t("ai_crop_doctor_title")}</div>
              <div style={{ fontSize: 13, color: C.inkSoft }}>{t("ai_crop_doctor_desc")}</div>
            </div>
          </div>

          <div
            style={{
              border: `2px dashed ${C.accent}`, borderRadius: 14, padding: 24, textAlign: "center",
              background: C.accentLight, margin: "16px 0", cursor: "pointer",
            }}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleImageSelect}
            />

            <div style={{ width: 54, height: 54, borderRadius: 14, background: C.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px" }}>
              <ImageIcon size={26} />
            </div>

            <div style={{ fontWeight: 800, fontSize: 15.5, color: C.ink, marginBottom: 4 }}>
              {t("ai_upload_photo_btn")}
            </div>
            <div style={{ fontSize: 13, color: C.inkSoft }}>
              {lang === "te"
                ? "పత్తి, వరి, మిర్చి లేదా కూరగాయల ఆకు ఫోటోను అప్‌లోడ్ చేయండి"
                : lang === "hi"
                ? "कपास, धान, मिर्च या सब्जियों की पत्ती का फोटो अपलोड करें"
                : "Upload cotton, paddy, chilli, or vegetable leaf photo for instant diagnosis"}
            </div>
          </div>

          {doctorError && (
            <div style={{ background: "#FEF2F2", borderRadius: 14, padding: 16, border: "1.5px solid #FCA5A5", marginTop: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: C.danger, fontWeight: 800, fontSize: 14, marginBottom: 6 }}>
                <AlertCircle size={18} />
                <span>{doctorError.message}</span>
              </div>
              <button
                type="button"
                onClick={() => runDoctorDiagnosis(doctorError.base64, doctorError.mimeType, doctorError.preview)}
                style={{
                  background: C.danger, color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px",
                  fontSize: 13, fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6,
                }}
              >
                <RefreshCw size={14} /> {t("retry_btn")}
              </button>
            </div>
          )}

          {doctorDiagnosis && (
            <div style={{ background: C.paper, borderRadius: 14, padding: 18, border: `1px solid ${C.leaf}`, marginTop: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, gap: 8, flexWrap: "wrap" }}>
                <div style={{ fontWeight: 800, fontSize: 15.5, color: C.primary, display: "flex", alignItems: "center", gap: 6 }}>
                  <ShieldCheck size={20} color={C.leaf} /> {t("ai_diagnosis_result")}
                </div>
                <SpeakButton text={doctorDiagnosis.analysis} lang={lang} id="diagnosis-audio" compact />
              </div>

              {doctorDiagnosis.image && (
                <img
                  src={doctorDiagnosis.image}
                  alt={t("ai_diagnosis_result")}
                  style={{ width: "100%", maxHeight: 240, objectFit: "cover", borderRadius: 10, marginBottom: 14, border: `1px solid ${C.border}` }}
                />
              )}

              <div style={{ fontSize: 14.5, lineHeight: 1.6, color: C.ink, whiteSpace: "pre-line" }}>
                {doctorDiagnosis.analysis}
              </div>

              <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
                {go && (
                  <>
                    <button
                      onClick={() => go("experts")}
                      style={{
                        flex: 1, minHeight: 44, padding: "10px 14px", borderRadius: 10, background: C.primary, color: "#fff",
                        border: "none", fontWeight: 700, fontSize: 13.5, cursor: "pointer"
                      }}
                    >
                      {lang === "te" ? "వ్యవసాయ నిపుణుడితో మాట్లాడండి" : lang === "hi" ? "कृषि विशेषज्ञ से बात करें" : "Consult Agronomist"}
                    </button>
                    <button
                      onClick={() => go("equipment")}
                      style={{
                        flex: 1, minHeight: 44, padding: "10px 14px", borderRadius: 10, background: "#fff", color: C.primary,
                        border: `1px solid ${C.primary}`, fontWeight: 700, fontSize: 13.5, cursor: "pointer"
                      }}
                    >
                      {lang === "te" ? "స్ప్రేయర్ యంత్రం అద్దెకు తీసుకోండి" : lang === "hi" ? "स्प्रेयर उपकरण किराए पर लें" : "Rent Farm Sprayer"}
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Common Crop Diseases Quick Samples */}
          <div style={{ marginTop: 20 }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: C.inkSoft, marginBottom: 10, textTransform: "uppercase", display: "flex", alignItems: "center", gap: 6 }}>
              <img src={FEATURE_IMAGES.pest} alt="" style={{ width: 22, height: 22, borderRadius: 5, objectFit: "cover" }} />
              {lang === "te" ? "తరచుగా వచ్చే పంట తెగుళ్ళు & నివారణలు" : lang === "hi" ? "सामान्य फसल रोग और रोकथाम" : "Common Crop Diseases & Solutions"}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
              <button
                type="button"
                onClick={() => { setActiveTab("chat"); handleSendMessage(lang === "te" ? "పత్తిలో గులాబీ రంగు పురుగు నివారణ పద్ధతులు" : lang === "hi" ? "कपास में गुलाबी सुंडी का उपचार" : "Pink bollworm treatment in cotton"); }}
                style={{ background: C.paper, padding: 14, borderRadius: 12, border: `1px solid ${C.border}`, cursor: "pointer", textAlign: "left" }}
              >
                <div style={{ fontWeight: 800, fontSize: 14, color: C.ink, marginBottom: 4 }}>
                  {lang === "te" ? "పత్తి: గులాబీ రంగు పురుగు" : lang === "hi" ? "कपास: गुलाबी सुंडी" : "Cotton: Pink Bollworm"}
                </div>
                <div style={{ fontSize: 12.5, color: C.inkSoft }}>
                  {lang === "te" ? "లింగాకర్షక బుట్టలు & వేప నూనె పిచికారీ" : lang === "hi" ? "फेरोमोन ट्रैप व नीम तेल छिड़काव" : "Pheromone traps & neem oil spray"}
                </div>
              </button>

              <button
                type="button"
                onClick={() => { setActiveTab("chat"); handleSendMessage(lang === "te" ? "వరిలో కాండం తొలిచే పురుగు మరియు అగ్గి తెగులు" : lang === "hi" ? "धान में तना छेदक और झुलसा रोग" : "Paddy stem borer and blast disease"); }}
                style={{ background: C.paper, padding: 14, borderRadius: 12, border: `1px solid ${C.border}`, cursor: "pointer", textAlign: "left" }}
              >
                <div style={{ fontWeight: 800, fontSize: 14, color: C.ink, marginBottom: 4 }}>
                  {lang === "te" ? "వరి: కాండం తొలిచే పురుగు" : lang === "hi" ? "धान: तना छेदक कीट" : "Paddy: Stem Borer & Blast"}
                </div>
                <div style={{ fontSize: 12.5, color: C.inkSoft }}>
                  {lang === "te" ? "క్లోరాంట్రానిలిప్రోల్ & ట్రైసైక్లాజోల్ నివారణ" : lang === "hi" ? "क्लोरांट्रानिलिप्रोल व ट्राईसाइक्लाजोल" : "Chlorantraniliprole & Tricyclazole"}
                </div>
              </button>

              <button
                type="button"
                onClick={() => { setActiveTab("chat"); handleSendMessage(lang === "te" ? "మిరపలో ఆకు ముడత మరియు నల్లి నివారణ" : lang === "hi" ? "मिर्च में पत्ता मरोड़ और माइट्स" : "Chilli leaf curl and mite management"); }}
                style={{ background: C.paper, padding: 14, borderRadius: 12, border: `1px solid ${C.border}`, cursor: "pointer", textAlign: "left" }}
              >
                <div style={{ fontWeight: 800, fontSize: 14, color: C.ink, marginBottom: 4 }}>
                  {lang === "te" ? "మిరప: ఆకు ముడత వైరస్" : lang === "hi" ? "मिर्च: पत्ता मरोड़ रोग" : "Chilli: Leaf Curl & Mites"}
                </div>
                <div style={{ fontSize: 12.5, color: C.inkSoft }}>
                  {lang === "te" ? "డయాఫెంథియురాన్ & పసుపు రంగు జిగురు అట్టలు" : lang === "hi" ? "डायफेन्थियूरॉन व पीले चिपचिपे कार्ड" : "Diafenthiuron & Yellow sticky traps"}
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={{ marginTop: 18, textAlign: "center", fontSize: 12, color: C.inkSoft, padding: "0 16px" }}>
        {t("ai_disclaimer")}
      </div>
    </div>
  );
}
