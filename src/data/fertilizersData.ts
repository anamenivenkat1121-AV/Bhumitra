/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import ureaImg from "../assets/images/urea_fertilizer_bag_1791352785660.jpg";
import dapImg from "../assets/images/dap_fertilizer_bag_1791352798121.jpg";
import compostImg from "../assets/images/organic_compost_bag_1791352811643.jpg";
import bioLiquidImg from "../assets/images/bio_liquid_fert_1791352826679.jpg";

export interface FertilizerItem {
  id: string;
  name: { en: string; te: string; hi: string };
  brand: string;
  category: "chemical" | "organic" | "micronutrient";
  image: string;
  price: number;
  unit: { en: string; te: string; hi: string };
  originalPrice?: number;
  isSubsidized?: boolean;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  stockQty: number;
  shop: {
    name: { en: string; te: string; hi: string };
    owner: { en: string; te: string; hi: string } | string;
    phone: string;
    location: { en: string; te: string; hi: string };
    distanceKm: number;
    rating: number;
  };
  suitableCrops: string[];
  steps: {
    en: string[];
    te: string[];
    hi: string[];
  };
  precautions: {
    en: string[];
    te: string[];
    hi: string[];
  };
  dosage: {
    en: string;
    te: string;
    hi: string;
  };
  benefits: {
    en: string;
    te: string;
    hi: string;
  };
}

export const FERTILIZER_CATALOG: FertilizerItem[] = [
  {
    id: "fert_urea",
    name: {
      en: "Neem Coated Urea (46% Nitrogen)",
      te: "వేప పూత పూసిన యూరియా (46% నత్రజని)",
      hi: "नीम लेपित यूरिया (46% नाइट्रोजन)",
    },
    brand: "IFFCO / KRIBHCO",
    category: "chemical",
    image: ureaImg,
    price: 266.5,
    unit: { en: "45 kg Bag", te: "45 కేజీల బస్తా", hi: "45 किलो बोरी" },
    originalPrice: 450,
    isSubsidized: true,
    rating: 4.8,
    reviewsCount: 1420,
    inStock: true,
    stockQty: 85,
    shop: {
      name: {
        en: "Sri Lakshmi Venkateshwara Agro Agencies",
        te: "శ్రీ లక్ష్మీ వెంకటేశ్వర అగ్రో ఏజెన్సీస్",
        hi: "श्री लक्ष्मी वेंकटेश्वर एग्रो एजेंसीज",
      },
      owner: { en: "K. Mohan Reddy", te: "కె. మోహన్ రెడ్డి", hi: "के. मोहन रेड्डी" },
      phone: "+91 98480 12345",
      location: { en: "Market Yard Road, Warangal", te: "మార్కెట్ యార్డ్ రోడ్, వరంగల్", hi: "मार्केट यार्ड रोड, वारंगल" },
      distanceKm: 2.3,
      rating: 4.8,
    },
    suitableCrops: ["cotton", "paddy", "maize", "sugarcane", "chickpea", "vegetables"],
    dosage: {
      en: "25–30 kg per acre during tillering and vegetative branching stage",
      te: "పిలకల దశ మరియు శాఖీయ ఎదుగుదల దశలో ఎకరాకు 25-30 కేజీలు",
      hi: "कल्ले फूटने और वानस्पतिक वृद्धि अवस्था में 25-30 किलो प्रति एकड़",
    },
    steps: {
      en: [
        "Step 1: Ensure standing water is drained or soil is moist (not waterlogged) before application.",
        "Step 2: Split total dosage into 2 to 3 split applications (never dump all urea at once).",
        "Step 3: Broadcast evenly across the field in late afternoon (after 3 PM) to avoid sun volatilization.",
        "Step 4: Light irrigation or soil hoeing within 24–36 hours ensures optimal root uptake without nitrogen loss.",
      ],
      te: [
        "దశ 1: ఎరువు వేసే ముందు పొలంలో నీరు ఎక్కువగా నిల్వ ఉండకుండా, తడి ఉండేలా చూసుకోండి.",
        "దశ 2: మొత్తం యూరియాను ఒకేసారి వేయకుండా 2 నుండి 3 దఫాలుగా విభజించి వేయండి.",
        "దశ 3: ఎండ వేడిమికి నత్రజని ఆవిరి కాకుండా సాయంత్రం 3 గంటల తర్వాత పొలంలో సమంగా చల్లండి.",
        "దశ 4: వేసిన 24-36 గంటల్లో తేలికపాటి తడి లేదా అంతరకృషి చేయడం వల్ల వేర్లు పోషకాలను వేగంగా గ్రహిస్తాయి.",
      ],
      hi: [
        "चरण 1: खाद डालने से पहले खेत में हल्का पानी/नमी रखें, जलभराव न हो।",
        "चरण 2: पूरी यूरिया एक बार में न डालें, इसे 2-3 खुराकों (Splits) में बांटकर प्रयोग करें।",
        "चरण 3: दोपहर की तेज धूप से बचाने के लिए शाम 3 बजे के बाद समान रूप से छिड़काव करें।",
        "चरण 4: डालने के 24-36 घंटों के भीतर हल्की सिंचाई करें ताकि जड़ें तेजी से अवशोषित कर सकें।",
      ],
    },
    precautions: {
      en: [
        "Wear clean gloves and avoid direct skin contact with wet granules.",
        "Do NOT apply during heavy rainfall forecast to prevent runoff and river contamination.",
        "Keep bags in dry covered storeroom elevated on wooden pallets away from cattle and children.",
        "Excessive urea delays flowering and makes plants highly susceptible to sucking pests like aphids and bollworms.",
      ],
      te: [
        "చేతులకు గ్లౌజులు ధరించండి, తడి చేతులతో గుళికలను ఎక్కువసేపు ముట్టుకోకండి.",
        "భారీ వర్షం పడే సూచన ఉన్నప్పుడు ఎరువు వేయవద్దు, దీనివల్ల మందు కొట్టుకుపోతుంది.",
        "బస్తాలను నేలమీద పెట్టకుండా చెక్క బల్లలపై తేమ లేని గదిలో పశువులు, పిల్లలకు దూరంగా భద్రపరచండి.",
        "అధిక యూరియా వాడకం వల్ల పంట ఆలస్యంగా పూతకు వస్తుంది మరియు పచ్చదోమ, పురుగుల ఉధృతి పెరుగుతుంది.",
      ],
      hi: [
        "हाथों में दस्ताने पहनें और नम दानों के सीधे त्वचा संपर्क से बचें।",
        "भारी बारिश की चेतावनी होने पर खाद न डालें ताकि बहने से नुकसान न हो।",
        "बोरियों को नमी रहित सूखे कमरे में लकड़ी के तख्ते पर रखें, मवेशियों और बच्चों से दूर रखें।",
        "अधिक यूरिया डालने से फसल में कीटों (माहू, सुंडी) का प्रकोप बढ़ जाता है और पकने में देरी होती है।",
      ],
    },
    benefits: {
      en: "Neem coating retards nitrogen nitrification, ensuring 10–15% higher nutrient uptake efficiency and vibrant vegetative canopy.",
      te: "వేప పూత నత్రజని త్వరగా కరిగిపోకుండా నెమ్మదిగా మొక్కకు అందిస్తుంది, 15% అధిక దిగుబడిని ఇస్తుంది.",
      hi: "नीम का लेप नाइट्रोजन के धीमे अवशोषण में मदद करता है, जिससे पौधों को लंबे समय तक पोषण मिलता है।",
    },
  },
  {
    id: "fert_dap",
    name: {
      en: "DAP - Di-Ammonium Phosphate (18-46-0)",
      te: "డి.ఎ.పి - డై అమ్మోనియం ఫాస్ఫేట్ (18-46-0)",
      hi: "डी.ए.पी - डाई अमोनियम फॉस्फेट (18-46-0)",
    },
    brand: "Coromandel Gromor / Paradeep",
    category: "chemical",
    image: dapImg,
    price: 1350,
    unit: { en: "50 kg Bag", te: "50 కేజీల బస్తా", hi: "50 किलो बोरी" },
    originalPrice: 1600,
    isSubsidized: true,
    rating: 4.9,
    reviewsCount: 980,
    inStock: true,
    stockQty: 40,
    shop: {
      name: {
        en: "Kisan Seva Kendra & Fertilizer Hub",
        te: "కిసాన్ సేవా కేంద్రం & ఎరువుల హబ్",
        hi: "किसान सेवा केंद्र एवं उर्वरक हब",
      },
      owner: { en: "P. Satyanarayana", te: "పి. సత్యనారాయణ", hi: "पी. सत्यनारायण" },
      phone: "+91 94401 56789",
      location: { en: "Kazipet Railway Station Road", te: "ఖాజీపేట రైల్వే స్టేషన్ రోడ్", hi: "काजीपेट रेलवे स्टेशन रोड" },
      distanceKm: 3.8,
      rating: 4.7,
    },
    suitableCrops: ["cotton", "paddy", "chickpea", "groundnut", "maize", "chilli", "redgram"],
    dosage: {
      en: "50 kg per acre as a basal application during final ploughing or seed drilling",
      te: "ఆఖరి దుక్కిలో లేదా విత్తనం వేసే సమయంలో ఎకరాకు 50 కేజీలు",
      hi: "अंतिम जुताई या बुवाई के समय 50 किलो प्रति एकड़ आधारीय (Basal) खाद के रूप में",
    },
    steps: {
      en: [
        "Step 1: Incorporate DAP deep into the root zone (5–8 cm depth) during final land preparation.",
        "Step 2: Place granules 4–5 cm below and to the side of the seed row using a seed-cum-fertilizer drill.",
        "Step 3: Do not broadcast on dry soil surface, as phosphorus stays immobile and won't reach deep roots.",
        "Step 4: Provide adequate basal moisture so granules release phosphorus gradually to emerging seedlings.",
      ],
      te: [
        "దశ 1: ఆఖరి దుక్కి దున్నే సమయంలో డి.ఎ.పి ని నేలలో 5-8 సెం.మీ లోతులో పడేలా వేయండి.",
        "దశ 2: విత్తనం-ఎరువుల డ్రిల్ యంత్రం ద్వారా విత్తనానికి 4 సెం.మీ పక్కగా, లోతుగా పడేలా చేయండి.",
        "దశ 3: నేల పైభాగంలో చల్లవద్దు; భాస్వరం నేలలో కదలకుండా ఉండడం వల్ల వేర్లకు అందదు.",
        "దశ 4: మొలకల వేర్లు బలంగా నాటుకోవడానికి విత్తిన వెంటనే తగినంత తేమ ఉండేలా చూడండి.",
      ],
      hi: [
        "चरण 1: अंतिम जुताई के समय डीएपी को मिट्टी में 5-8 सेमी गहराई में मिलाएं।",
        "चरण 2: सीड-कम-फर्टिलाइजर ड्रिल से बीज से 4-5 सेमी नीचे और बगल में डालें।",
        "चरण 3: इसे केवल सूखी मिट्टी की ऊपरी सतह पर न बिखेरें, क्योंकि फास्फोरस जड़ों तक नहीं पहुँच पाता।",
        "चरण 4: बुवाई के समय पर्याप्त नमी रखें ताकि अंकुरित पौधों की जड़ें मजबूत हों।",
      ],
    },
    precautions: {
      en: [
        "Do NOT place DAP granules in direct physical contact with sprouted seeds, as free ammonia can scorch tender germinating radicles.",
        "Never mix DAP with micro-nutrient Zinc Sulphate in the same tank/application (they react to form insoluble Zinc Phosphate).",
        "Wear masks when handling dusty bags; keep storage dry and moisture-tight.",
      ],
      te: [
        "మొలకెత్తిన విత్తనాలతో నేరుగా తాకేలా వేయకండి; అమ్మోనియా వల్ల మొలకలు మాడిపోవచ్చు.",
        "డి.ఎ.పి మరియు జింక్ సల్ఫేట్ ఎరువులను ఎప్పుడూ కలిపి ఒకేసారి వేయకూడదు (రసాయన చర్య వల్ల రెండూ వృథా అవుతాయి).",
        "దుమ్ము ముక్కులోకి వెళ్లకుండా మాస్క్ ధరించండి; తేమ తగలకుండా పొడి ప్రదేశంలో భద్రపరచండి.",
      ],
      hi: [
        "डीएपी के दानों को सीधे अंकुरित बीजों के संपर्क में न रखें, इससे अंकुर झुलस सकते हैं।",
        "डीएपी और जिंक सल्फेट को कभी भी एक साथ मिलाकर न डालें (ये अघुलनशील हो जाते हैं)।",
        "धूल से बचने के लिए मास्क पहनें और खाद को नमी से दूर रखें।",
      ],
    },
    benefits: {
      en: "Supplies robust 46% water-soluble phosphorus for rapid white root establishment and 18% starter ammoniacal nitrogen.",
      te: "మొక్కల వేరు వ్యవస్థ బలంగా విస్తరించడానికి మరియు ప్రారంభ దశలో రోగనిరోధక శక్తిని పెంచడానికి ఉత్తమమైనది.",
      hi: "जड़ों के तेजी से फैलाव और शुरुआती कल्ले फूटने के लिए 46% घुलनशील फास्फोरस प्रदान करता है।",
    },
  },
  {
    id: "fert_vermicompost",
    name: {
      en: "Pure Organic Vermicompost (Earthworm Gold)",
      te: "స్వచ్ఛమైన సేంద్రీయ వర్మీకంపోస్ట్ (వానపాముల ఎరువు)",
      hi: "शुद्ध जैविक वर्मीकम्पोस्ट (केंचुआ खाद)",
    },
    brand: "Green Earth Bio Organics",
    category: "organic",
    image: compostImg,
    price: 420,
    unit: { en: "50 kg Eco Sack", te: "50 కేజీల బస్తా", hi: "50 किलो बैग" },
    originalPrice: 550,
    isSubsidized: false,
    rating: 4.9,
    reviewsCount: 860,
    inStock: true,
    stockQty: 120,
    shop: {
      name: {
        en: "Rythu Mitra Bio Fertilizers & Organic Store",
        te: "రైతు మిత్ర బయో ఫెర్టిలైజర్స్ & సేంద్రీయ స్టోర్",
        hi: "रायथु मित्रा बायो फर्टिलाइजर्स एवं जैविक स्टोर",
      },
      owner: { en: "V. Lingaiah", te: "వి. లింగయ్య", hi: "वी. लिंगैया" },
      phone: "+91 90142 88990",
      location: { en: "Hunter Road, Hanamkonda", te: "హంటర్ రోడ్, హనుమకొండ", hi: "हंटर रोड, हनमकोंडा" },
      distanceKm: 4.2,
      rating: 4.9,
    },
    suitableCrops: ["cotton", "paddy", "vegetables", "chilli", "groundnut", "chickpea", "maize"],
    dosage: {
      en: "500 kg – 1 Ton per acre as basal soil amendment, or 100g per plant basin",
      te: "ఎకరాకు 500 కేజీల నుండి 1 టన్ను వరకు ఆఖరి దుక్కిలో, లేదా ప్రతి మొక్క మొదట్లో 100 గ్రాములు",
      hi: "प्रति एकड़ 500 किलो से 1 टन बुवाई पूर्व जुताई में, या पौधे की जड़ के पास 100 ग्राम",
    },
    steps: {
      en: [
        "Step 1: Spread evenly across ploughed soil 7–10 days before sowing or during crop row inter-cultivation.",
        "Step 2: Gently mix into top 0–15 cm root layer using rotavator or country plough.",
        "Step 3: Can also be used as ring-dressing around fruit trees and vegetable root zones.",
        "Step 4: Keep soil reasonably moist to support active earthworm beneficial microorganisms.",
      ],
      te: [
        "దశ 1: విత్తనాలు వేయడానికి 7-10 రోజుల ముందు లేదా గుంటక తోలే సమయంలో పొలంలో సమంగా చల్లండి.",
        "దశ 2: రోటావేటర్ లేదా నాగలి ద్వారా పై 15 సెం.మీ మట్టిలో కలిసేలా దున్నండి.",
        "దశ 3: పత్తి, మిరప, కూరగాయల మొక్కల మొదళ్ల చుట్టూ పాదుల్లో కూడా వేయవచ్చు.",
        "దశ 4: వర్మీకంపోస్ట్‌లోని ఉపయోగకర సూక్ష్మజీవులు చురుగ్గా పనిచేయడానికి తేమను కొనసాగించండి.",
      ],
      hi: [
        "चरण 1: बुवाई से 7-10 दिन पहले या गुड़ाई के समय खेत में समान रूप से बिखेरें।",
        "चरण 2: रोटावेटर या हल से ऊपरी 10-15 सेमी मिट्टी में अच्छी तरह मिला दें।",
        "चरण 3: सब्जियों और कपास के पौधों की जड़ों के चारों ओर छल्ले के रूप में भी डाल सकते हैं।",
        "चरण 4: जैविक जीवाणुओं को सक्रिय रखने के लिए खेत में हल्की नमी बनाए रखें।",
      ],
    },
    precautions: {
      en: [
        "100% natural and completely safe — zero risk of root burning or chemical hazard.",
        "Do NOT expose bags to scorching midday sun, as ultraviolet heat reduces beneficial microbes.",
        "Avoid spraying strong chemical weedicides directly over fresh vermicompost layer.",
        "Store in shade with moisture content around 20–25%.",
      ],
      te: [
        "100% సహజసిద్ధమైనది మరియు సురక్షితమైనది — వేర్లు మాడిపోయే ప్రమాదం ఏమాత్రం లేదు.",
        "బస్తాలను ఎండలో ఉంచవద్దు; తీవ్రమైన ఎండ వల్ల అందులోని మేలు చేసే సూక్ష్మజీవులు నశిస్తాయి.",
        "వర్మీకంపోస్ట్ వేసిన వెంటనే దానిపై బలమైన రసాయన కలుపు మందులను పిచికారీ చేయవద్దు.",
        "నీడ గల ప్రదేశంలో కొద్దిపాటి తేమ ఉండేలా భద్రపరచండి.",
      ],
      hi: [
        "100% प्राकृतिक और सुरक्षित — फसल की जड़ें जलने का कोई खतरा नहीं।",
        "सीधी तेज धूप में न रखें, इससे लाभकारी सूक्ष्मजीव नष्ट हो जाते हैं।",
        "इसके ऊपर तुरंत रासायनिक खरपतवारनाशक का छिड़काव न करें।",
        "छायादार स्थान पर 20% नमी बनाए रखते हुए रखें।",
      ],
    },
    benefits: {
      en: "Multiplies soil organic carbon (SOC), boosts water holding capacity by 35%, and balances pH naturally.",
      te: "నేలలో సేంద్రీయ కర్బనాన్ని పెంచుతుంది, నేల నీటిని పట్టి ఉంచే శక్తిని 35% పెంచుతుంది.",
      hi: "मिट्टी में जैविक कार्बन बढ़ाता है, जल धारण क्षमता 35% बढ़ाता है और मिट्टी को भुरभुरा बनाता है।",
    },
  },
  {
    id: "fert_bio_liquid",
    name: {
      en: "Bio-NPK Consortium & Seaweed Bio-Stimulant (1L)",
      te: "బయో-NPK ద్రావణం & సముద్రపు నాచు టానిక్ (1 లీటరు)",
      hi: "बायो-NPK कंसोर्टियम व समुद्री शैवाल टॉनिक (1 लीटर)",
    },
    brand: "Multiplex / Krishi Biotech",
    category: "organic",
    image: bioLiquidImg,
    price: 380,
    unit: { en: "1 Litre Bottle", te: "1 లీటరు సీసా", hi: "1 लीटर बोतल" },
    originalPrice: 480,
    isSubsidized: false,
    rating: 4.7,
    reviewsCount: 540,
    inStock: true,
    stockQty: 65,
    shop: {
      name: {
        en: "Telangana Certified Agro Bio Depot",
        te: "తెలంగాణ సర్టిఫైడ్ అగ్రో బయో డిపో",
        hi: "तेलंगाना सर्टिफाइड एग्रो बायो डिपो",
      },
      owner: { en: "B. Narsimha Rao", te: "బి. నర్సింహారావు", hi: "बी. नरसिंह राव" },
      phone: "+91 98492 44321",
      location: { en: "Subedari, Hanamkonda", te: "సుబేదారి, హనుమకొండ", hi: "सुबेदारी, हनमकोंडा" },
      distanceKm: 5.1,
      rating: 4.8,
    },
    suitableCrops: ["cotton", "chilli", "paddy", "vegetables", "maize", "groundnut", "chickpea"],
    dosage: {
      en: "2.5–3 ml per liter of water (foliar spray) or 1 Litre per acre via drip irrigation",
      te: "లీటరు నీటికి 2.5–3 మి.లీ (పిచికారీ) లేదా ఎకరాకు 1 లీటరు డ్రిప్ ద్వారా",
      hi: "2.5-3 मिली प्रति लीटर पानी (छिड़काव) या 1 लीटर प्रति एकड़ ड्रिप सिंचाई द्वारा",
    },
    steps: {
      en: [
        "Step 1: Shake the bottle vigorously for 30 seconds before opening.",
        "Step 2: Dilute 50 ml in a 15-liter knapsack sprayer tank filled with clean borehole or well water.",
        "Step 3: Spray thoroughly over both upper and under surfaces of crop leaves in morning or late afternoon.",
        "Step 4: Repeat every 15–20 days during flowering and pod/boll formation stages for max yield.",
      ],
      te: [
        "దశ 1: సీసాను తెరవడానికి ముందు 30 సెకన్ల పాటు బాగా కదపండి.",
        "దశ 2: 15 లీటర్ల స్ప్రే ట్యాంకులో 50 మి.లీ మందును శుభ్రమైన నీటితో కలపండి.",
        "దశ 3: ఉదయం లేదా సాయంత్రం వేళల్లో ఆకుల పైభాగం మరియు అడుగు భాగం తడిసేలా పిచికారీ చేయండి.",
        "దశ 4: పూత మరియు కాయ దశలో ప్రతి 15-20 రోజులకు ఒకసారి పిచికారీ చేయడం వల్ల అధిక దిగుబడి వస్తుంది.",
      ],
      hi: [
        "चरण 1: उपयोग से पहले बोतल को 30 सेकंड तक अच्छी तरह हिलाएं।",
        "चरण 2: 15 लीटर की स्प्रे टंकी में 50 मिली दवा साफ पानी में घोलें।",
        "चरण 3: सुबह या शाम के समय पत्तियों के दोनों तरफ समान रूप से छिड़काव करें।",
        "चरण 4: फूल आने और फल/टिंडे बनने के समय 15-20 दिन के अंतराल पर दोहराएं।",
      ],
    },
    precautions: {
      en: [
        "Do NOT mix with copper fungicides, antibiotics, or highly acidic chemical sprays in the same tank.",
        "Spray when atmospheric temperatures are below 32°C (avoid burning noon sun).",
        "Store in a cool dry dark place away from direct sunlight.",
        "Wash hands with soap after spraying; keep away from children.",
      ],
      te: [
        "కాపర్ మందులు, యాంటీబయాటిక్స్ లేదా రసాయన పురుగుమందులతో కలిపి ఒకే ట్యాంకులో స్ప్రే చేయకండి.",
        "ఉష్ణోగ్రత తక్కువగా ఉన్నప్పుడు (ఉదయం 9 లోపు లేదా సాయంత్రం 4 తర్వాత) పిచికారీ చేయండి.",
        "నేరుగా ఎండ తగలకుండా చల్లని ప్రదేశంలో నిల్వ చేయండి.",
        "పిచికారీ చేసిన తర్వాత చేతులను సబ్బుతో శుభ్రంగా కడుక్కోండి.",
      ],
      hi: [
        "कॉपर युक्त फफूंदनाशक या भारी रासायनिक दवाओं के साथ न मिलाएं।",
        "सुबह 9 बजे से पहले या शाम 4 बजे के बाद ही छिड़काव करें।",
        "सीधी धूप से बचाकर ठंडी जगह पर रखें।",
        "छिड़काव के बाद हाथ साबुन से धोएं।",
      ],
    },
    benefits: {
      en: "Fixes atmospheric nitrogen naturally, unlocks fixed insoluble phosphorus in soil, and boosts flower retention by 28%.",
      te: "గాలిలోని నత్రజనిని మొక్కకు అందిస్తుంది, పూత రాలడాన్ని 28% తగ్గించి కాయ పరిమాణాన్ని పెంచుతుంది.",
      hi: "हवा से नाइट्रोजन सोखता है, मिट्टी के फास्फोरस को घोलता है और फूल गिरने से 28% रोकता है।",
    },
  },
  {
    id: "fert_mop",
    name: {
      en: "MOP - Muriate of Potash (60% K2O)",
      te: "ఎం.ఓ.పి - మ్యూరేట్ ఆఫ్ పొటాష్ (60% పొటాషియం)",
      hi: "एमओपी - म्यूरेट ऑफ पोटाश (60% पोटाश)",
    },
    brand: "IPL / Coromandel",
    category: "chemical",
    image: dapImg,
    price: 1650,
    unit: { en: "50 kg Bag", te: "50 కేజీల బస్తా", hi: "50 किलो बोरी" },
    originalPrice: 1900,
    isSubsidized: true,
    rating: 4.8,
    reviewsCount: 710,
    inStock: true,
    stockQty: 50,
    shop: {
      name: {
        en: "Sri Lakshmi Venkateshwara Agro Agencies",
        te: "శ్రీ లక్ష్మీ వెంకటేశ్వర అగ్రో ఏజెన్సీస్",
        hi: "श्री लक्ष्मी वेंकटेश्वर एग्रो एजेंसीज",
      },
      owner: { en: "K. Mohan Reddy", te: "కె. మోహన్ రెడ్డి", hi: "के. मोहन रेड्डी" },
      phone: "+91 98480 12345",
      location: { en: "Market Yard Road, Warangal", te: "మార్కెట్ యార్డ్ రోడ్, వరంగల్", hi: "मार्केट यार्ड रोड, वारंगल" },
      distanceKm: 2.3,
      rating: 4.8,
    },
    suitableCrops: ["cotton", "paddy", "chilli", "maize", "groundnut", "vegetables"],
    dosage: {
      en: "25–30 kg per acre split between basal dose and flowering/grain filling stage",
      te: "ఎకరాకు 25-30 కేజీలు; ఆఖరి దుక్కిలో సగం, పూత/గింజ కట్టే దశలో సగం",
      hi: "25-30 किलो प्रति एकड़; आधा बुवाई के समय और आधा फूल/दाने बनते समय",
    },
    steps: {
      en: [
        "Step 1: Apply 50% at basal stage during sowing and remaining 50% during boll development/grain filling.",
        "Step 2: Apply in furrows near root zone when soil has optimum moisture.",
        "Step 3: Cover with soil immediately after application.",
      ],
      te: [
        "దశ 1: 50% విత్తే సమయంలో, మిగతా 50% కాయ ఎదుగుదల లేదా గింజ కట్టే దశలో వేయండి.",
        "దశ 2: నేలలో తేమ ఉన్నప్పుడు వేర్ల దగ్గర సాలులో వేయండి.",
        "దశ 3: వేసిన వెంటనే మట్టితో కప్పండి.",
      ],
      hi: [
        "चरण 1: 50% बुवाई के समय और बाकी 50% फल/दाने बनते समय डालें।",
        "चरण 2: जड़ों के पास कतारों में नमी होने पर डालें।",
        "चरण 3: डालने के बाद मिट्टी से ढंक दें।",
      ],
    },
    precautions: {
      en: [
        "Avoid applying in dry cracked soil without irrigation.",
        "Keep away from direct heat and water splash.",
      ],
      te: [
        "తేమ లేని పొడి నేలలో వేయవద్దు.",
        "తేమ తగలకుండా భద్రపరచండి.",
      ],
      hi: [
        "सूखी मिट्टी में बिना सिंचाई के न डालें।",
        "नमी से बचाकर सुरक्षित रखें।",
      ],
    },
    benefits: {
      en: "Strengthens plant stems against lodging, increases grain weight, luster, and drought tolerance.",
      te: "మొక్క పడిపోకుండా కాండం బలాన్ని, గింజ బరువును మరియు కరువును తట్టుకునే శక్తిని పెంచుతుంది.",
      hi: "तने को मजबूत करता है, दाने का वजन व चमक बढ़ाता है और सूखा सहनशीलता देता है।",
    },
  },
  {
    id: "fert_neem_cake",
    name: {
      en: "Certified Organic Neem Cake Manure",
      te: "సర్టిఫైడ్ సేంద్రీయ వేపపిండి ఎరువు",
      hi: "प्रमाणित जैविक नीम खली खाद",
    },
    brand: "Annapurna Bio Farms",
    category: "organic",
    image: compostImg,
    price: 650,
    unit: { en: "50 kg Bag", te: "50 కేజీల బస్తా", hi: "50 किलो बैग" },
    originalPrice: 800,
    isSubsidized: false,
    rating: 4.9,
    reviewsCount: 620,
    inStock: true,
    stockQty: 75,
    shop: {
      name: {
        en: "Rythu Mitra Bio Fertilizers & Organic Store",
        te: "రైతు మిత్ర బయో ఫెర్టిలైజర్స్ & సేంద్రీయ స్టోర్",
        hi: "रायथु मित्रा बायो फर्टिलाइजर्स एवं जैविक स्टोर",
      },
      owner: { en: "V. Lingaiah", te: "వి. లింగయ్య", hi: "वी. लिंगैया" },
      phone: "+91 90142 88990",
      location: { en: "Hunter Road, Hanamkonda", te: "హంటర్ రోడ్, హనుమకొండ", hi: "हंटर रोड, हनमकोंडा" },
      distanceKm: 4.2,
      rating: 4.9,
    },
    suitableCrops: ["cotton", "paddy", "vegetables", "chilli", "groundnut", "chickpea"],
    dosage: {
      en: "100–150 kg per acre mixed with soil or FYM / Urea",
      te: "ఎకరాకు 100-150 కేజీలు మట్టి లేదా పశువుల ఎరువు / యూరియాతో కలిపి",
      hi: "100-150 किलो प्रति एकड़ मिट्टी या गोबर की खाद के साथ मिलाकर",
    },
    steps: {
      en: [
        "Step 1: Broadcast in field before sowing or mix 1 part neem cake with 5 parts urea.",
        "Step 2: Incorporate thoroughly into the root zone to suppress subterranean pests like white grubs and nematodes.",
        "Step 3: Acts as natural nitrification inhibitor to prolong fertilizer availability.",
      ],
      te: [
        "దశ 1: విత్తే ముందు పొలంలో చల్లండి లేదా 1 భాగం వేపపిండికి 5 భాగాలు యూరియా కలిపి వాడండి.",
        "దశ 2: వేరు పురుగులు, నెమటోడ్లను నివారించడానికి వేర్ల ప్రాంతంలో కలిసేలా చూడండి.",
        "దశ 3: యూరియా నత్రజని నెమ్మదిగా విడుదలయ్యేలా చేసి మొక్కకు ఎక్కువ కాలం అందిస్తుంది.",
      ],
      hi: [
        "चरण 1: बुवाई पूर्व खेत में डालें या 5 भाग यूरिया में 1 भाग नीम खली मिलाकर प्रयोग करें।",
        "चरण 2: दीमक, सफेद लट और निमेटोड को नष्ट करने के लिए जड़ों के पास मिलाएं।",
        "चरण 3: यह यूरिया को धीरे-धीरे घुलकर लंबे समय तक असरदार बनाता है।",
      ],
    },
    precautions: {
      en: [
        "Store in a dry ventilated shed away from rodents.",
        "Natural organic product with zero toxicity.",
      ],
      te: [
        "ఎలుకలు కొరకకుండా పొడి ప్రదేశంలో భద్రపరచండి.",
        "పూర్తిగా సురక్షితమైన సహజసిద్ధ ఎరువు.",
      ],
      hi: [
        "सूखे व हवादार स्थान पर रखें।",
        "100% सुरक्षित और विषमुक्त।",
      ],
    },
    benefits: {
      en: "Destroys soil nematodes, termites, and white grubs while enriching nitrogen and soil microbiome.",
      te: "నేలలోని నెమటోడ్లు, చెదపురుగులు మరియు తెల్ల పురుగులను నాశనం చేస్తుంది.",
      hi: "दीमक और सफेद सुंडी को नष्ट करता है तथा मिट्टी की उर्वरता बढ़ाता है।",
    },
  },
];
