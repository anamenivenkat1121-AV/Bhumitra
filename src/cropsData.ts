import { Wrench, Package, Sprout, FlaskConical } from "lucide-react";

export interface CropMultilingualText {
  en: string;
  te: string;
  hi: string;
}

export interface CropGrowthPoint {
  stage: CropMultilingualText;
  timeline: string;
  Nitrogen: number;
  Phosphorus: number;
  Potassium: number;
  Water: number;
}

export interface CropStageGuide {
  step: CropMultilingualText;
  desc: CropMultilingualText;
}

export interface CropSmallTool {
  id: string;
  name: CropMultilingualText;
  price: number;
  rentPrice: string;
  icon: any;
  desc: CropMultilingualText;
}

export interface CropDetailInfo {
  key: string;
  name: CropMultilingualText;
  emoji: string;
  season: CropMultilingualText;
  duration: CropMultilingualText;
  idealSoil: CropMultilingualText;
  waterNeed: CropMultilingualText;
  currentStage: CropMultilingualText;
  healthStatus: CropMultilingualText;
  nextFertilizer: CropMultilingualText;
  pestAlert: CropMultilingualText;
  yieldEstimate: CropMultilingualText;
  marketRate: string;
  recommendedSchemes: string[];
  growthChartData: CropGrowthPoint[];
  stages: CropStageGuide[];
  smallTools: CropSmallTool[];
}

export const ALL_CROPS_REGISTRY: Record<string, CropDetailInfo> = {
  cotton: {
    key: "cotton",
    emoji: "🌱",
    name: { en: "Cotton (Bt Cotton)", te: "పత్తి (Bt Cotton)", hi: "कपास (बीटी कॉटन)" },
    season: { en: "Kharif (Monsoon)", te: "ఖరీఫ్ (వర్షాకాలం)", hi: "खरीफ (मानसून)" },
    duration: { en: "150 - 180 days", te: "150 - 180 రోజులు", hi: "150 - 180 दिन" },
    idealSoil: { en: "Deep Black Cotton Soil (Regur)", te: "నల్లరేగడి నేల (లోతైన రేగర్)", hi: "गहरी काली कपास मिट्टी (रेगुर)" },
    waterNeed: { en: "Moderate (550 - 650 mm)", te: "మధ్యస్థం (550 - 650 మి.మీ)", hi: "मध्यम (550 - 650 मिमी)" },
    currentStage: { en: "Flowering & Square Formation", te: "పూత & గూడు కట్టే దశ", hi: "फूल व गूलर बनने की अवस्था" },
    healthStatus: { en: "Healthy & Vigorous Growth", te: "పుష్టిగా & ఆరోగ్యకరంగా ఉంది", hi: "स्वस्थ एवं उत्कृष्ट वृद्धि" },
    nextFertilizer: {
      en: "Urea 25kg + MOP 15kg/acre in 4 days (Boll development stage)",
      te: "యూరియా 25కిలోలు + పొటాష్ 15కిలోలు/ఎకరం - 4 రోజుల్లో (కాయల పెరుగుదల)",
      hi: "यूरिया 25 किग्रा + पोटाश 15 किग्रा/एकड़ - 4 दिनों में (गूलर विकास)"
    },
    pestAlert: {
      en: "Pink Bollworm & Whitefly vigilance alert - Install pheromone traps (5/acre).",
      te: "గులాబీ రంగు బొల్లువార్మ్ & తెల్లదోమ హెచ్చరిక - ఎకరానికి 5 లింగాకర్షక బుట్టలు అమర్చండి.",
      hi: "गुलाबी सुंडी व सफेद मक्खी चेतावनी - प्रति एकड़ 5 फेरोमोन ट्रैप लगाएं।"
    },
    yieldEstimate: { en: "10 - 14 Quintals / Acre", te: "10 - 14 క్వింటాళ్ళు / ఎకరం", hi: "10 - 14 क्विंटल / एकड़" },
    marketRate: "₹7,450 / Q",
    recommendedSchemes: ["sc1", "sc2", "sc3", "sc5"],
    growthChartData: [
      { stage: { en: "Sowing", te: "విత్తనం", hi: "बुवाई" }, timeline: "Day 1-15", Nitrogen: 20, Phosphorus: 40, Potassium: 20, Water: 30 },
      { stage: { en: "Vegetative", te: "శాకీయ దశ", hi: "वानस्पतिक" }, timeline: "Day 16-45", Nitrogen: 65, Phosphorus: 50, Potassium: 45, Water: 55 },
      { stage: { en: "Flowering", te: "పూత దశ", hi: "फूल आना" }, timeline: "Day 46-90", Nitrogen: 90, Phosphorus: 75, Potassium: 85, Water: 85 },
      { stage: { en: "Boll Dev", te: "కాయ దశ", hi: "गूलर बनना" }, timeline: "Day 91-135", Nitrogen: 70, Phosphorus: 85, Potassium: 100, Water: 70 },
      { stage: { en: "Harvest", te: "కోత దశ", hi: "कटाई" }, timeline: "Day 136+", Nitrogen: 20, Phosphorus: 30, Potassium: 40, Water: 20 }
    ],
    stages: [
      {
        step: { en: "1. Sowing & Seed Treatment", te: "1. విత్తనం & విత్తన శుద్ధి", hi: "1. बुवाई एवं बीज उपचार" },
        desc: {
          en: "Treat seeds with Bio-fungicide (Trichoderma) & Imidacloprid. Sow at 90x45 cm spacing.",
          te: "ట్రైకోడెర్మా మరియు ఇమిడాక్లోప్రిడ్‌తో విత్తన శుద్ధి చేయండి. 90x45 సెం.మీ దూరంలో విత్తండి.",
          hi: "ट्राइकोडर्मा व इमिडाक्लोप्रिड से बीज उपचार करें। 90x45 सेमी की दूरी पर बोएं।"
        }
      },
      {
        step: { en: "2. Vegetative Care & Weeding", te: "2. మొక్క పెరుగుదల & కలుపు నివారణ", hi: "2. वानस्पतिक देखभाल व निराई" },
        desc: {
          en: "Keep field weed-free during first 45 days. Apply first light inter-cultivation with power tiller.",
          te: "మొదటి 45 రోజులు కలుపు లేకుండా ఉంచండి. గుంటుకతో అంతరకృషి చేయండి.",
          hi: "पहले 45 दिनों तक खेत को खरपतवार मुक्त रखें। पावर टिलर से हल्की गुड़ाई करें।"
        }
      },
      {
        step: { en: "3. Integrated Pest Control", te: "3. సమగ్ర సస్యరక్షణ", hi: "3. एकीकृत कीट प्रबंधन" },
        desc: {
          en: "Spray Neem oil (5ml/L) preventively. Spray recommended flonicamid for sucking pests.",
          te: "వేప నూనె (5మి.లీ/లీ) పిచికారీ చేయండి. రసం పీల్చే పురుగులకు ఫ్లోనికామిడ్ వాడండి.",
          hi: "नीम तेल (5ml/L) का छिड़काव करें। रस चूसक कीटों हेतु अनुशंसित दवा डालें।"
        }
      },
      {
        step: { en: "4. Clean Picking & Storage", te: "4. పరిశుభ్రమైన సేకరణ & నిల్వ", hi: "4. स्वच्छ तुड़ाई व भंडारण" },
        desc: {
          en: "Pick only mature, dry bolls in morning. Avoid trash and plastic fibers to get grade-A mandi price.",
          te: "ఎండిన పత్తిని ఉదయం పూట తీయండి. ఆకులు, చెత్త లేకుండా నిల్వ చేసి గ్రేడ్-A ధర పొందండి.",
          hi: "पूरी तरह खिले गूलर की सुबह तुड़ाई करें। कचरे से मुक्त रखकर मंडी में उत्तम भाव पाएं।"
        }
      }
    ],
    smallTools: [
      {
        id: "st1",
        name: { en: "Knapsack Manual Sprayer 16L", te: "నాప్‌సాక్ స్ప్రేయర్ 16L", hi: "नैपसैक स्प्रेयर 16L" },
        price: 1200, rentPrice: "₹150/day", icon: Wrench,
        desc: { en: "Uniform foliar spray for cotton foliage.", te: "పత్తి ఆకులపై సమానంగా పిచికారీ చేయడానికి.", hi: "कपास की पत्तियों पर दवा छिड़काव हेतु।" }
      },
      {
        id: "st2",
        name: { en: "Cotton Picking Apron & Bag", te: "పత్తి తీత సంచి & ఏప్రాన్", hi: "कपास तुड़ाई एप्रन व बैग" },
        price: 450, rentPrice: "₹50/day", icon: Package,
        desc: { en: "Ergonomic bag for fast, clean boll harvesting.", te: "వేగంగా, పరిశుభ్రంగా పత్తిని సేకరించే సంచి.", hi: "तेज और साफ कपास चुनने के लिए।" }
      }
    ]
  },

  chilli: {
    key: "chilli",
    emoji: "🌶️",
    name: { en: "Chilli (Mirchi)", te: "మిర్చి (Chilli)", hi: "मिर्च (Chilli)" },
    season: { en: "Kharif & Rabi", te: "ఖరీఫ్ & రబీ", hi: "खरीफ व रबी" },
    duration: { en: "150 - 180 days", te: "150 - 180 రోజులు", hi: "150 - 180 दिन" },
    idealSoil: { en: "Well-drained Black loam & Red sandy loam", te: "నీరు నిలవని నల్లరేగడి & ఎర్ర గరప నేలలు", hi: "अच्छी जल निकासी वाली दोमट व लाल मिट्टी" },
    waterNeed: { en: "Moderate (600 - 800 mm, Drip best)", te: "మధ్యస్థం (డ్రిప్ ఇరిగేషన్ ఉత్తమం)", hi: "मध्यम (ड्रिप सिंचाई सर्वोत्तम)" },
    currentStage: { en: "Flowering & Early Fruit Set", te: "పూత & పిందె దశ", hi: "फूल व फल लगने की अवस्था" },
    healthStatus: { en: "Good Canopy & Active Flowering", te: "ఆరోగ్యకరమైన కొమ్మలు & సమృద్ధిగా పూత", hi: "स्वस्थ छत्र व भरपूर फूल" },
    nextFertilizer: {
      en: "Foliar 19:19:19 (5g/L) + Micronutrient mix in 3 days",
      te: "19:19:19 నీటిలో కరిగే ఎరువు (5గ్రా/లీ) + సూక్ష్మపోషకాలు - 3 రోజుల్లో",
      hi: "19:19:19 घुलनशील खाद (5g/L) + सूक्ष्म पोषक तत्व - 3 दिनों में"
    },
    pestAlert: {
      en: "Chilli Thrips & Black Thrips Alert - Spray Spinetoram or Fipronil in rotation.",
      te: "నల్ల తామర పురుగు (బ్లాక్ త్రిప్స్) హెచ్చరిక - స్పైనిటోరామ్ లేదా ఫిప్రోనిల్ మార్చి పిచికారీ చేయండి.",
      hi: "काले थ्रिप्स की चेतावनी - स्पिनेटोरम या फिप्रोनिल का बारी-बारी से छिड़काव करें।"
    },
    yieldEstimate: { en: "25 - 35 Quintals / Acre (Dry)", te: "25 - 35 క్వింటాళ్ళు / ఎకరం (ఎండు మిర్చి)", hi: "25 - 35 क्विंटल / एकड़ (सूखी मिर्च)" },
    marketRate: "₹18,200 / Q",
    recommendedSchemes: ["sc1", "sc2", "sc4", "sc5"],
    growthChartData: [
      { stage: { en: "Nursery", te: "నర్సరీ", hi: "नर्सरी" }, timeline: "Day 1-30", Nitrogen: 25, Phosphorus: 50, Potassium: 25, Water: 40 },
      { stage: { en: "Vegetative", te: "శాకీయ దశ", hi: "वानस्पतिक" }, timeline: "Day 31-60", Nitrogen: 70, Phosphorus: 60, Potassium: 50, Water: 60 },
      { stage: { en: "Flowering", te: "పూత దశ", hi: "फूल आना" }, timeline: "Day 61-90", Nitrogen: 85, Phosphorus: 80, Potassium: 85, Water: 80 },
      { stage: { en: "Fruiting", te: "కాయ దశ", hi: "फल बनना" }, timeline: "Day 91-140", Nitrogen: 60, Phosphorus: 70, Potassium: 95, Water: 75 },
      { stage: { en: "Picking", te: "కోత", hi: "तुड़ाई" }, timeline: "Day 141+", Nitrogen: 30, Phosphorus: 40, Potassium: 50, Water: 40 }
    ],
    stages: [
      {
        step: { en: "1. Raised Bed Transplanting", te: "1. ఎత్తైన మడులపై నాట్లు", hi: "1. उठी हुई क्यारियों पर रोपाई" },
        desc: {
          en: "Transplant 35-day healthy seedlings on silver-black mulching sheet at 60x45 cm spacing.",
          te: "35 రోజుల నారును సిల్వర్ మల్చింగ్ షీట్‌పై 60x45 సెం.మీ దూరంలో నాటండి.",
          hi: "35 दिन के स्वस्थ पौधों को मल्चिंग शीट पर 60x45 सेमी पर रोपें।"
        }
      },
      {
        step: { en: "2. Thrips & Mites Defense", te: "2. తామర పురుగులు & నల్లి నివారణ", hi: "2. थ्रिप्स व माइट्स रोकथाम" },
        desc: {
          en: "Install blue & yellow sticky traps (20 each/acre). Spray neem oil weekly.",
          te: "ఎకరానికి 20 నీలం మరియు పసుపు జిగురు అట్టలు ఏర్పాటు చేయండి. వేప నూనె వారానికోసారి కొట్టండి.",
          hi: "प्रति एकड़ 20 नीले व पीले चिपचिपे कार्ड लगाएं। नीम तेल नियमित डालें।"
        }
      },
      {
        step: { en: "3. Fruit Picking & Sun Drying", te: "3. కాయల కోత & ఆరబెట్టడం", hi: "3. फल तुड़ाई एवं धूप में सुखाना" },
        desc: {
          en: "Pick deep red mature pods. Dry uniformly on clean tarpaulins to avoid aflatoxin.",
          te: "బాగా పండిన ఎర్రటి కాయలను కోసి శుభ్రమైన టార్పాలిన్లపై సమానంగా ఆరబెట్టండి.",
          hi: "पूरी लाल मिर्च तोड़ें और तिरपाल पर सुखाकर गुणवत्ता बनाए रखें।"
        }
      }
    ],
    smallTools: [
      {
        id: "st-ch1",
        name: { en: "Battery Power Sprayer 20L", te: "బ్యాటరీ స్ప్రేయర్ 20L", hi: "बैटरी स्प्रेयर 20L" },
        price: 2400, rentPrice: "₹200/day", icon: Wrench,
        desc: { en: "High pressure fine mist spray for thrips control.", te: "తామర పురుగుల నివారణకు మిస్ట్ స్ప్రేయర్.", hi: "थ्रिप्स नियंत्रण के लिए उच्च दबाव स्प्रेयर।" }
      },
      {
        id: "st-ch2",
        name: { en: "Agricultural Drying Tarpaulin (24x18 ft)", te: "పంట ఆరబెట్టే టార్పాలిన్", hi: "कृषि तिरपाल (सुखाने हेतु)" },
        price: 1850, rentPrice: "₹80/day", icon: Package,
        desc: { en: "Clean sun drying for red chillies.", te: "మిర్చిని శుభ్రంగా ఎండబెట్టడానికి.", hi: "मिर्च सुखाने के लिए मजबूत तिरपाल।" }
      }
    ]
  },

  paddy: {
    key: "paddy",
    emoji: "🌾",
    name: { en: "Paddy / Rice (Vari)", te: "వరి (Paddy / Rice)", hi: "धान / चावल (Paddy)" },
    season: { en: "Kharif & Rabi", te: "ఖరీఫ్ & రబీ", hi: "खरीफ व रबी" },
    duration: { en: "120 - 145 days", te: "120 - 145 రోజులు", hi: "120 - 145 दिन" },
    idealSoil: { en: "Heavy Clay & Clay Loam soils", te: "బంకమట్టి & నీరు నిలిచే ఒండ్రు నేలలు", hi: "भारी चिकनी व मटियार दोमट मिट्टी" },
    waterNeed: { en: "High (1000 - 1200 mm)", te: "ఎక్కువ (1000 - 1200 మి.మీ)", hi: "अधिक (1000 - 1200 मिमी)" },
    currentStage: { en: "Active Tillering Stage", te: "పిలకలు పెట్టే దశ", hi: "कल्ले फूटने की अवस्था" },
    healthStatus: { en: "Lush Green & Dense Tillering", te: "పచ్చగా & సమృద్ధిగా పిలకలతో ఉంది", hi: "हरा-भरा एवं भरपूर कल्ले" },
    nextFertilizer: {
      en: "Urea 30kg + Zinc Sulphate 5kg/acre in 3 days (Tillering dose)",
      te: "యూరియా 30కిలోలు + జింక్ సల్ఫేట్ 5కిలోలు/ఎకరం - 3 రోజుల్లో (పిలకల మోతాదు)",
      hi: "यूरिया 30 किग्रा + जिंक सल्फेट 5 किग्रा/एकड़ - 3 दिनों में (कल्ले वृद्धि)"
    },
    pestAlert: {
      en: "Yellow Stem Borer & Leaf Folder vigilance - Spray Chlorantraniliprole if dead hearts appear.",
      te: "కాండం తొలిచే పురుగు & ఆకుచుట్టు పురుగు హెచ్చరిక - మొవ్వు ఎండితే క్లోరాంట్రానిలిప్రోల్ వాడండి.",
      hi: "तना छेदक व पत्ती लपेटक चेतावनी - लक्षण दिखने पर अनुशंसित दवा का प्रयोग करें।"
    },
    yieldEstimate: { en: "26 - 32 Quintals / Acre", te: "26 - 32 క్వింటాళ్ళు / ఎకరం", hi: "26 - 32 क्विंटल / एकड़" },
    marketRate: "₹2,380 / Q",
    recommendedSchemes: ["sc1", "sc2", "sc4", "sc5"],
    growthChartData: [
      { stage: { en: "Nursery", te: "నర్సరీ", hi: "नर्सरी" }, timeline: "Day 1-25", Nitrogen: 30, Phosphorus: 50, Potassium: 30, Water: 90 },
      { stage: { en: "Tillering", te: "పిలకల దశ", hi: "कल्ले" }, timeline: "Day 26-55", Nitrogen: 80, Phosphorus: 60, Potassium: 50, Water: 100 },
      { stage: { en: "Panicle", te: "చిరుపొట్ట", hi: "बाली निकलना" }, timeline: "Day 56-85", Nitrogen: 100, Phosphorus: 80, Potassium: 90, Water: 100 },
      { stage: { en: "Flowering", te: "పూత దశ", hi: "फूल आना" }, timeline: "Day 86-110", Nitrogen: 80, Phosphorus: 85, Potassium: 80, Water: 90 },
      { stage: { en: "Ripening", te: "గింజ పక్వత", hi: "पकना" }, timeline: "Day 111+", Nitrogen: 20, Phosphorus: 30, Potassium: 30, Water: 30 }
    ],
    stages: [
      {
        step: { en: "1. Puddling & Transplanting", te: "1. దమ్ము చేయడం & నాట్లు", hi: "1. लेव लगाना एवं रोपाई" },
        desc: {
          en: "Puddle soil thoroughly. Transplant 22-25 day seedlings at 2-3 seedlings/hill with 20x15 cm spacing.",
          te: "మంచిగా దమ్ము చేసి, 22-25 రోజుల నారును కుదురుకు 2-3 చొప్పున 20x15 సెం.మీ దూరంలో నాటండి.",
          hi: "अच्छी तरह लेव लगाकर 22-25 दिन के पौधे 20x15 सेमी पर रोपें।"
        }
      },
      {
        step: { en: "2. Alternate Wetting & Drying", te: "2. ఆరుతడుల విధానం (AWD)", hi: "2. आल्टरनेट वेटिंग एंड ड्राइंग" },
        desc: {
          en: "Save 30% water using AWD pipe monitoring. Maintain 2-5cm water during flowering.",
          te: "AWD విధానంతో 30% నీటిని ఆదా చేయండి. పూత దశలో 2-5 సెం.మీ నీరు ఉంచండి.",
          hi: "पानी की 30% बचत हेतु AWD अपनाएं। फूल आने पर 2-5 सेमी पानी रखें।"
        }
      },
      {
        step: { en: "3. Harvesting & Mandi Sale", te: "3. కోత & విక్రయం", hi: "3. कटाई एवं विपणन" },
        desc: {
          en: "Harvest when 85% grains turn golden straw color. Maintain grain moisture under 14% for MSP sale.",
          te: "85% గింజలు బంగారు రంగుకు వచ్చాక కోయండి. తేమ 14% లోపు ఉంచి మద్దతు ధరకు అమ్మండి.",
          hi: "85% दाने सुनहरे होने पर कटाई करें। नमी 14% से कम रखकर एमएसपी पर बेचें।"
        }
      }
    ],
    smallTools: [
      {
        id: "st-pd1",
        name: { en: "Paddy Digital Moisture Meter", te: "వరి తేమ కొలిచే మీటర్", hi: "धान नमी मापक यंत्र" },
        price: 1950, rentPrice: "₹100/day", icon: FlaskConical,
        desc: { en: "Accurate grain moisture test before mandi sale.", te: "మార్కెట్ యార్డులో అమ్మేముందు తేమ శాతం తెలుసుకోవడానికి.", hi: "मंडी में बेचने से पहले नमी जांच हेतु।" }
      },
      {
        id: "st-pd2",
        name: { en: "Cono Weeder for Paddy", te: "కోనో వీడర్ (వరి కలుపు యంత్రం)", hi: "कोनो वीडर (धान खरपतवार)" },
        price: 1400, rentPrice: "₹90/day", icon: Wrench,
        desc: { en: "Incorporate weeds into soil and aerate roots.", te: "వరిలో కలుపు తీస్తూ వేర్లకు గాలి ఆడేలా చేస్తుంది.", hi: "खरपतवार हटाकर जड़ों में वायु संचार बढ़ाता है।" }
      }
    ]
  },

  chickpea: {
    key: "chickpea",
    emoji: "🧆",
    name: { en: "Chickpea / Bengal Gram (Senagalu)", te: "శనగలు (Chickpea)", hi: "चना / बंगाल ग्राम (Chickpea)" },
    season: { en: "Rabi (Winter)", te: "రబీ (శీతాకాలం)", hi: "रबी (सर्दियों की फसल)" },
    duration: { en: "95 - 110 days", te: "95 - 110 రోజులు", hi: "95 - 110 दिन" },
    idealSoil: { en: "Well-drained Black & Sandy Loam", te: "మంచి మురుగునీటి వసతి గల నల్లరేగడి నేలలు", hi: "जल निकास वाली काली व दोमट मिट्टी" },
    waterNeed: { en: "Low (250 - 350 mm)", te: "తక్కువ (2-3 తడులు సరిపోతాయి)", hi: "कम (2-3 सिंचाइयां पर्याप्त)" },
    currentStage: { en: "Branching & Pod Formation", te: "కొమ్మలు & కాయల దశ", hi: "शाखाएं व फली बनने की अवस्था" },
    healthStatus: { en: "Optimal Canopy & Nodulation", te: "ఆరోగ్యకరమైన వేరుబుడిపెలు & కొమ్మలు", hi: "उत्तम जड़ ग्रंथियां व शाखाएं" },
    nextFertilizer: {
      en: "Foliar 00:52:34 (10g/L) + Boron (1g/L) in 4 days (Pod fill stage)",
      te: "00:52:34 స్ప్రే (10గ్రా/లీ) + బోరాన్ (1గ్రా/లీ) - 4 రోజుల్లో (కాయ ఊరే దశ)",
      hi: "00:52:34 स्प्रे (10g/L) + बोरॉन (1g/L) - 4 दिनों में (फली भराव)"
    },
    pestAlert: {
      en: "Helicoverpa Pod Borer surveillance alert - Install bird perches (20/acre) & pheromone traps.",
      te: "శనగ పచ్చ పురుగు (హెలికోవెర్ప) హెచ్చరిక - ఎకరానికి 20 పక్షి స్థావరాలు ఏర్పాటు చేయండి.",
      hi: "चना फली छेदक चेतावनी - पक्षी बैठने हेतु 20 खूंटे लगाएं व फेरोमोन ट्रैप लगाएं।"
    },
    yieldEstimate: { en: "7 - 10 Quintals / Acre", te: "7 - 10 క్వింటాళ్ళు / ఎకరం", hi: "7 - 10 क्विंटल / एकड़" },
    marketRate: "₹6,150 / Q",
    recommendedSchemes: ["sc1", "sc2", "sc4"],
    growthChartData: [
      { stage: { en: "Sowing", te: "విత్తనం", hi: "बुवाई" }, timeline: "Day 1-15", Nitrogen: 20, Phosphorus: 60, Potassium: 30, Water: 40 },
      { stage: { en: "Branching", te: "కొమ్మల దశ", hi: "शाखाएं" }, timeline: "Day 16-45", Nitrogen: 60, Phosphorus: 75, Potassium: 50, Water: 50 },
      { stage: { en: "Flowering", te: "పూత దశ", hi: "फूल" }, timeline: "Day 46-70", Nitrogen: 70, Phosphorus: 90, Potassium: 80, Water: 65 },
      { stage: { en: "Pod Fill", te: "కాయ దశ", hi: "फली" }, timeline: "Day 71-95", Nitrogen: 40, Phosphorus: 60, Potassium: 60, Water: 40 },
      { stage: { en: "Mature", te: "పక్వత", hi: "परिपक्व" }, timeline: "Day 96+", Nitrogen: 10, Phosphorus: 20, Potassium: 20, Water: 15 }
    ],
    stages: [
      {
        step: { en: "1. Seed Inoculation & Sowing", te: "1. విత్తన శుద్ధి & నాటు", hi: "1. राइजोबियम उपचार व बुवाई" },
        desc: {
          en: "Treat seeds with Rhizobium & Trichoderma culture. Sow behind plough at 30x10 cm spacing.",
          te: "రైజోబియం మరియు ట్రైకోడెర్మాలతో విత్తన శుద్ధి చేయండి. 30x10 సెం.మీ దూరంలో విత్తండి.",
          hi: "राइजोबियम व ट्राइकोडर्मा से उपचार करें। 30x10 सेमी दूरी पर बोएं।"
        }
      },
      {
        step: { en: "2. Moisture Conservation", te: "2. తేమ సంరక్షణ", hi: "2. नमी संरक्षण" },
        desc: {
          en: "Do not over-irrigate. Provide single light irrigation at branching and second at pod formation.",
          te: "ఎక్కువ నీరు పెట్టవద్దు. కొమ్మల దశలో మరియు కాయ కట్టే దశలో తేలికపాటి తడి ఇవ్వండి.",
          hi: "अत्यधिक सिंचाई न करें। शाखाएं निकलते समय व फली बनते समय हल्की सिंचाई दें।"
        }
      }
    ],
    smallTools: [
      {
        id: "st-chp1",
        name: { en: "Hand Seed Dibbler / Planter", te: "హ్యాండ్ సీడ్ డిబ్లర్", hi: "हस्त बीज डिबलर" },
        price: 850, rentPrice: "₹70/day", icon: Sprout,
        desc: { en: "Uniform seed depth without bending.", te: "సమాన లోతులో సులభంగా విత్తనాలు నాటడానికి.", hi: "समान गहराई पर झुककर काम किए बिना बुवाई।" }
      }
    ]
  },

  maize: {
    key: "maize",
    emoji: "🌽",
    name: { en: "Maize / Corn (Makkajonna)", te: "మొక్కజొన్న (Maize / Corn)", hi: "मक्का (Maize)" },
    season: { en: "Kharif, Rabi & Spring", te: "ఖరీఫ్, రబీ & వేసవి", hi: "खरीफ, रबी व जायद" },
    duration: { en: "100 - 120 days", te: "100 - 120 రోజులు", hi: "100 - 120 दिन" },
    idealSoil: { en: "Deep fertile Red Loam & Alluvial soils", te: "సారవంతమైన ఎర్ర నేలలు & ఒండ్రు నేలలు", hi: "उपजाऊ बलुई दोमट व जलोढ़ मिट्टी" },
    waterNeed: { en: "Moderate (500 - 700 mm)", te: "మధ్యస్థం (500 - 700 మి.మీ)", hi: "मध्यम (500 - 700 मिमी)" },
    currentStage: { en: "Knee-High to Tasseling Stage", te: "మోకాలి ఎత్తు నుండి పూత దశ", hi: "घुटने की ऊंचाई से मंजर अवस्था" },
    healthStatus: { en: "Strong Stalks & Dark Green Leaves", te: "ధృడమైన కాండం & ముదురు ఆకుపచ్చ ఆకులు", hi: "मजबूत तना व गहरे हरे पत्ते" },
    nextFertilizer: {
      en: "Urea 35kg/acre top dressing in 3 days (Knee-high vegetative boost)",
      te: "యూరియా 35కిలోలు/ఎకరం టాప్ డ్రెస్సింగ్ - 3 రోజుల్లో (మోకాలి ఎత్తు దశ)",
      hi: "यूरिया 35 किग्रा/एकड़ टॉप ड्रेसिंग - 3 दिनों में (घुटने की ऊंचाई पर)"
    },
    pestAlert: {
      en: "Fall Armyworm (FAW) whorl monitoring alert - Apply Emamectin benzoate into central whorls.",
      te: "కత్తెర పురుగు (ఫాల్ ఆర్మీవార్మ్) హెచ్చరిక - సుడులలో ఎమామెక్టిన్ బెంజోయేట్ వేయండి.",
      hi: "फॉल आर्मीवॉर्म चेतावनी - पोंगे में इमामेक्टिन बेंजोएट का प्रयोग करें।"
    },
    yieldEstimate: { en: "28 - 36 Quintals / Acre", te: "28 - 36 క్వింటాళ్ళు / ఎకరం", hi: "28 - 36 क्विंटल / एकड़" },
    marketRate: "₹2,250 / Q",
    recommendedSchemes: ["sc1", "sc2", "sc3"],
    growthChartData: [
      { stage: { en: "Sowing", te: "విత్తనం", hi: "बुवाई" }, timeline: "Day 1-15", Nitrogen: 30, Phosphorus: 50, Potassium: 30, Water: 40 },
      { stage: { en: "Knee-High", te: "మోకాలి ఎత్తు", hi: "घुटने तक" }, timeline: "Day 16-40", Nitrogen: 85, Phosphorus: 70, Potassium: 60, Water: 70 },
      { stage: { en: "Tasseling", te: "పూత దశ", hi: "मंजर" }, timeline: "Day 41-75", Nitrogen: 100, Phosphorus: 90, Potassium: 95, Water: 95 },
      { stage: { en: "Grain Fill", te: "గింజ పక్వత", hi: "दाना भराव" }, timeline: "Day 76-105", Nitrogen: 60, Phosphorus: 70, Potassium: 80, Water: 60 }
    ],
    stages: [
      {
        step: { en: "1. Spacing & Basal Dose", te: "1. విత్తనం & ప్రాథమిక ఎరువులు", hi: "1. दूरी व आधार खाद" },
        desc: {
          en: "Sow at 60x20 cm spacing. Apply full phosphorus, potassium and 1/3rd nitrogen as basal.",
          te: "60x20 సెం.మీ దూరంలో విత్తండి. పూర్తి భాస్వరం, పొటాష్ మరియు 1/3 వంతు నత్రజని ఆఖరి దుక్కిలో వేయండి.",
          hi: "60x20 सेमी दूरी पर बोएं। पूरा फास्फोरस, पोटाश व 1/3 नाइट्रोजन बुवाई पर दें।"
        }
      },
      {
        step: { en: "2. Critical Irrigations", te: "2. కీలక నీటి తడులు", hi: "2. महत्वपूर्ण सिंचाई" },
        desc: {
          en: "Do not allow water stress during tasseling and silking stages.",
          te: "పూత మరియు కంకి గింజ పోసుకునే దశల్లో నీటి ఎద్దడి రాకుండా చూడండి.",
          hi: "मंजर निकलते समय व दाना भरते समय पानी की कमी न होने दें।"
        }
      }
    ],
    smallTools: [
      {
        id: "st-mz1",
        name: { en: "Manual Hand Maize Sheller", te: "మొక్కజొన్న గింజలు వొలిచే యంత్రం", hi: "हस्त मक्का थ्रेशर" },
        price: 950, rentPrice: "₹80/day", icon: Package,
        desc: { en: "Fast separation of corn kernels from cob.", te: "కంకుల నుండి గింజలను వేగంగా వేరు చేస్తుంది.", hi: "भुट्टे से दाने अलग करने का हस्त उपकरण।" }
      }
    ]
  },

  wheat: {
    key: "wheat",
    emoji: "🌾",
    name: { en: "Wheat (Godhumalu)", te: "గోధుమ (Wheat)", hi: "गेहूं (Wheat)" },
    season: { en: "Rabi (Winter)", te: "రబీ (శీతాకాలం)", hi: "रबी (सर्दियों की फसल)" },
    duration: { en: "115 - 130 days", te: "115 - 130 రోజులు", hi: "115 - 130 दिन" },
    idealSoil: { en: "Well-drained Loam & Clay Loam", te: "సారవంతమైన గరప & ఒండ్రు నేలలు", hi: "उपजाऊ दोमट व मटियार दोमट" },
    waterNeed: { en: "Moderate (400 - 500 mm)", te: "మధ్యస్థం (4-5 తడులు)", hi: "मध्यम (4-5 सिंचाइयां)" },
    currentStage: { en: "Tillering to Jointing Stage", te: "పిలకల దశ & గణుపుల పెరుగుదల", hi: "कल्ले फूटने से गांठ बनने की अवस्था" },
    healthStatus: { en: "Healthy Crop Stand & Dense Tillers", te: "పుష్టిగా & ఎక్కువ పిలకలతో ఉంది", hi: "स्वस्थ फसल व घने कल्ले" },
    nextFertilizer: {
      en: "Urea 30kg/acre top dress following first irrigation (CRI stage)",
      te: "మొదటి తడి తర్వాత యూరియా 30కిలోలు/ఎకరం - 3 రోజుల్లో (CRI దశ)",
      hi: "पहली सिंचाई के बाद यूरिया 30 किग्रा/एकड़ - 3 दिनों में (CRI चरण)"
    },
    pestAlert: {
      en: "Yellow Rust & Aphid vigilance alert - Spray Propiconazole if yellow stripes appear on leaves.",
      te: "పసుపు తుప్పు తెగులు & పేనుబంక హెచ్చరిక - ఆకులపై పసుపు చారలు కనిపిస్తే ప్రొపికొనాజోల్ వాడండి.",
      hi: "पीला रतुआ व माहू चेतावनी - पत्तियों पर पीली धारियां दिखने पर प्रोपिकोनाजोल डालें।"
    },
    yieldEstimate: { en: "18 - 24 Quintals / Acre", te: "18 - 24 క్వింటాళ్ళు / ఎకరం", hi: "18 - 24 क्विंटल / एकड़" },
    marketRate: "₹2,425 / Q",
    recommendedSchemes: ["sc1", "sc2", "sc5"],
    growthChartData: [
      { stage: { en: "Sowing", te: "విత్తనం", hi: "बुवाई" }, timeline: "Day 1-20", Nitrogen: 30, Phosphorus: 50, Potassium: 30, Water: 40 },
      { stage: { en: "Tillering", te: "పిలకలు", hi: "कल्ले" }, timeline: "Day 21-45", Nitrogen: 75, Phosphorus: 60, Potassium: 50, Water: 70 },
      { stage: { en: "Heading", te: "వెన్ను దశ", hi: "बाली निकलना" }, timeline: "Day 46-75", Nitrogen: 90, Phosphorus: 80, Potassium: 85, Water: 85 },
      { stage: { en: "Grain Fill", te: "గింజ పక్వత", hi: "दाना भराव" }, timeline: "Day 76-110", Nitrogen: 50, Phosphorus: 60, Potassium: 60, Water: 50 }
    ],
    stages: [
      {
        step: { en: "1. Sowing Window", te: "1. విత్తే సమయం", hi: "1. बुवाई समय" },
        desc: {
          en: "Sow in first fortnight of November using seed-drill for optimum yield and uniform germination.",
          te: "నవంబర్ మొదటి పక్షంలో సీడ్-డ్రిల్‌తో విత్తితే మంచి దిగుబడి వస్తుంది.",
          hi: "नवंबर के प्रथम पखवाड़े में सीड ड्रिल से बुवाई करें।"
        }
      }
    ],
    smallTools: [
      {
        id: "st-wh1",
        name: { en: "Wheat Serrated Sickle", te: "గోధుమ కొడవలి", hi: "दांतेदार गेहूं दरांती" },
        price: 280, rentPrice: "₹30/day", icon: Wrench,
        desc: { en: "Sharp harvesting tool for wheat stalks.", te: "గోధుమ కోతకు అనువైన కొడవలి.", hi: "गेहूं की कटाई के लिए उत्तम दरांती।" }
      }
    ]
  },

  groundnut: {
    key: "groundnut",
    emoji: "🥜",
    name: { en: "Groundnut / Peanut (Verusenaga)", te: "వేరుశనగ (Groundnut)", hi: "मूंगफली (Groundnut)" },
    season: { en: "Kharif & Rabi", te: "ఖరీఫ్ & రబీ", hi: "खरीफ व रबी" },
    duration: { en: "105 - 120 days", te: "105 - 120 రోజులు", hi: "105 - 120 दिन" },
    idealSoil: { en: "Loose Sandy Loam & Red sandy soils", te: "వదులుగా ఉండే ఎర్ర ఇసుక గరప నేలలు", hi: "हल्की बलुई दोमट व लाल मिट्टी" },
    waterNeed: { en: "Moderate (450 - 550 mm)", te: "మధ్యస్థం (450 - 550 మి.మీ)", hi: "मध्यम (450 - 550 मिमी)" },
    currentStage: { en: "Flowering & Peg Penetration Stage", te: "పూత & ఊడలు దిగే దశ", hi: "फूल व सूइयां (पेग) बनने की अवस्था" },
    healthStatus: { en: "Excellent Canopy & Root Nodules", te: "మంచి కొమ్మలు & వేరు బుడిపెల పెరుగుదల", hi: "उत्कृष्ट छत्र व जड़ ग्रंथियां" },
    nextFertilizer: {
      en: "Gypsum 200kg/acre broadcast in 4 days (Critical for pod shell hardening & oil content)",
      te: "జిప్సం 200కిలోలు/ఎకరం - 4 రోజుల్లో (ఊడలు దిగే దశలో కాయ గట్టిపడటానికి ముఖ్యం)",
      hi: "जिप्सम 200 किग्रा/एकड़ - 4 दिनों में (फली कठोरता व तेल वृद्धि हेतु)"
    },
    pestAlert: {
      en: "Tikka Leaf Spot & Spodoptera vigilance - Spray Mancozeb (2.5g/L) on leaf spots.",
      te: "టిక్కా ఆకుమచ్చ తెగులు హెచ్చరిక - ఆకులపై మచ్చలు కనిపిస్తే మాంకోజెబ్ (2.5గ్రా/లీ) కొట్టండి.",
      hi: "टिक्का पत्ती धब्बा रोग चेतावनी - मैंकोजेब (2.5g/L) का छिड़काव करें।"
    },
    yieldEstimate: { en: "12 - 16 Quintals / Acre", te: "12 - 16 క్వింటాళ్ళు / ఎకరం", hi: "12 - 16 क्विंटल / एकड़" },
    marketRate: "₹6,850 / Q",
    recommendedSchemes: ["sc1", "sc2", "sc4"],
    growthChartData: [
      { stage: { en: "Sowing", te: "విత్తనం", hi: "बुवाई" }, timeline: "Day 1-15", Nitrogen: 20, Phosphorus: 50, Potassium: 30, Water: 40 },
      { stage: { en: "Vegetative", te: "శాకీయ", hi: "वानस्पतिक" }, timeline: "Day 16-35", Nitrogen: 60, Phosphorus: 60, Potassium: 50, Water: 55 },
      { stage: { en: "Pegging", te: "ఊడలు", hi: "पेगिंग" }, timeline: "Day 36-65", Nitrogen: 80, Phosphorus: 80, Potassium: 85, Water: 80 },
      { stage: { en: "Pod Dev", te: "కాయ దశ", hi: "फली विकास" }, timeline: "Day 66-95", Nitrogen: 50, Phosphorus: 60, Potassium: 70, Water: 60 }
    ],
    stages: [
      {
        step: { en: "1. Gypsum Application", te: "1. జిప్సం వేయుట", hi: "1. जिप्सम डालना" },
        desc: {
          en: "Apply 200 kg gypsum per acre at 40-45 DAS around base of plants and hoe lightly.",
          te: "నాటిన 40-45 రోజులకు ఎకరానికి 200 కిలోల జిప్సం వేసి తేలికగా మట్టిని కదపండి.",
          hi: "40-45 दिन बाद प्रति एकड़ 200 किग्रा जिप्सम पौधों की जड़ों के पास डालें।"
        }
      }
    ],
    smallTools: [
      {
        id: "st-gn1",
        name: { en: "Manual Groundnut Pod Stripper", te: "వేరుశనగ కాయలు తుంచే యంత్రం", hi: "मूंगफली फली अलग करने वाला फ्रेम" },
        price: 1100, rentPrice: "₹80/day", icon: Package,
        desc: { en: "Quickly strip groundnut pods without hand blisters.", te: "చేతులు నొప్పెట్టకుండా కాయలను సులభంగా వేరు చేయడానికి.", hi: "बिना हाथ छाले पड़े तेजी से फली तोड़ने हेतु।" }
      }
    ]
  },

  soybean: {
    key: "soybean",
    emoji: "🫘",
    name: { en: "Soybean (Soyabean)", te: "సోయాబీన్ (Soybean)", hi: "सोयाबीन (Soyabean)" },
    season: { en: "Kharif", te: "ఖరీఫ్ (వర్షాకాలం)", hi: "खरीफ (मानसून)" },
    duration: { en: "90 - 105 days", te: "90 - 105 రోజులు", hi: "90 - 105 दिन" },
    idealSoil: { en: "Well-drained Fertile Black & Clay Loams", te: "సారవంతమైన నల్లరేగడి నేలలు", hi: "उत्तम जल निकासी वाली काली मिट्टी" },
    waterNeed: { en: "Moderate (450 - 600 mm)", te: "మధ్యస్థం (450 - 600 మి.మీ)", hi: "मध्यम (450 - 600 मिमी)" },
    currentStage: { en: "Pod Initiation & Filling Stage", te: "కాయలు ఏర్పడే దశ", hi: "फली बनने व भराव की अवस्था" },
    healthStatus: { en: "Uniform Canopy & High Pod Count", te: "దట్టమైన ఆకులు & సమృద్ధిగా కాయలు", hi: "घनी पत्तियां व भरपूर फलियां" },
    nextFertilizer: {
      en: "Foliar 00:52:34 (15g/L) + Boron (1g/L) in 3 days (Pod fill boost)",
      te: "00:52:34 స్ప్రే (15గ్రా/లీ) + బోరాన్ (1గ్రా/లీ) - 3 రోజుల్లో (కాయ పుష్టి కోసం)",
      hi: "00:52:34 स्प्रे (15g/L) + बोरॉन (1g/L) - 3 दिनों में (फली भराव)"
    },
    pestAlert: {
      en: "Girdle Beetle & Semilooper surveillance - Spray Chlorantraniliprole on damaged stems.",
      te: "కాండం తొలిచే గిర్డిల్ బీటిల్ హెచ్చరిక - ఆకులు ఎండితే తగిన మందు పిచికారీ చేయండి.",
      hi: "गर्डल बीटल व सेमीलूपर सुंडी निगरानी - अनुशंसित कीटनाशक का छिड़काव करें।"
    },
    yieldEstimate: { en: "10 - 14 Quintals / Acre", te: "10 - 14 క్వింటాళ్ళు / ఎకరం", hi: "10 - 14 क्विंटल / एकड़" },
    marketRate: "₹4,890 / Q",
    recommendedSchemes: ["sc1", "sc2", "sc3"],
    growthChartData: [
      { stage: { en: "Sowing", te: "విత్తనం", hi: "बुवाई" }, timeline: "Day 1-15", Nitrogen: 25, Phosphorus: 55, Potassium: 25, Water: 40 },
      { stage: { en: "Vegetative", te: "శాకీయ", hi: "वानस्पतिक" }, timeline: "Day 16-35", Nitrogen: 65, Phosphorus: 60, Potassium: 50, Water: 50 },
      { stage: { en: "Flowering", te: "పూత", hi: "फूल" }, timeline: "Day 36-60", Nitrogen: 85, Phosphorus: 80, Potassium: 80, Water: 80 },
      { stage: { en: "Pod Fill", te: "కాయ దశ", hi: "फली" }, timeline: "Day 61-85", Nitrogen: 50, Phosphorus: 60, Potassium: 70, Water: 60 }
    ],
    stages: [
      {
        step: { en: "1. Seed Treatment", te: "1. విత్తన శుద్ధి", hi: "1. बीज उपचार" },
        desc: {
          en: "Inoculate with Bradyrhizobium culture & Fungicide before sowing.",
          te: "బ్రాడీరైజోబియం మరియు శిలీంద్రనాశినితో విత్తన శుద్ధి చేయండి.",
          hi: "राइजोबियम व फफूंदनाशक से बीज उपचार अवश्य करें।"
        }
      }
    ],
    smallTools: [
      {
        id: "st-sb1",
        name: { en: "Push Type Wheel Hoe", te: "వీల్ హో కలుపు యంత్రం", hi: "व्हील हो (पहिया कुदाल)" },
        price: 1300, rentPrice: "₹70/day", icon: Wrench,
        desc: { en: "Easy inter-row weeding in soybean.", te: "వరుసల మధ్య కలుపు తీయడానికి సులువైన యంత్రం.", hi: "पंक्तियों के बीच आसानी से निराई हेतु।" }
      }
    ]
  },

  turmeric: {
    key: "turmeric",
    emoji: "🫚",
    name: { en: "Turmeric (Pasupu)", te: "పసుపు (Turmeric)", hi: "हल्दी (Turmeric)" },
    season: { en: "Kharif to Late Rabi", te: "ఖరీఫ్ నుండి రబీ చివరి వరకు", hi: "खरीफ से रबी तक" },
    duration: { en: "240 - 270 days", te: "240 - 270 రోజులు", hi: "240 - 270 दिन" },
    idealSoil: { en: "Well-drained Rich Sandy Clay Loam & Red soil", te: "నీరు నిలవని సారవంతమైన ఎర్ర నేలలు & ఒండ్రు నేలలు", hi: "उपजाऊ बलुई दोमट व लाल मिट्टी" },
    waterNeed: { en: "High (1200 - 1500 mm)", te: "ఎక్కువ (సమృద్ధిగా నీటి వసతి అవసరం)", hi: "अधिक (नियमित जल प्रबंधन)" },
    currentStage: { en: "Active Rhizome Development", te: "దుంపల పెరుగుదల దశ", hi: "कंद विकास की अवस्था" },
    healthStatus: { en: "Broad Healthy Leaves & Deep Rhizome Growth", te: "వెడల్పాటి ఆరోగ్యకరమైన ఆకులు & దుంప పెరుగుదల", hi: "चौड़े स्वस्थ पत्ते व गहरा कंद विकास" },
    nextFertilizer: {
      en: "MOP 25kg + Neem Cake 100kg/acre top dressing in 5 days (Rhizome swelling)",
      te: "పొటాష్ 25కిలోలు + వేప పిండి 100కిలోలు/ఎకరం - 5 రోజుల్లో (దుంప ఊరడానికి)",
      hi: "पोटाश 25 किग्रा + नीम खली 100 किग्रा/एकड़ - 5 दिनों में (कंद फैलाव)"
    },
    pestAlert: {
      en: "Rhizome Rot & Leaf Blotch vigilance - Drench with Copper Oxychloride (3g/L) if yellowing starts.",
      te: "దుంప కుళ్లు తెగులు హెచ్చరిక - మొదళ్ళు పసుపు రంగులోకి మారితే కాపర్ ఆక్సీక్లోరైడ్ ద్రావణం పోయండి.",
      hi: "कंद सड़न रोग चेतावनी - कॉपर ऑक्सीक्लोराइड से जड़ों में ड्रेंचिंग करें।"
    },
    yieldEstimate: { en: "25 - 32 Quintals / Acre (Cured Dry)", te: "25 - 32 క్వింటాళ్ళు / ఎకరం (ఎండు పసుపు)", hi: "25 - 32 क्विंटल / एकड़ (सूखी हल्दी)" },
    marketRate: "₹14,500 / Q",
    recommendedSchemes: ["sc1", "sc2", "sc4"],
    growthChartData: [
      { stage: { en: "Sprouting", te: "మొలక", hi: "अंकुरण" }, timeline: "Day 1-45", Nitrogen: 30, Phosphorus: 60, Potassium: 30, Water: 50 },
      { stage: { en: "Vegetative", te: "శాకీయ", hi: "वानस्पतिक" }, timeline: "Day 46-120", Nitrogen: 90, Phosphorus: 70, Potassium: 70, Water: 85 },
      { stage: { en: "Rhizome Dev", te: "దుంప దశ", hi: "कंद विकास" }, timeline: "Day 121-200", Nitrogen: 70, Phosphorus: 80, Potassium: 100, Water: 90 },
      { stage: { en: "Maturity", te: "పక్వత", hi: "परिपक्व" }, timeline: "Day 201+", Nitrogen: 20, Phosphorus: 30, Potassium: 50, Water: 40 }
    ],
    stages: [
      {
        step: { en: "1. Bed Preparation & Mulching", te: "1. ఎత్తైన మడులు & మల్చింగ్", hi: "1. क्यारी तैयारी व मल्चिंग" },
        desc: {
          en: "Plant on broad raised beds. Apply green leaf mulch (5 tonnes/acre) at planting to retain moisture.",
          te: "ఎత్తైన మడులపై నాటి, పచ్చి రొట్ట ఆకులతో మల్చింగ్ వేయండి.",
          hi: "उठी हुई क्यारियों पर लगाएं और हरी पत्ती की मल्चिंग करें।"
        }
      }
    ],
    smallTools: [
      {
        id: "st-tm1",
        name: { en: "Turmeric Boiling & Polishing Drum", te: "పసుపు ఉడికించే & పాలిష్ డ్రమ్", hi: "हल्दी उबालने व पॉलिशिंग ड्रम" },
        price: 4500, rentPrice: "₹300/day", icon: FlaskConical,
        desc: { en: "Processing cured turmeric to fetch premium price.", te: "పసుపును నాణ్యంగా ప్రాసెస్ చేసి మంచి ధర పొందడానికి.", hi: "हल्दी को पॉलिश कर उच्च मूल्य पाने हेतु।" }
      }
    ]
  },

  sugarcane: {
    key: "sugarcane",
    emoji: "🎋",
    name: { en: "Sugarcane (Cheraku)", te: "చెరకు (Sugarcane)", hi: "गन्ना (Sugarcane)" },
    season: { en: "Annual (Perennial)", te: "సంవత్సరపు పంట", hi: "वार्षिक फसल" },
    duration: { en: "300 - 360 days", te: "300 - 360 రోజులు", hi: "300 - 360 दिन" },
    idealSoil: { en: "Deep Loam & Well-drained Alluvial", te: "లోతైన సారవంతమైన ఒండ్రు నేలలు", hi: "गहरी उपजाऊ दोमट व जलोढ़ मिट्टी" },
    waterNeed: { en: "High (1500 - 2000 mm)", te: "చాలా ఎక్కువ (1500 - 2000 మి.మీ)", hi: "अत्यधिक (1500 - 2000 मिमी)" },
    currentStage: { en: "Grand Growth & Cane Elongation", te: "కాండం వేగంగా పెరిగే దశ", hi: "तीव्र वृद्धि व गन्ना फैलाव" },
    healthStatus: { en: "Tall Canes & Good Internode Girth", te: "ఎత్తైన చెరకు గడలు & బలమైన కణుపులు", hi: "ऊंचे गन्ने व मजबूत गांठें" },
    nextFertilizer: {
      en: "Urea 50kg + Earthing up in 5 days (Supports cane stability & prevents lodging)",
      te: "యూరియా 50కిలోలు + మట్టి ఎగదోయడం - 5 రోజుల్లో (చెరకు పడిపోకుండా ఉండటానికి)",
      hi: "यूरिया 50 किग्रा + मिट्टी चढ़ाना - 5 दिनों में (गन्ना गिरने से रोकने हेतु)"
    },
    pestAlert: {
      en: "Early Shoot Borer & Pyrilla alert - Release Trichogramma egg parasitoids (20,000/acre).",
      te: "మొవ్వు తొలిచే పురుగు హెచ్చరిక - ట్రైకోగ్రామా పరాన్నజీవుల కార్డులను ఏర్పాటు చేయండి.",
      hi: "प्ररोह छेदक चेतावनी - ट्राइकोग्रामा परजीवी कार्ड लगाएं।"
    },
    yieldEstimate: { en: "38 - 50 Tonnes / Acre", te: "38 - 50 టన్నులు / ఎకరం", hi: "38 - 50 टन / एकड़" },
    marketRate: "₹3,400 / Tonne",
    recommendedSchemes: ["sc1", "sc2", "sc3"],
    growthChartData: [
      { stage: { en: "Germination", te: "మొలక", hi: "अंकुरण" }, timeline: "Day 1-45", Nitrogen: 30, Phosphorus: 60, Potassium: 30, Water: 40 },
      { stage: { en: "Tillering", te: "పిలకలు", hi: "कल्ले" }, timeline: "Day 46-120", Nitrogen: 90, Phosphorus: 70, Potassium: 70, Water: 80 },
      { stage: { en: "Grand Growth", te: "పెరుగుదల", hi: "वृद्धि" }, timeline: "Day 121-270", Nitrogen: 100, Phosphorus: 80, Potassium: 100, Water: 100 },
      { stage: { en: "Ripening", te: "పక్వత", hi: "परिपक्व" }, timeline: "Day 271+", Nitrogen: 20, Phosphorus: 30, Potassium: 40, Water: 40 }
    ],
    stages: [
      {
        step: { en: "1. Sett Treatment & Planting", te: "1. విత్తన గడల శుద్ధి & నాటు", hi: "1. बीज उपचार व बुवाई" },
        desc: {
          en: "Dip two-bud setts in Carbendazim solution before planting in furrows at 120 cm row spacing.",
          te: "రెండు కన్నుల గడలను కార్బండిజమ్ ద్రావణంలో ముంచి 120 సెం.మీ దూరంలో నాటండి.",
          hi: "दो आंख वाले गूलों को दवा में डुबोकर 120 सेमी चौड़ी नालियों में बोएं।"
        }
      }
    ],
    smallTools: [
      {
        id: "st-sc1",
        name: { en: "Sugarcane Bud Chipper", te: "చెరకు బడ్ చిప్పర్", hi: "गन्ना कली कटर" },
        price: 1600, rentPrice: "₹100/day", icon: Wrench,
        desc: { en: "Fast sett eye extraction for single bud nursery.", te: "సింగిల్ బడ్ నర్సరీ కోసం కన్నులను వేరు చేసే యంత్రం.", hi: "एक आंख वाली पौध तैयार करने हेतु कटर।" }
      }
    ]
  },

  tomato: {
    key: "tomato",
    emoji: "🍅",
    name: { en: "Tomato (Tamata)", te: "టమాటా (Tomato)", hi: "टमाटर (Tomato)" },
    season: { en: "All Seasons (Kharif/Rabi)", te: "అన్ని కాలాల్లో (ఖరీఫ్/రబీ/వేసవి)", hi: "सभी मौसम (खरीफ/रबी/जायद)" },
    duration: { en: "110 - 130 days", te: "110 - 130 రోజులు", hi: "110 - 130 दिन" },
    idealSoil: { en: "Well-drained Fertile Sandy Loam & Red Soil", te: "సారవంతమైన గరప & ఎర్ర నేలలు", hi: "उपजाऊ बलुई दोमट व लाल मिट्टी" },
    waterNeed: { en: "Moderate (Drip irrigation advised)", te: "మధ్యస్థం (డ్రిప్ పద్ధతి ఉత్తమం)", hi: "मध्यम (ड्रिप सिंचाई उपयुक्त)" },
    currentStage: { en: "Flowering & Fruit Development", te: "పూత & కాయలు ఎదిగే దశ", hi: "फूल व फल विकास की अवस्था" },
    healthStatus: { en: "Sturdy Vines & Dense Cluster Setting", te: "బలమైన కొమ్మలు & సమృద్ధిగా పిందెలు", hi: "मजबूत बेल व घने फल गुच्छे" },
    nextFertilizer: {
      en: "Calcium Nitrate 10kg + Boron 1kg/acre through fertigation in 3 days (Prevents blossom end rot)",
      te: "కాల్షియం నైట్రేట్ 10కిలోలు + బోరాన్ 1కిలో డ్రిప్ ద్వారా - 3 రోజుల్లో (కాయ కుళ్లు నివారణకు)",
      hi: "कैल्शियम नाइट्रेट 10 किग्रा + बोरॉन ड्रिप से - 3 दिनों में (ब्लॉसम एंड रॉट रोकथाम)"
    },
    pestAlert: {
      en: "Tuta Absoluta & Fruit Borer alert - Install pheromone traps and spray Bacillus thuringiensis (Bt).",
      te: "టమోటా కాయ తొలిచే పురుగు హెచ్చరిక - లింగాకర్షక బుట్టలు మరియు బయో-స్ప్రే వాడండి.",
      hi: "टमाटर फल छेदक चेतावनी - फेरोमोन ट्रैप लगाएं और जैविक दवा का छिड़काव करें।"
    },
    yieldEstimate: { en: "150 - 220 Quintals / Acre", te: "150 - 220 క్వింటాళ్ళు / ఎకరం", hi: "150 - 220 क्विंटल / एकड़" },
    marketRate: "₹1,850 / Q",
    recommendedSchemes: ["sc1", "sc2", "sc4"],
    growthChartData: [
      { stage: { en: "Nursery", te: "నర్సరీ", hi: "नर्सरी" }, timeline: "Day 1-25", Nitrogen: 25, Phosphorus: 50, Potassium: 25, Water: 40 },
      { stage: { en: "Vegetative", te: "శాకీయ", hi: "वानस्पतिक" }, timeline: "Day 26-50", Nitrogen: 70, Phosphorus: 60, Potassium: 50, Water: 60 },
      { stage: { en: "Flowering", te: "పూత", hi: "फूल" }, timeline: "Day 51-75", Nitrogen: 90, Phosphorus: 80, Potassium: 90, Water: 85 },
      { stage: { en: "Harvest", te: "కోత", hi: "तुड़ाई" }, timeline: "Day 76-120", Nitrogen: 50, Phosphorus: 60, Potassium: 95, Water: 70 }
    ],
    stages: [
      {
        step: { en: "1. Trellising & Staking", te: "1. కర్రలతో మద్దతు ఇవ్వడం", hi: "1. डंडे व तार से सहारा देना" },
        desc: {
          en: "Tie vines to bamboo stakes with twine to keep fruit off wet soil and avoid rotting.",
          te: "మొక్కలకు వెదురు కర్రలతో సపోర్ట్ ఇచ్చి కాయలు నేలకు తగలకుండా కట్టండి.",
          hi: "बांस के सहारे पौधों को बांधें ताकि फल जमीन से न छुएं और सड़न न हो।"
        }
      }
    ],
    smallTools: [
      {
        id: "st-tm1",
        name: { en: "Tomato Harvesting Plastic Crates (Pack of 5)", te: "టమాటా కోత క్రేట్స్ (5 బాక్స్‌లు)", hi: "टमाटर प्लास्टिक क्रेट्स (5 का सेट)" },
        price: 1800, rentPrice: "₹60/day", icon: Package,
        desc: { en: "Stackable crates prevent fruit crushing during transport.", te: "రవాణాలో కాయలు నలిగిపోకుండా రక్షించే క్రేట్లు.", hi: "परिवहन में फल दबने से बचाने के लिए क्रेट।" }
      }
    ]
  },

  onion: {
    key: "onion",
    emoji: "🧅",
    name: { en: "Onion (Ullipayalu)", te: "ఉల్లిపాయ (Onion)", hi: "प्याज (Onion)" },
    season: { en: "Kharif, Late Kharif & Rabi", te: "ఖరీఫ్, లేట్ ఖరీఫ్ & రబీ", hi: "खरीफ व रबी" },
    duration: { en: "115 - 130 days", te: "115 - 130 రోజులు", hi: "115 - 130 दिन" },
    idealSoil: { en: "Well-drained Fertile Sandy Loam & Red Soil", te: "నీరు నిలవని తేలికపాటి గరప నేలలు", hi: "उत्तम जल निकासी वाली दोमट मिट्टी" },
    waterNeed: { en: "Moderate (350 - 450 mm)", te: "మధ్యస్థం (క్రమం తప్పకుండా తేలికపాటి తడులు)", hi: "मध्यम (नियमित हल्की सिंचाई)" },
    currentStage: { en: "Bulb Enlargement Stage", te: "ఉల్లి గడ్డ ఊరే దశ", hi: "कंद (गांठ) भराव अवस्था" },
    healthStatus: { en: "Erect Green Tops & Compact Bulbs", te: "ఆకుపచ్చని ఆకులు & గట్టి ఉల్లి గడ్డలు", hi: "सीधे हरे पत्ते व ठोस कंद" },
    nextFertilizer: {
      en: "MOP 20kg + Sulphur 5kg/acre in 4 days (Enhances bulb pungency, firmness & shelf life)",
      te: "పొటాష్ 20కిలోలు + సల్ఫర్ 5కిలోలు/ఎకరం - 4 రోజుల్లో (గడ్డ పరిమాణం, ఘాటు & నిల్వ సామర్థ్యానికి)",
      hi: "पोटाश 20 किग्रा + सल्फर 5 किग्रा/एकड़ - 4 दिनों में (कंद ठोसता व भंडारण क्षमता हेतु)"
    },
    pestAlert: {
      en: "Onion Thrips & Purple Blotch alert - Spray Dimethoate or Tebuconazole if leaf tips turn purple.",
      te: "ఉల్లి తామర పురుగు & పర్పుల్ బ్లాచ్ హెచ్చరిక - ఆకుల చివర్లు మాడిపోతే టెబుకొనాజోల్ వాడండి.",
      hi: "प्याज थ्रिप्स व पर्पल ब्लॉच चेतावनी - टेबुकोनाजोल का छिड़काव करें।"
    },
    yieldEstimate: { en: "100 - 140 Quintals / Acre", te: "100 - 140 క్వింటాళ్ళు / ఎకరం", hi: "100 - 140 क्विंटल / एकड़" },
    marketRate: "₹2,650 / Q",
    recommendedSchemes: ["sc1", "sc2", "sc4"],
    growthChartData: [
      { stage: { en: "Nursery", te: "నర్సరీ", hi: "नर्सरी" }, timeline: "Day 1-45", Nitrogen: 25, Phosphorus: 50, Potassium: 25, Water: 40 },
      { stage: { en: "Vegetative", te: "శాకీయ", hi: "वानस्पतिक" }, timeline: "Day 46-75", Nitrogen: 80, Phosphorus: 70, Potassium: 60, Water: 65 },
      { stage: { en: "Bulbing", te: "గడ్డ దశ", hi: "कंद विकास" }, timeline: "Day 76-105", Nitrogen: 70, Phosphorus: 80, Potassium: 95, Water: 80 },
      { stage: { en: "Maturity", te: "పక్వత", hi: "कटाई" }, timeline: "Day 106+", Nitrogen: 10, Phosphorus: 20, Potassium: 30, Water: 20 }
    ],
    stages: [
      {
        step: { en: "1. Flat Bed Transplanting", te: "1. చదునైన మడులపై నాట్లు", hi: "1. क्यारियों में रोपाई" },
        desc: {
          en: "Transplant 45-day sturdy seedlings at 15x10 cm spacing in well-pulverized soil.",
          te: "45 రోజుల నారును 15x10 సెం.మీ దూరంలో చదునైన మడులపై నాటండి.",
          hi: "45 दिन की स्वस्थ पौध 15x10 सेमी दूरी पर लगाएं।"
        }
      },
      {
        step: { en: "2. Curing Before Storage", te: "2. నిల్వ చేసే ముందు ఆరబెట్టడం", hi: "2. भंडारण पूर्व सुखाना" },
        desc: {
          en: "Stop irrigation 15 days before harvest. Cure bulbs under shade for 7 days before packing in mesh bags.",
          te: "కోతకు 15 రోజుల ముందే నీరు ఆపండి. నీడలో 7 రోజులు ఆరబెట్టి జాలీ సంచులలో నిల్వ చేయండి.",
          hi: "कटाई से 15 दिन पूर्व पानी बंद करें। छाया में 7 दिन सुखाकर जालीदार बोरियों में रखें।"
        }
      }
    ],
    smallTools: [
      {
        id: "st-on1",
        name: { en: "Aerated Onion Mesh Bags (100 Bags)", te: "ఉల్లి నిల్వ జాలీ సంచులు (100 సంచులు)", hi: "प्याज भंडारण जाली बैग (100 नग)" },
        price: 1200, rentPrice: "₹40/day", icon: Package,
        desc: { en: "Ensures air flow to prevent rotting in storage.", te: "నిల్వలో గాలి తగిలి కుళ్లిపోకుండా కాపాడే సంచులు.", hi: "सड़न से बचाने के लिए हवादार बैग।" }
      }
    ]
  }
};

export function getCropExtendedData(cropName?: string): CropDetailInfo {
  if (!cropName) return ALL_CROPS_REGISTRY.cotton;
  const s = String(cropName).trim().toLowerCase();

  if (/cotton|పత్తి|कपास/i.test(s)) return ALL_CROPS_REGISTRY.cotton;
  if (/chilli|chili|మిర్చి|మిరప|मिर्च/i.test(s)) return ALL_CROPS_REGISTRY.chilli;
  if (/paddy|rice|వరి|బియ్యం|धान|चावल/i.test(s)) return ALL_CROPS_REGISTRY.paddy;
  if (/chickpea|gram|senaga|శనగ|चना/i.test(s)) return ALL_CROPS_REGISTRY.chickpea;
  if (/maize|corn|jonna|మొక్కజొన్న|మక్క|मक्का/i.test(s)) return ALL_CROPS_REGISTRY.maize;
  if (/wheat|godhuma|గోధుమ|गेहूं|गेंहू/i.test(s)) return ALL_CROPS_REGISTRY.wheat;
  if (/groundnut|peanut|verusenaga|వేరుశనగ|వేరుశెనగ|मूंगफली/i.test(s)) return ALL_CROPS_REGISTRY.groundnut;
  if (/soybean|soya|సోయా|सोयाबीन/i.test(s)) return ALL_CROPS_REGISTRY.soybean;
  if (/turmeric|pasupu|పసుపు|हल्दी/i.test(s)) return ALL_CROPS_REGISTRY.turmeric;
  if (/sugarcane|sugar|cheraku|చెరకు|గన్నా|गन्ना/i.test(s)) return ALL_CROPS_REGISTRY.sugarcane;
  if (/tomato|tamata|టమాటా|టమాట|टमाटर/i.test(s)) return ALL_CROPS_REGISTRY.tomato;
  if (/onion|ulli|ఉల్లి|ఉల్లిపాయ|प्याज/i.test(s)) return ALL_CROPS_REGISTRY.onion;

  // Key match fallback
  const directMatch = ALL_CROPS_REGISTRY[s];
  if (directMatch) return directMatch;

  // Partial match fallback
  for (const key of Object.keys(ALL_CROPS_REGISTRY)) {
    if (s.includes(key) || key.includes(s)) {
      return ALL_CROPS_REGISTRY[key];
    }
  }

  // Return first crop or cotton if no match
  return ALL_CROPS_REGISTRY.cotton;
}
