/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import dairyCowImg from "../assets/images/dairy_cow_livestock_1791364195141.jpg";
import sheepGoatImg from "../assets/images/sheep_goat_herd_1791364210653.jpg";
import poultryImg from "../assets/images/poultry_farm_birds_1791364225237.jpg";
import vetImg from "../assets/images/veterinary_doctor_care_1791364239627.jpg";

export interface CattleListing {
  id: string;
  title: { en: string; te: string; hi: string };
  category: "cow" | "sheep" | "poultry";
  breed: { en: string; te: string; hi: string };
  age: { en: string; te: string; hi: string };
  milkYield?: { en: string; te: string; hi: string };
  price: number;
  image: string;
  sellerName: { en: string; te: string; hi: string } | string;
  sellerPhone: string;
  location: { en: string; te: string; hi: string };
  distanceKm: number;
  healthCertified: boolean;
  vaccinated: boolean;
  description: { en: string; te: string; hi: string };
}

export interface VetDoctor {
  id: string;
  name: { en: string; te: string; hi: string } | string;
  designation: { en: string; te: string; hi: string };
  clinicName: { en: string; te: string; hi: string };
  phone: string;
  location: { en: string; te: string; hi: string };
  distanceKm: number;
  timings: { en: string; te: string; hi: string };
  experience: { en: string; te: string; hi: string } | string;
  services: { en: string[]; te: string[]; hi: string[] };
  rating: number;
}

export interface BreedSuggestion {
  id: string;
  name: { en: string; te: string; hi: string };
  category: "cow" | "sheep" | "poultry";
  image: string;
  averageYield: { en: string; te: string; hi: string };
  estimatedCost: { en: string; te: string; hi: string };
  monthlyProfit: { en: string; te: string; hi: string };
  feedRequirement: { en: string; te: string; hi: string };
  subsidiesApplicable: { en: string; te: string; hi: string };
  keyHighlights: { en: string[]; te: string[]; hi: string[] };
}

export const VET_DOCTORS: VetDoctor[] = [
  {
    id: "vet_1",
    name: { en: "Dr. K. Sudhakar Rao, B.V.Sc & A.H.", te: "డాక్టర్ కె. సుధాకర్ రావు", hi: "डॉ. के. सुधाकर राव" },
    designation: { en: "Assistant Director & Senior Veterinary Surgeon", te: "సీనియర్ పశువైద్య నిపుణుడు", hi: "वरिष्ठ पशु चिकित्सक" },
    clinicName: { en: "Government Veterinary Polyclinic", te: "ప్రభుత్వ పశువైద్య పాలిక్లినిక్", hi: "शासकीय पशु चिकित्सालय" },
    phone: "+91 870 2425112",
    location: { en: "Hanamkonda Chowrasta, Warangal", te: "హనుమకొండ చౌరస్తా, వరంగల్", hi: "हनमकोंडा चौरास्ता, वारंगल" },
    distanceKm: 2.8,
    timings: { en: "Mon - Sat: 8:00 AM - 1:00 PM, 3:00 PM - 5:30 PM", te: "సోమ - శని: 8:00 AM - 1:00 PM, 3:00 PM - 5:30 PM", hi: "सोम - शनि: 8:00 AM - 1:00 PM, 3:00 PM - 5:30 PM" },
    experience: { en: "16 Years", te: "16 సంవత్సరాలు", hi: "16 वर्ष" },
    services: {
      en: ["Artificial Insemination (AI) with High-Pedigree Semen", "Emergency Calving & Surgery", "Vaccination (FMD, HS, BQ)", "Pregnancy Diagnosis & Deworming"],
      te: ["మేలుజాతి వీర్యంతో కృత్రిమ గర్భధారణ (AI)", "అత్యవసర ఈత & శస్త్రచికిత్స", "గాలికుంటు, జబ్బవాపు టీకాలు", "చూడి పరీక్ష & నట్టల నివారణ"],
      hi: ["उच्च नस्ल वीर्य से कृत्रिम गर्भाधान (AI)", "आपातकालीन प्रसव व सर्जरी", "खुरपका-मुंहपका (FMD) टीकाकरण", "गर्भ परीक्षण व कृमिनाशक दवा"],
    },
    rating: 4.9,
  },
  {
    id: "vet_2",
    name: { en: "Dr. M. Srilatha, M.V.Sc", te: "డాక్టర్ ఎం. శ్రీలత", hi: "डॉ. एम. श्रीलता" },
    designation: { en: "Veterinary Assistant Surgeon", te: "పశు సహాయ శస్త్రచికిత్స నిపుణురాలు", hi: "पशु सहायक शल्य चिकित्सक" },
    clinicName: { en: "Primary Veterinary Dispensary", te: "ప్రాథమిక పశువైద్యశాల", hi: "प्राथमिक पशु औषधालय" },
    phone: "+91 94403 77120",
    location: { en: "Kazipet Mandalam", te: "ఖాజీపేట మండలం", hi: "काजीपेट मंडल" },
    distanceKm: 4.1,
    timings: { en: "Daily: 9:00 AM - 2:00 PM (Emergency on-call 24x7)", te: "ప్రతిరోజు: 9:00 AM - 2:00 PM (అత్యవసర కాల్ అందుబాటులో)", hi: "प्रतिदिन: 9:00 AM - 2:00 PM (आपातकालीन कॉल 24x7)" },
    experience: { en: "11 Years", te: "11 సంవత్సరాలు", hi: "11 वर्ष" },
    services: {
      en: ["Livestock Health Checkups & Blood Smear Tests", "Mastitis (Madi Vapu) Rapid Detection & Treatment", "Goat & Sheep Peste des Petits Ruminants (PPR) Vaccine", "Poultry Disease Consultation"],
      te: ["రక్త నమూనా పరీక్షలు & సాధారణ తనిఖీ", "పొదుగు వాపు వ్యాధి తక్షణ చికిత్స", "గొర్రెలు, మేకల పీపీఆర్ టీకాలు", "నాటు కోళ్ల వ్యాధి నిర్ధారణ"],
      hi: ["रक्त जांच व स्वास्थ्य परीक्षण", "थनैल रोग (Mastitis) त्वरित उपचार", "बकरी व भेड़ पीपीआर (PPR) टीका", "मुर्गी रोग परामर्श"],
    },
    rating: 4.8,
  },
  {
    id: "vet_3",
    name: { en: "Dr. B. Ravinder, B.V.Sc", te: "డాక్టర్ బి. రవీందర్", hi: "डॉ. बी. रविंदर" },
    designation: { en: "Rural Mobile Veterinary Officer", te: "మొబైల్ పశువైద్యాధికారి", hi: "मोबाइल पशु चिकित्सा अधिकारी" },
    clinicName: { en: "Mobile Cattle Health Van (Govt of TS)", te: "మొబైల్ పశువైద్య వాహనం", hi: "मोबाइल पशु चिकित्सा वैन" },
    phone: "+91 90141 55678",
    location: { en: "Visits Village Panchayat Shed every Tuesday & Friday", te: "ప్రతి మంగళ, శుక్రవారాల్లో గ్రామ పంచాయతీ షెడ్డు వద్దకు వస్తుంది", hi: "प्रत्येक मंगलवार व शुक्रवार को ग्राम पंचायत शेड पर" },
    distanceKm: 1.5,
    timings: { en: "Tue & Fri: 9:30 AM - 1:30 PM", te: "మంగళ & శుక్ర: 9:30 AM - 1:30 PM", hi: "मंगल व शुक्र: 9:30 AM - 1:30 PM" },
    experience: { en: "8 Years", te: "8 సంవత్సరాలు", hi: "8 वर्ष" },
    services: {
      en: ["Doorstep Cattle Treatment & Wound Dressing", "Free Mineral Mixture & Calcium Tonic Distribution", "Livestock Insurance Health Tagging & Certification", "Deworming Syrups for Calves & Lambs"],
      te: ["పొలం వద్దకే వచ్చి చికిత్స & గాయాల కట్టు", "ఉచిత ఖనిజ లవణాలు & కాల్షియం పంపిణీ", "పశువుల బీమా హెల్త్ ట్యాగింగ్ సర్టిఫికేట్", "దూడలు, గొర్రెపిల్లలకు నట్టల మందులు"],
      hi: ["घर/खेत पर पशु उपचार व ड्रेसिंग", "मुफ्त खनिज मिश्रण व कैल्शियम वितरण", "पशु बीमा हेल्थ टैगिंग प्रमाण पत्र", "बछड़ों व मेमनों हेतु कृमिनाशक दवा"],
    },
    rating: 4.7,
  },
];

export const VACCINATION_SCHEDULE = [
  {
    disease: { en: "Foot and Mouth Disease (FMD / గాలికుంటు / खुरपका-मुंहपका)", te: "గాలికుంటు వ్యాధి (FMD)", hi: "खुरपका-मुंहपका रोग (FMD)" },
    target: { en: "Cattle, Buffalo, Sheep, Goat", te: "ఆవులు, గేదెలు, గొర్రెలు, మేకలు", hi: "गाय, भैंस, भेड़, बकरी" },
    timing: { en: "Twice a Year: Pre-Monsoon (May–June) & Post-Monsoon (Nov–Dec)", te: "సంవత్సరానికి 2 సార్లు: మే-జూన్ మరియు నవంబర్-డిసెంబర్", hi: "वर्ष में दो बार: मई-जून व नवंबर-दिसंबर" },
    cost: { en: "100% Free under National Animal Disease Control Programme", te: "కేంద్ర ప్రభుత్వ పథకం కింద 100% ఉచితం", hi: "राष्ट्रीय पशु रोग नियंत्रण कार्यक्रम के तहत 100% निःशुल्क" },
  },
  {
    disease: { en: "Hemorrhagic Septicemia (HS / గొంతువాపు / गलघोंटू)", te: "గొంతువాపు వ్యాధి (HS)", hi: "गलघोंटू रोग (HS)" },
    target: { en: "Cattle & Buffaloes", te: "ఆవులు మరియు గేదెలు", hi: "गाय और भैंस" },
    timing: { en: "Annually in May–June before rains begin", te: "వర్షాకాలం ముందు ప్రతి ఏటా మే-జూన్ లో", hi: "बारिश शुरू होने से पहले मई-जून में" },
    cost: { en: "Free at Village Veterinary Dispensary", te: "గ్రామ పశువైద్యశాలలో ఉచితం", hi: "ग्राम पशु औषधालय में निःशुल्क" },
  },
  {
    disease: { en: "PPR (Peste des Petits Ruminants / గొర్రెల ప్లేగు / भेड़ प्लेग)", te: "పీపీఆర్ - గొర్రెలు, మేకల ప్లేగు వ్యాధి", hi: "पीपीआर - भेड़ व बकरी प्लेग" },
    target: { en: "Sheep & Goats (Age 3 months+)", te: "3 నెలలు దాటిన గొర్రెలు మరియు మేకలు", hi: "3 माह से अधिक उम्र की भेड़ व बकरियां" },
    timing: { en: "Once every 3 years (Immunity lasts 36 months)", te: "ప్రతి 3 సంవత్సరాలకు ఒకసారి", hi: "हर 3 वर्ष में एक बार" },
    cost: { en: "Govt Subsidized (₹5 per animal)", te: "ప్రభుత్వ రాయితీ (ఒక్కో జీవానికి ₹5)", hi: "सरकारी अनुदान (₹5 प्रति पशु)" },
  },
  {
    disease: { en: "Ranikhet Disease / New Castle (కోళ్ల రాణీఖేత్ / रानीखेत रोग)", te: "కోళ్ల రాణీఖేత్ వ్యాధి (RD - F1 & Lasota)", hi: "मुर्गी रानीखेत रोग (F1 व लासोटा)" },
    target: { en: "Poultry & Country Chickens", te: "నాటు కోళ్లు మరియు పౌల్ట్రీ పక్షులు", hi: "देशी मुर्गियां व पोल्ट्री पक्षी" },
    timing: { en: "Day 5–7 (F1 eye drop) & Day 28 (Lasota booster)", te: "5-7 రోజులకు కంటి చుక్క & 28వ రోజున బూస్టర్", hi: "5-7 दिन पर आंख में बूंद व 28वें दिन बूस्टर" },
    cost: { en: "Nominal ₹1 per bird at KVK / Polyclinic", te: "ఒక్కో కోడికి ₹1 స్వల్ప నామమాత్ర రుసుము", hi: "मात्र ₹1 प्रति पक्षी" },
  },
];

export const CATTLE_LISTINGS: CattleListing[] = [
  {
    id: "ctl_gir_cow_1",
    title: { en: "High Milk Gir Dairy Cow (2nd Calving)", te: "అధిక పాల దిగుబడి గల గిర్ ఆవు (2వ ఈత)", hi: "उच्च दुग्ध गिर गाय (दूसरा ब्यात)" },
    category: "cow",
    breed: { en: "Pure Indigenous Gir Breed", te: "స్వచ్ఛమైన గిర్ దేశవాళీ జాతి", hi: "शुद्ध देशी गिर नस्ल" },
    age: { en: "4.5 Years", te: "4.5 సంవత్సరాలు", hi: "4.5 वर्ष" },
    milkYield: { en: "14 Liters / Day (A2 High Fat Milk)", te: "రోజుకు 14 లీటర్లు (A2 స్వచ్ఛమైన పాలు)", hi: "14 लीटर / दिन (A2 शुद्ध दूध)" },
    price: 68000,
    image: dairyCowImg,
    sellerName: { en: "B. Venkat Reddy", te: "బి. వెంకట్ రెడ్డి", hi: "बी. वेंकट रेड्डी" },
    sellerPhone: "+91 98481 23456",
    location: { en: "Narsampet, Warangal Rural", te: "నర్సంపేట, వరంగల్ గ్రామీణ", hi: "नरसमपेट, वारंगल ग्रामीण" },
    distanceKm: 6.2,
    healthCertified: true,
    vaccinated: true,
    description: {
      en: "Gentle nature, 2nd calving with 2-month-old healthy female calf. High disease resistance, feeds on dry/green grass and Azolla.",
      te: "శాంత స్వభావం, 2 నెలల ఆడ దూడతో ఉంది. రోగనిరోధక శక్తి ఎక్కువ, పచ్చిగడ్డి మరియు అజొల్లా తింటుంది.",
      hi: "शांत स्वभाव, 2 माह की बछिया साथ में। रोग प्रतिरोधक क्षमता अधिक, सूखा-हरा चारा खाती है।",
    },
  },
  {
    id: "ctl_murrah_buff_2",
    title: { en: "Murrah Buffalo (Prime Dairy Grade)", te: "ముర్రా జాతి పాడి గేదె (మొదటి ఈత)", hi: "मुर्राह नस्ल दुधारू भैंस (पहला ब्यात)" },
    category: "cow",
    breed: { en: "Certified Murrah Buffalo", te: "ధృవీకరించిన ముర్రా గేదె", hi: "प्रमाणित मुर्राह भैंस" },
    age: { en: "3.8 Years", te: "3.8 సంవత్సరాలు", hi: "3.8 वर्ष" },
    milkYield: { en: "16 Liters / Day (7.8% Fat Content)", te: "రోజుకు 16 లీటర్లు (7.8% వెన్న శాతం)", hi: "16 लीटर / दिन (7.8% फैट)" },
    price: 92000,
    image: dairyCowImg,
    sellerName: { en: "S. Thirupathi", te: "ఎస్. తిరుపతి", hi: "एस. तिरुपति" },
    sellerPhone: "+91 94402 88910",
    location: { en: "Station Ghanpur", te: "స్టేషన్ ఘన్‌పూర్", hi: "स्टेशन घनपुर" },
    distanceKm: 14.5,
    healthCertified: true,
    vaccinated: true,
    description: {
      en: "First calving Murrah, jet black color, curled horns. Excellent fat percentage ideal for dairy collection centers and sweets.",
      te: "మొదటి ఈత ముర్రా గేదె, నల్లటి మేని ఛాయ, కొమ్ములు తిరిగినవి. డెయిరీలకు మరియు కోవా తయారీకి అత్యధిక వెన్న శాతం ఇస్తుంది.",
      hi: "पहले ब्यात की मुर्राह, गहरा काला रंग, मुड़े सींग। डेयरी सेंटर हेतु 7.8% उच्च फैट युक्त दूध।",
    },
  },
  {
    id: "ctl_sheep_unit_3",
    title: { en: "Nellore Brown Sheep Unit (10 Ewes + 1 Ram)", te: "నెల్లూరు బ్రౌన్ గొర్రెల యూనిట్ (10 ఆడ + 1 పొట్టేలు)", hi: "नेल्लोर ब्राउन भेड़ यूनिट (10 मादा + 1 नर)" },
    category: "sheep",
    breed: { en: "Nellore Brown (Meat Breed)", te: "నెల్లూరు బ్రౌన్ (మాంసం జాతి)", hi: "नेल्लोर ब्राउन (मांस नस्ल)" },
    age: { en: "12–14 Months", te: "12-14 నెలలు", hi: "12-14 महीने" },
    price: 85000,
    image: sheepGoatImg,
    sellerName: { en: "G. Ramulu Kuruma", te: "జి. రాములు కురుమ", hi: "जी. रामुलु कुरुमा" },
    sellerPhone: "+91 90145 99312",
    location: { en: "Parkal, Warangal", te: "పరకాల, వరంగల్", hi: "परकाल, वारंगल" },
    distanceKm: 9.8,
    healthCertified: true,
    vaccinated: true,
    description: {
      en: "Healthy, active, dewormed and PPR vaccinated. Fast weight gain (reaches 35-40 kg in 10 months). Ideal for semi-intensive grazing.",
      te: "ఆరోగ్యవంతమైన జీవాలు, పీపీఆర్ టీకాలు వేయబడినవి. వేగంగా బరువు పెరుగుతాయి (10 నెలల్లో 35-40 కేజీలు).",
      hi: "स्वस्थ, फुर्तीली, पीपीआर टीकाकरण पूर्ण। तेजी से वजन बढ़ता है (10 माह में 35-40 किग्रा)।",
    },
  },
  {
    id: "ctl_poultry_batch_4",
    title: { en: "Pure Aseel & Kadaknath Country Chickens (Batch of 50)", te: "స్వచ్ఛమైన అసీల్ & కడక్‌నాథ్ నాటు కోళ్లు (50 పక్షుల బ్యాచ్)", hi: "शुद्ध असील व कड़कनाथ देशी मुर्गियां (50 का बैच)" },
    category: "poultry",
    breed: { en: "Aseel Cross & Pure Kadaknath", te: "అసీల్ క్రాస్ & స్వచ్ఛమైన కడక్‌నాథ్", hi: "असील क्रॉस व शुद्ध कड़कनाथ" },
    age: { en: "3 Months (Dewormed & RD Vaccinated)", te: "3 నెలల వయస్సు (టీకాలు వేయబడినవి)", hi: "3 माह (टीकाकरण पूर्ण)" },
    price: 18500,
    image: poultryImg,
    sellerName: { en: "P. Rajeshwari (Women SHG Farmer)", te: "పి. రాజేశ్వరి (మహిళా రైతు సంఘం)", hi: "पी. राजेश्वरी (महिला स्वयं सहायता समूह)" },
    sellerPhone: "+91 99890 44210",
    location: { en: "Dharmasagar, Hanamkonda", te: "ధర్మసాగర్, హనుమకొండ", hi: "धर्मसागर, हनमकोंडा" },
    distanceKm: 8.4,
    healthCertified: true,
    vaccinated: true,
    description: {
      en: "Organically backyard raised with kitchen greens and broken grain. High survival rate, premium market demand for eggs and meat.",
      te: "సహజ పద్ధతిలో పెంచిన నాటు కోళ్లు. గుడ్లు మరియు మాంసానికి మార్కెట్లో అధిక డిమాండ్ మరియు మంచి ధర.",
      hi: "प्राकृतिक रूप से घर के पीछे पाली गई मुर्गियां। देशी अंडे और मांस हेतु बाजार में भारी मांग।",
    },
  },
];

export const BREED_SUGGESTIONS: BreedSuggestion[] = [
  {
    id: "sug_gir",
    name: { en: "Gir Indigenous Cow (గుజరాత్ గిర్ ఆవు / गिर देशी गाय)", te: "గిర్ దేశవాళీ పాడి ఆవు", hi: "गिर देशी दुधारू गाय" },
    category: "cow",
    image: dairyCowImg,
    averageYield: { en: "12–18 Liters / Day (A2 Premium Milk)", te: "రోజుకు 12-18 లీటర్లు (A2 పాలు)", hi: "12-18 लीटर / दिन (A2 दूध)" },
    estimatedCost: { en: "₹55,000 – ₹80,000 per milch cow", te: "ఆవుకు ₹55,000 నుండి ₹80,000", hi: "₹55,000 से ₹80,000 प्रति गाय" },
    monthlyProfit: { en: "₹18,000 – ₹26,000 net profit per cow", te: "నెలకు ₹18,000 నుండి ₹26,000 నికర లాభం", hi: "₹18,000 से ₹26,000 मासिक शुद्ध लाभ" },
    feedRequirement: { en: "25–30 kg green fodder (Napier) + 5 kg dry straw + 3 kg cattle feed", te: "25-30 కేజీల పచ్చిగడ్డి + 5 కేజీల ఎండుగడ్డి + 3 కేజీల దాణా", hi: "25-30 किलो हरा चारा + 5 किलो सूखा चारा + 3 किलो दाना" },
    subsidiesApplicable: { en: "NABARD DEDS: 25% (General) / 33.3% (SC/ST/Women) Subsidy", te: "నాబార్డ్ డెయిరీ స్కీమ్: 25% నుండి 33.3% సబ్సిడీ", hi: "नाबार्ड डेयरी योजना: 25% से 33.3% सब्सिडी" },
    keyHighlights: {
      en: ["Extreme climate & heat tolerance up to 48°C", "High resistance to ticks and tropical diseases", "Premium A2 milk sells at ₹60–₹80 per liter in towns"],
      te: ["ఎండ వేడిమిని తట్టుకునే అద్భుతమైన సామర్థ్యం", "చీడపీడలు, రోగాలను సమర్థవంతంగా తట్టుకుంటుంది", "A2 పాలకు మార్కెట్లో లీటరుకు ₹60 నుండి ₹80 వరకు గిరాకీ"],
      hi: ["48°C तक तेज गर्मी सहन करने की क्षमता", "बीमारियों व परजीवियों के प्रति प्राकृतिक प्रतिरोधक", "A2 दूध शहरों में ₹60 से ₹80 प्रति लीटर बिकता है"],
    },
  },
  {
    id: "sug_murrah",
    name: { en: "Murrah Buffalo (ముర్రా జాతి గేదె / मुर्राह भैंस)", te: "ముర్రా మేలుజాతి పాడి గేదె", hi: "मुर्राह उन्नत दुधारू भैंस" },
    category: "cow",
    image: dairyCowImg,
    averageYield: { en: "14–20 Liters / Day (7.5%–8.5% High Fat)", te: "రోజుకు 14-20 లీటర్లు (అధిక వెన్న శాతం)", hi: "14-20 लीटर / दिन (7.5-8.5% फैट)" },
    estimatedCost: { en: "₹75,000 – ₹1,10,000", te: "₹75,000 నుండి ₹1,10,000 వరకు", hi: "₹75,000 से ₹1,10,000" },
    monthlyProfit: { en: "₹22,000 – ₹32,000 net profit", te: "నెలకు ₹22,000 నుండి ₹32,000 లాభం", hi: "₹22,000 से ₹32,000 शुद्ध मुनाफा" },
    feedRequirement: { en: "35 kg green fodder + 8 kg dry straw + 4 kg concentrate mix", te: "35 కేజీల పచ్చిగడ్డి + 8 కేజీల ఎండుగడ్డి + 4 కేజీల దాణా", hi: "35 किलो हरा चारा + 8 किलो सूखा चारा + 4 किलो दाना" },
    subsidiesApplicable: { en: "Animal Husbandry KCC Loan at 4% Interest up to ₹1.60 Lakh", te: "పశు కిసాన్ క్రెడిట్ కార్డ్ ద్వారా 4% వడ్డీకే ₹1.60 లక్షల వరకు రుణం", hi: "पशु केसीसी ऋण 4% ब्याज पर ₹1.60 लाख तक बिना गारंटी" },
    keyHighlights: {
      en: ["The 'Black Gold' of Indian dairy industry", "Highest commercial milk fat content yielding top rate at dairies", "Consistent long lactation period of 300+ days"],
      te: ["భారతీయ డెయిరీ పరిశ్రమలో 'నల్ల బంగారం' వంటిది", "అత్యధిక వెన్న శాతం వల్ల పాల డైరీలలో రికార్డు ధర లభిస్తుంది", "300 రోజులకు పైగా నిరంతర పాల దిగుబడి"],
      hi: ["भारतीय डेयरी उद्योग का 'काला सोना'", "सर्वाधिक फैट प्रतिशत जिससे डेयरी सेंटर पर सबसे अधिक रेट मिलता है", "300+ दिनों का लंबा दुग्धकाल"],
    },
  },
  {
    id: "sug_sheep",
    name: { en: "Nellore Brown Sheep Herd (నెల్లూరు గొర్రెలు / नेल्लोर भेड़)", te: "నెల్లూరు బ్రౌన్ మేలైన గొర్రెలు", hi: "नेल्लोर ब्राउन उन्नत भेड़" },
    category: "sheep",
    image: sheepGoatImg,
    averageYield: { en: "Fast live weight of 38–42 kg in 10 months", te: "10 నెలల్లో 38-42 కేజీల శరీర బరువు", hi: "10 माह में 38-42 किग्रा वजन" },
    estimatedCost: { en: "₹80,000 – ₹1,00,000 for (20 Ewes + 1 Ram unit)", te: "20+1 యూనిట్‌కు ₹80,000 నుండి ₹1,00,000", hi: "20+1 यूनिट हेतु ₹80,000 से ₹1,00,000" },
    monthlyProfit: { en: "₹1,20,000 – ₹1,60,000 annual lamb crop value", te: "ఏటా పిల్లల అమ్మకం ద్వారా ₹1.20 నుండి ₹1.60 లక్షల రాబడి", hi: "सालाना मेमनों से ₹1.20 से ₹1.60 लाख आमदनी" },
    feedRequirement: { en: "Open grazing on field bunds + 150g grain feed during flushing", te: "చేల గట్లు, బీడు భూముల్లో మేత + రోజుకు 150 గ్రాముల దాణా", hi: "खेत की मेड़ों पर चराई + 150 ग्राम दाना" },
    subsidiesApplicable: { en: "Telangana Sheep Distribution Scheme (75% Govt Subsidy)", te: "తెలంగాణ గొర్రెల పంపిణీ పథకం (75% ప్రభుత్వ సబ్సిడీ)", hi: "राष्ट्रीय पशुधन मिशन (NLM): 50% पूंजीगत सब्सिडी" },
    keyHighlights: {
      en: ["Low initial investment, thrives on crop residues and pasture", "Twinning ability and high drought resilience", "Mutton demand is consistently peak in regional markets"],
      te: ["తక్కువ పెట్టుబడి, పంట వ్యర్థాలు మరియు గడ్డి తిని బతుకుతాయి", "కరువు పరిస్థితులను సమర్థవంతంగా తట్టుకుంటాయి", "మార్కెట్లో మాంసానికి ఎల్లప్పుడూ స్థిరమైన గిరాకీ"],
      hi: ["कम लागत, फसल अवशेषों व चराई पर आसानी से पालन", "सूखा सहनशीलता और तेजी से वृद्धि", "मटन बाजार में हमेशा उच्च मांग व नकद बिक्री"],
    },
  },
  {
    id: "sug_poultry",
    name: { en: "Backyard Aseel / Kadaknath (నాటు కోళ్ల పెంపకం / देशी मुर्गी)", te: "అసీల్ & కడక్‌నాథ్ నాటు కోళ్ల పెంపకం", hi: "असील व कड़कनाथ देशी मुर्गी पालन" },
    category: "poultry",
    image: poultryImg,
    averageYield: { en: "140–160 brown country eggs/year + ₹350–₹500/kg meat", te: "సంవత్సరానికి 140-160 గుడ్లు + కిలోకు ₹350-₹500 ధర", hi: "140-160 देशी अंडे/वर्ष + ₹350-₹500/किग्रा मांस" },
    estimatedCost: { en: "₹15,000 – ₹25,000 for starter 100 chicks + brooder", te: "100 పిల్లలు + షెడ్డుకు ₹15,000 నుండి ₹25,000", hi: "100 चूजों हेतु ₹15,000 से ₹25,000" },
    monthlyProfit: { en: "₹8,000 – ₹14,000 recurring monthly income", te: "నెలకు ₹8,000 నుండి ₹14,000 వరకు అదనపు ఆదాయం", hi: "₹8,000 से ₹14,000 मासिक अतिरिक्त आय" },
    feedRequirement: { en: "Broken maize, kitchen scraps, insects, Azolla, leafy greens", te: "మొక్కజొన్న నూకలు, అజొల్లా, వంటింటి వ్యర్థాలు, పురుగులు", hi: "दर्रा मक्का, रसोई अवशेष, अजोला, हरी पत्तियां" },
    subsidiesApplicable: { en: "National Livestock Mission (NLM) Rural Backyard Poultry Subsidy", te: "జాతీయ పశుసంవర్ధక మిషన్ గ్రామీణ పౌల్ట్రీ సబ్సిడీ", hi: "राष्ट्रीय पशुधन मिशन (NLM) ग्रामीण पोल्ट्री सब्सिडी" },
    keyHighlights: {
      en: ["Can be managed easily by women and elders alongside farming", "Country eggs sell at ₹12–₹15 each (3x broiler egg price)", "Zero synthetic feed cost with free-range scavenging"],
      te: ["మహిళలు, వృద్ధులు వ్యవసాయంతో పాటు సులభంగా నిర్వహించవచ్చు", "నాటు గుడ్డు ఒక్కోటి ₹12 నుండి ₹15 వరకు పలుకుతుంది", "సహజ పద్ధతిలో ఆహారం వెతుక్కుని తింటాయి కాబట్టి ఖర్చు తక్కువ"],
      hi: ["महिलाएं व बुजुर्ग खेती के साथ आसानी से संभाल सकते हैं", "देशी अंडा ₹12 से ₹15 प्रति नग बिकता है", "घरेलू चीजों पर पलने से दाने का खर्च नगण्य"],
    },
  },
];

export const LIVESTOCK_SCHEMES = [
  {
    id: "sch_nlm",
    title: { en: "National Livestock Mission (NLM) - 50% Capital Subsidy", te: "నేషనల్ లైవ్‌స్టాక్ మిషన్ (NLM) - 50% మూలధన సబ్సిడీ", hi: "राष्ट्रीय पशुधन मिशन (NLM) - 50% पूंजीगत सब्सिडी" },
    benefit: { en: "50% direct capital subsidy up to ₹25 Lakhs for sheep/goat units and ₹50 Lakhs for fodder/poultry", te: "గొర్రెలు, మేకల పెంపకానికి ₹25 లక్షల వరకు మరియు పౌల్ట్రీకి ₹50 లక్షల వరకు 50% సబ్సిడీ", hi: "भेड़/बकरी हेतु ₹25 लाख व पोल्ट्री हेतु ₹50 लाख तक 50% प्रत्यक्ष सब्सिडी" },
    subsidyRate: "50% Capital Subsidy",
    officialPortal: "https://nlm.udyamimitra.in",
  },
  {
    id: "sch_pashu_kcc",
    title: { en: "Pashu Kisan Credit Card (Animal Husbandry KCC)", te: "పశు కిసాన్ క్రెడిట్ కార్డ్ (పశుసంవర్ధక KCC)", hi: "पशु किसान क्रेडिट कार्ड (पशुपालन KCC)" },
    benefit: { en: "Up to ₹1.60 Lakh loan without collateral security at concessional 4% interest rate for purchase of feed, medicine & maintenance", te: "ఎలాంటి పూచీకత్తు లేకుండా 4% రాయితీ వడ్డీకే ₹1.60 లక్షల వరకు పశువుల పోషణ రుణం", hi: "बिना किसी गारंटी 4% रियायती ब्याज पर ₹1.60 लाख तक चारा व दवा हेतु ऋण" },
    subsidyRate: "4% Subsidized Interest",
    officialPortal: "https://myscheme.gov.in/schemes/kcc",
  },
  {
    id: "sch_deds",
    title: { en: "NABARD Dairy Entrepreneurship Scheme (DEDS)", te: "నాబార్డ్ డెయిరీ ఎంటర్‌ప్రెన్యూర్‌షిప్ స్కీమ్ (DEDS)", hi: "नाबार्ड डेयरी उद्यमिता विकास योजना (DEDS)" },
    benefit: { en: "Back-ended capital subsidy of 25% (General) and 33.33% (SC/ST/Women) on bank loans for purchase of 2 to 10 crossbred/indigenous cows or buffaloes", te: "2 నుండి 10 పాడి ఆవులు లేదా గేదెల కొనుగోలుపై 25% నుండి 33.33% బ్యాంక్ లోన్ సబ్సిడీ", hi: "2 से 10 दुधारू गाय/भैंस खरीदने पर 25% से 33.33% तक बैंक ऋण सब्सिडी" },
    subsidyRate: "25% - 33.3% Capital Subsidy",
    officialPortal: "https://www.nabard.org",
  },
];
