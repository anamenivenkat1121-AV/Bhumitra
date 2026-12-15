import { Tractor, Wrench, Sprout, FlaskConical, Wheat, Zap, Waves, Activity } from "lucide-react";
import mahindraTractorImg from "./assets/images/mahindra_tractor_1789637347212.jpg";
import rotavatorImg from "./assets/images/tractor_rotavator_1789637365277.jpg";
import powerTillerImg from "./assets/images/power_tiller_1789637387340.jpg";
import seedDrillImg from "./assets/images/seed_drill_1789637580920.jpg";
import boomSprayerImg from "./assets/images/boom_sprayer_1789637604482.jpg";
import combineHarvesterImg from "./assets/images/combine_harvester_1789637324427.jpg";
import springCultivatorImg from "./assets/images/spring_cultivator_1789637621679.jpg";
import swarajTractorImg from "./assets/images/swaraj_tractor_1789637640436.jpg";
import borewellMotorImg from "./assets/images/borewell_motor_pump_1791898590644.jpg";
import wellWaterMotorImg from "./assets/images/well_water_motor_1791898642562.jpg";
import dieselEnginePumpImg from "./assets/images/diesel_engine_pump_1791898669870.jpg";
import farmSolarMotorImg from "./assets/images/farm_solar_motor_1791898694799.jpg";
import leafPestSampleImg from "./assets/images/leaf_pest_sample_1794944585567.jpg";
import apmcMandiYardImg from "./assets/images/apmc_mandi_yard_1794944586397.jpg";
import farmerEmblemImg from "./assets/images/bhumitra_farmer_emblem_1792057543549.jpg";
import farmHeroLogoImg from "./assets/images/bhumitra_farmers_crop_logo_1792057543251.jpg";

export const C = {
  primary: "#143D2B",
  primary2: "#0E2B1E",
  leaf: "#2E6F4E",
  leafLight: "#E6F2EA",
  accent: "#C86D14",
  accentLight: "#FDF0DF",
  paper: "#F5F3EC",
  card: "#FFFFFF",
  ink: "#18221B",
  inkSoft: "#566358",
  border: "#E2DFD5",
  danger: "#B91C1C",
  dangerLight: "#FEE2E2",
  success: "#15803D",
  successLight: "#DCFCE7",
  sky: "#F0EEE6",
};

export const shadow = "0 1px 3px rgba(20, 61, 43, 0.06), 0 4px 12px rgba(20, 61, 43, 0.04)";

export const EQUIPMENT = [
  { id: "eq1", cat: "Tractor", icon: Tractor,
    name: { en: "Mahindra 575 DI Tractor", te: "మహీంద్రా 575 DI ట్రాక్టర్", hi: "महिंद्रा 575 डीआई ट्रैक्टर" },
    brand: { en: "Mahindra", te: "మహీంద్రా", hi: "महिंद्रा" },
    power: { en: "45 HP", te: "45 హెచ్‌పీ", hi: "45 एचपी" },
    owner: { en: "Srinivas Reddy", te: "శ్రీనివాస్ రెడ్డి", hi: "श्रीनिवास रेड्डी" },
    ownerPhone: "+91 90140 22315",
    location: { en: "Warangal Rural", te: "వరంగల్ గ్రామీణ", hi: "वारंगल ग्रामीण" },
    distance: 2.4, priceHour: 550, priceDay: 3800, rating: 4.7, reviews: 132, driver: true, deposit: 1000, color: C.leaf,
    image: mahindraTractorImg,
    specs: { en: ["45 HP diesel engine", "4WD available", "Attachments: plough, trailer"], te: ["45 HP డీజిల్ ఇంజిన్", "4WD అందుబాటులో ఉంది", "అనుబంధాలు: నాగలి, ట్రైలర్"], hi: ["45 HP डीज़ल इंजन", "4WD उपलब्ध", "अटैचमेंट: हल, ट्रेलर"] } },
  { id: "eq2", cat: "Rotavator", icon: Wrench,
    name: { en: "Shaktiman Rotavator RY-6", te: "శక్తిమాన్ రోటావటర్ RY-6", hi: "शक्तिमान रोटावेटर RY-6" },
    brand: { en: "Shaktiman", te: "శక్తిమాన్", hi: "शक्तिमान" },
    power: { en: "6 ft", te: "6 అడుగులు", hi: "6 फीट" },
    owner: { en: "Lakshmi Farm Equipments", te: "లక్ష్మి ఫార్మ్ ఎక్విప్‌మెంట్స్", hi: "लक्ष्मी फार्म इक्विपमेंट्स" },
    ownerPhone: "+91 90144 87762",
    location: { en: "Hanamkonda", te: "హనుమకొండ", hi: "हनमकोंडा" },
    distance: 3.1, priceHour: 420, priceDay: 2600, rating: 4.5, reviews: 58, driver: true, deposit: 800, color: C.accent,
    image: rotavatorImg,
    specs: { en: ["6 feet working width", "42 blades", "Suitable for all soil types"], te: ["6 అడుగుల పని వెడల్పు", "42 బ్లేడ్‌లు", "అన్ని నేల రకాలకు సరిపోతుంది"], hi: ["6 फ़ीट कार्य चौड़ाई", "42 ब्लेड", "सभी प्रकार की मिट्टी के लिए उपयुक्त"] } },
  { id: "eq3", cat: "Power Tiller", icon: Wrench,
    name: { en: "VST Shakti Power Tiller", te: "వీఎస్టీ శక్తి పవర్ టిల్లర్", hi: "वीएसटी शक्ति पावर टिलर" },
    brand: { en: "VST", te: "వీఎస్టీ", hi: "वीएसटी" },
    power: { en: "13 HP", te: "13 హెచ్‌పీ", hi: "13 एचपी" },
    owner: { en: "Ramulu Naik", te: "రాములు నాయక్", hi: "रामुलु नायक" },
    ownerPhone: "+91 90145 33921",
    location: { en: "Kazipet", te: "ఖాజీపేట", hi: "काजीपेट" },
    distance: 5.6, priceHour: 300, priceDay: 1900, rating: 4.3, reviews: 41, driver: false, deposit: 500, color: C.leaf,
    image: powerTillerImg,
    specs: { en: ["13 HP diesel", "Ideal for small plots", "Easy to operate"], te: ["13 HP డీజిల్", "చిన్న పొలాలకు అనువైనది", "సులభంగా నడపవచ్చు"], hi: ["13 HP डीज़ल", "छोटे खेतों के लिए उपयुक्त", "चलाने में आसान"] } },
  { id: "eq4", cat: "Seed Drill", icon: Sprout,
    name: { en: "Kartar Seed cum Fert Drill", te: "కర్తార్ విత్తనం & ఎరువు డ్రిల్", hi: "करतार बीज एवं खाद ड्रिल" },
    brand: { en: "Kartar", te: "కర్తార్", hi: "करतार" },
    power: { en: "9 tyne", te: "9 టైన్లు", hi: "9 टाइन" },
    owner: { en: "Warangal Agro Services", te: "వరంగల్ ఆగ్రో సర్వీసెస్", hi: "वारंगल एग्रो सर्विसेज" },
    ownerPhone: "+91 90146 10087",
    location: { en: "Hasanparthy", te: "హసన్‌పర్తి", hi: "हसनपर्ति" },
    distance: 4.0, priceHour: 350, priceDay: 2200, rating: 4.6, reviews: 27, driver: true, deposit: 600, color: C.accent,
    image: seedDrillImg,
    specs: { en: ["9 tyne configuration", "Seed + fertilizer combo box", "Adjustable row spacing"], te: ["9 టైన్ల అమరిక", "విత్తనం + ఎరువు కాంబో బాక్స్", "వరుసల మధ్య దూరం సర్దుబాటు చేయవచ్చు"], hi: ["9 टाइन संरचना", "बीज + खाद कॉम्बो बॉक्स", "पंक्ति की दूरी समायोज्य"] } },
  { id: "eq5", cat: "Sprayer", icon: FlaskConical,
    name: { en: "Boom Sprayer 400L", te: "బూమ్ స్ప్రేయర్ 400L", hi: "बूम स्प्रेयर 400L" },
    brand: { en: "Aspee", te: "ఆస్పీ", hi: "आस्पी" },
    power: { en: "400 L tank", te: "400 లీటర్ల ట్యాంక్", hi: "400 लीटर टैंक" },
    owner: { en: "Green Field Rentals", te: "గ్రీన్ ఫీల్డ్ రెంటల్స్", hi: "ग्रीन फील्ड रेंटल्स" },
    ownerPhone: "+91 90147 55210",
    location: { en: "Warangal Rural", te: "వరంగల్ గ్రామీణ", hi: "वारंगल ग्रामीण" },
    distance: 1.8, priceHour: 250, priceDay: 1500, rating: 4.4, reviews: 33, driver: false, deposit: 400, color: C.leaf,
    image: boomSprayerImg,
    specs: { en: ["400 litre tank", "12 metre boom width", "Tractor mounted"], te: ["400 లీటర్ల ట్యాంక్", "12 మీటర్ల బూమ్ వెడల్పు", "ట్రాక్టర్‌కు అమర్చబడినది"], hi: ["400 लीटर टैंक", "12 मीटर बूम चौड़ाई", "ट्रैक्टर पर लगा हुआ"] } },
  { id: "eq6", cat: "Harvester", icon: Wheat,
    name: { en: "Preet 987 Combine Harvester", te: "ప్రీత్ 987 కంబైన్ హార్వెస్టర్", hi: "प्रीत 987 कंबाइन हार्वेस्टर" },
    brand: { en: "Preet", te: "ప్రీత్", hi: "प्रीत" },
    power: { en: "90 HP", te: "90 హెచ్‌పీ", hi: "90 एचपी" },
    owner: { en: "Telangana Harvest Co.", te: "తెలంగాణ హార్వెస్ట్ కో.", hi: "तेलंगाना हार्वेस्ट कंपनी" },
    ownerPhone: "+91 90148 90034",
    location: { en: "Jangaon", te: "జనగామ", hi: "जनगाँव" },
    distance: 12.3, priceHour: 1800, priceDay: 12000, rating: 4.8, reviews: 76, driver: true, deposit: 3000, color: C.accent,
    image: combineHarvesterImg,
    specs: { en: ["90 HP engine", "Cutter bar width 14 ft", "Grain tank 2100 L"], te: ["90 HP ఇంజిన్", "కట్టర్ బార్ వెడల్పు 14 అడుగులు", "ధాన్యం ట్యాంక్ 2100 లీటర్లు"], hi: ["90 HP इंजन", "कटर बार चौड़ाई 14 फ़ीट", "अनाज टैंक 2100 लीटर"] } },
  { id: "eq7", cat: "Cultivator", icon: Wrench,
    name: { en: "9-Tyne Spring Cultivator", te: "9-టైన్ స్ప్రింగ్ కల్టివేటర్", hi: "9-टाइन स्प्रिंग कल्टीवेटर" },
    brand: { en: "Fieldking", te: "ఫీల్డ్‌కింగ్", hi: "फील्डकिंग" },
    power: { en: "9 tyne", te: "9 టైన్లు", hi: "9 टाइन" },
    owner: { en: "Ramulu Naik", te: "రాములు నాయక్", hi: "रामुलु नायक" },
    ownerPhone: "+91 90145 33921",
    location: { en: "Kazipet", te: "ఖాజీపేట", hi: "काजीपेट" },
    distance: 5.6, priceHour: 280, priceDay: 1700, rating: 4.2, reviews: 19, driver: false, deposit: 400, color: C.leaf,
    image: springCultivatorImg,
    specs: { en: ["9 spring loaded tynes", "Suitable for seedbed prep", "Light and heavy soil"], te: ["9 స్ప్రింగ్ లోడెడ్ టైన్‌లు", "విత్తన మడి తయారీకి అనువైనది", "తేలికపాటి మరియు బరువైన నేలలకు"], hi: ["9 स्प्रिंग लोडेड टाइन", "बीज क्यारी तैयारी के लिए उपयुक्त", "हल्की और भारी मिट्टी दोनों के लिए"] } },
  { id: "eq8", cat: "Tractor", icon: Tractor,
    name: { en: "Swaraj 744 FE", te: "స్వరాజ్ 744 FE ట్రాక్టర్", hi: "स्वराज 744 एफई ट्रैक्टर" },
    brand: { en: "Swaraj", te: "స్వరాజ్", hi: "स्वराज" },
    power: { en: "48 HP", te: "48 హెచ్‌పీ", hi: "48 एचपी" },
    owner: { en: "Lakshmi Farm Equipments", te: "లక్ష్మి ఫార్మ్ ఎక్విప్‌మెంట్స్", hi: "लक्ष्मी फार्म इक्विपमेंट्स" },
    ownerPhone: "+91 90144 87762",
    location: { en: "Hanamkonda", te: "హనుమకొండ", hi: "हनमकोंडा" },
    distance: 3.1, priceHour: 600, priceDay: 4100, rating: 4.6, reviews: 94, driver: true, deposit: 1000, color: C.accent,
    image: swarajTractorImg,
    specs: { en: ["48 HP diesel engine", "Oil immersed brakes", "Attachments available"], te: ["48 HP డీజిల్ ఇంజిన్", "ఆయిల్ ఇమ్మర్స్డ్ బ్రేక్‌లు", "అనుబంధాలు అందుబాటులో ఉన్నాయి"], hi: ["48 HP डीज़ल इंजन", "ऑयल इमर्स्ड ब्रेक", "अटैचमेंट उपलब्ध"] } },
];

export const EQUIPMENT_CATEGORIES = [
  { value: "All", key: "eqcat_all" },
  { value: "Tractor", key: "eqcat_tractor" },
  { value: "Rotavator", key: "eqcat_rotavator" },
  { value: "Power Tiller", key: "eqcat_powertiller" },
  { value: "Seed Drill", key: "eqcat_seeddrill" },
  { value: "Sprayer", key: "eqcat_sprayer" },
  { value: "Harvester", key: "eqcat_harvester" },
  { value: "Cultivator", key: "eqcat_cultivator" },
];

export const TOOL_CATEGORIES = [
  { value: "All", key: "toolcat_all" },
  { value: "Bore Motor", key: "toolcat_boremotor" },
  { value: "Well Motor", key: "toolcat_wellmotor" },
  { value: "Diesel Pump", key: "toolcat_dieselpump" },
  { value: "Solar Motor", key: "toolcat_solarmotor" },
  { value: "Spraying Machine", key: "toolcat_sprayingmachine" },
  { value: "Grass Cutter", key: "toolcat_grasscutter" },
];

export const TOOLS_RENTAL = [
  {
    id: "tool1",
    cat: "Bore Motor",
    name: {
      en: "Texmo 7.5 HP Submersible Bore Motor & Starter Panel",
      te: "టెక్స్‌మో 7.5 HP సబ్‌మెర్సిబుల్ బోర్ మోటార్ & స్టార్టర్ ప్యానెల్",
      hi: "टेक्समो 7.5 एचपी सबमर्सिबल बोर मोटर एवं स्टार्टर पैनल",
    },
    brand: { en: "Texmo Aqua", te: "టెక్స్‌మో ఆక్వా", hi: "टेक्समो एक्वा" },
    power: { en: "7.5 HP / 3-Phase", te: "7.5 HP / 3-ఫేస్", hi: "7.5 एचपी / 3-फेज" },
    icon: Waves,
    color: "#2563EB",
    image: borewellMotorImg,
    condition: {
      overall: "Excellent",
      score: 96,
      inspectedDate: "12 Oct 2026",
      windingHealth: "100% Pure Copper Winding (Freshly Tested)",
      cableLength: "350 ft heavy 3-core submersible cable included",
      deliveryHead: "Up to 480 ft depth water lift",
      starterPanel: "Digital auto-starter with dry-run protection box",
      bearingStatus: "Water-lubricated high-grade thrust bearings",
      waterDischargeRate: "350 - 420 LPM high discharge",
      inspectionSummary: {
        en: "Verified running under 415V load, zero vibration, starter trip mechanism fully functional.",
        te: "415V లోడ్‌లో తనిఖీ చేయబడింది, సున్నా కంపనం, స్టార్టర్ ట్రిప్ మెకానిజం సరిగ్గా పనిచేస్తుంది.",
        hi: "415V लोड पर परीक्षण किया गया, शून्य कंपन, स्टार्टर ट्रिप तंत्र पूरी तरह से चालू है।",
      },
    },
    dealer: {
      name: { en: "Sri Balaji Borewell & Electricals", te: "శ్రీ బాలాజీ బోర్వెల్ & ఎలక్ట్రికల్స్", hi: "श्री बालाजी बोरवेल एवं इलेक्ट्रिकल्स" },
      contactPerson: "K. Ramesh Kumar",
      phone: "+91 94401 82910",
      altPhone: "+91 98480 34120",
      location: { en: "Warangal Auto Nagar / Enumamula", te: "వరంగల్ ఆటో నగర్ / ఏనుమాముల", hi: "वारंगल ऑटो नगर / एनुमामुला" },
      distance: 3.2,
      dealerType: { en: "Certified Agro Electrical Dealer", te: "ధృవీకరించబడిన వ్యవసాయ ఎలక్ట్రికల్ డీలర్", hi: "प्रमाणित कृषि विद्युत डीलर" },
      timings: "6:00 AM - 9:00 PM (Emergency Call Available)",
      verifiedDealer: true,
      services: {
        en: ["On-site technician for lowering & pipe coupling", "Free cable testing meter provided", "Quick swap replacement if power drops"],
        te: ["బోర్‌లో దించడానికి & పైపు అమరికకు టెక్నీషియన్", "ఉచిత కేబుల్ టెస్టింగ్ మీటర్", "విద్యుత్ సమస్య ఉంటే తక్షణ భర్తీ"],
        hi: ["बोर में उतारने और पाइप फिटिंग हेतु तकनीशियन", "मुफ्त केबल टेस्टिंग मीटर", "पावर ड्रॉप पर तत्काल रिप्लेसमेंट"],
      },
    },
    depositTerms: {
      en: "Refundable security guarantee / Aadhaar KYC. No per-hour charges; negotiable daily or weekly hire upon dealer condition check.",
      te: "రీఫండబుల్ సెక్యూరిటీ గ్యారెంటీ / ఆధార్ KYC. గంటల ధర లేదు; డీలర్ వద్ద కండిషన్ చూసి రోజువారీ లేదా వారపు అద్దె కుదుర్చుకోవచ్చు.",
      hi: "रिफंडेबल सिक्योरिटी गारंटी / आधार केवाईसी। कोई प्रति घंटा शुल्क नहीं; डीलर से कंडीशन जांचकर दैनिक या साप्ताहिक आधार पर बात करें।",
    },
    rating: 4.8,
    reviews: 84,
  },
  {
    id: "tool2",
    cat: "Well Motor",
    name: {
      en: "Kirloskar 5 HP Open Well Monoblock Water Pump",
      te: "కిర్లోస్కర్ 5 HP బావి మోటార్ మోనోబ్లాక్ పంప్",
      hi: "किर्लोस्कर 5 एचपी ओपन वेल मोनोब्लॉक वॉटर पंप",
    },
    brand: { en: "Kirloskar Bros", te: "కిర్లోస్కర్", hi: "किर्लोस्कर" },
    power: { en: "5 HP / 3-Phase or Single Phase Capable", te: "5 HP / 3-ఫేస్ లేదా సింగిల్ ఫేస్ అనుకూలం", hi: "5 एचपी / 3-फेज या सिंगल फेज अनुकूल" },
    icon: Activity,
    color: "#059669",
    image: wellWaterMotorImg,
    condition: {
      overall: "Very Good",
      score: 92,
      inspectedDate: "10 Oct 2026",
      windingHealth: "Original factory rewound class-F insulated copper",
      cableLength: "60 ft heavy waterproof rubber flexible cord",
      deliveryHead: "15 to 35 meters well head",
      starterPanel: "DOL starter with overload thermal relay",
      bearingStatus: "Stainless steel shaft, gunmetal impeller",
      waterDischargeRate: "550 - 680 LPM rapid flow for canals/wells",
      inspectionSummary: {
        en: "Tested in water tank for 2 hours continuous run. Pressure head steady at 2.4 kg/cm².",
        te: "నీటి ట్యాంక్‌లో 2 గంటలపాటు నిరంతరాయంగా పరీక్షించారు. ప్రెజర్ స్థిరంగా 2.4 kg/cm² గా ఉంది.",
        hi: "पानी की टंकी में 2 घंटे लगातार परीक्षण किया गया। 2.4 kg/cm² पर स्थिर दबाव।",
      },
    },
    dealer: {
      name: { en: "Kisan Pump House & Spares", te: "కిసాన్ పంప్ హౌస్ & స్పేర్స్", hi: "किसान पंप हाउस एवं स्पेयर्स" },
      contactPerson: "M. Sammaiah",
      phone: "+91 98492 45112",
      altPhone: "+91 94901 77209",
      location: { en: "Hanamkonda Market Road", te: "హనుమకొండ మార్కెట్ రోడ్", hi: "हनमकोंडा मार्केट रोड" },
      distance: 2.8,
      dealerType: { en: "Authorized Pump Distributor & Rental Store", te: "అధీకృత పంప్ డిస్ట్రిబ్యూటర్ & అద్దె స్టోర్", hi: "अधिकृत पंप वितरक एवं रेंटल स्टोर" },
      timings: "7:00 AM - 8:30 PM",
      verifiedDealer: true,
      services: {
        en: ["Includes 2.5 inch suction & delivery hose pipes (50 ft)", "Foot valve & clamp kit free", "Pickup from shop or tempo delivery available"],
        te: ["2.5 అంగుళాల సక్షన్ & డెలివరీ హోస్ పైపులు (50 అడుగులు)", "ఫుట్ వాల్వ్ & క్లాంప్ కిట్ ఉచితం", "షాప్ వద్ద పికప్ లేదా ఆటో డెలివరీ"],
        hi: ["2.5 इंच सक्शन व डिलीवरी होज पाइप (50 फीट) शामिल", "फुट वाल्व व क्लैंप किट मुफ्त", "दुकान से पिकअप या टेम्पो डिलीवरी"],
      },
    },
    depositTerms: {
      en: "Requires valid farmer ID. Direct dealer talk for duration — zero hidden booking fees or hourly clock.",
      te: "రైతు గుర్తింపు కార్డు అవసరం. వ్యవధి కోసం నేరుగా డీలర్‌తో సంప్రదించండి — గంటల లెక్క లేదా అదనపు ఛార్జీలు లేవు.",
      hi: "वैध किसान पहचान पत्र आवश्यक। अवधि के लिए डीलर से सीधा संपर्क — कोई प्रति घंटा मीटर या छुपा हुआ शुल्क नहीं।",
    },
    rating: 4.7,
    reviews: 62,
  },
  {
    id: "tool3",
    cat: "Diesel Pump",
    name: {
      en: "Fieldmarshal 8 HP Portable Diesel Engine Water Pump",
      te: "ఫీల్డ్‌మార్షల్ 8 HP డీజిల్ ఇంజిన్ వాటర్ పంప్",
      hi: "फील्डमार्शल 8 एचपी पोर्टेबल डीजल इंजन वाटर पंप",
    },
    brand: { en: "Fieldmarshal", te: "ఫీల్డ్‌మార్షల్", hi: "फील्डमार्शल" },
    power: { en: "8 HP 4-Stroke Air Cooled Diesel", te: "8 HP 4-స్ట్రోక్ ఎయిర్ కూల్డ్ డీజిల్", hi: "8 एचपी 4-स्ट्रोक एयर कूल्ड डीजल" },
    icon: Wrench,
    color: "#D97706",
    image: dieselEnginePumpImg,
    condition: {
      overall: "Excellent",
      score: 94,
      inspectedDate: "11 Oct 2026",
      windingHealth: "Heavy cast-iron crank, zero smoke, easy hand crank recoil",
      cableLength: "No electricity required (Standalone fuel)",
      deliveryHead: "Self-priming centrifugal 28 meters head",
      starterPanel: "Easy decompression lever with oil-level safety sensor",
      bearingStatus: "Heavy-duty cast iron body on trolley cart wheels",
      waterDischargeRate: "700 LPM at 1500 RPM",
      inspectionSummary: {
        en: "Serviced with fresh engine oil, clean air filter, new fuel injector nozzle. Starts in 1 crank.",
        te: "తాజా ఇంజిన్ ఆయిల్, శుభ్రమైన ఎయిర్ ఫిల్టర్, కొత్త నాజిల్ సర్వీస్ చేయబడింది. ఒక్క హ్యాండిల్‌తో స్టార్ట్ అవుతుంది.",
        hi: "ताजा इंजन ऑयल, साफ एयर फिल्टर व नए नोजल से सर्विस किया हुआ। एक हैंडल में स्टार्ट।",
      },
    },
    dealer: {
      name: { en: "Sri Laxmi Agro Engines & Machinery", te: "శ్రీ లక్ష్మి ఆగ్రో ఇంజిన్స్ & మెషినరీ", hi: "श्री लक्ष्मी एग्रो इंजनों एवं मशीनरी" },
      contactPerson: "V. Linga Murthy",
      phone: "+91 90143 89201",
      altPhone: "+91 97011 55430",
      location: { en: "Mulugu Road, Warangal", te: "ములుగు రోడ్, వరంగల్", hi: "मुलुगु रोड, वारंगल" },
      distance: 4.5,
      dealerType: { en: "Agricultural Engine Service Center & Dealer", te: "వ్యవసాయ ఇంజిన్ సర్వీస్ సెంటర్ & డీలర్", hi: "कृषि इंजन सर्विस सेंटर व डीलर" },
      timings: "6:30 AM - 8:00 PM",
      verifiedDealer: true,
      services: {
        en: ["Includes trolley wheels for easy field pulling", "3-inch heavy flexible suction pipe with strainer", "Diesel fuel can provided (5L)"],
        te: ["పొలంలో సులభంగా లాగడానికి ట్రాలీ చక్రాలు", "3-అంగుళాల స్ట్రైనర్ ఫ్లెక్సిబుల్ సక్షన్ పైప్", "5 లీటర్ల డీజిల్ క్యాన్ అందించబడుతుంది"],
        hi: ["खेत में खींचने हेतु ट्रॉली पहिये", "3-इंच हेवी सक्शन पाइप व जाली", "5 लीटर डीजल कैन उपलब्ध"],
      },
    },
    depositTerms: {
      en: "Ideal for power-cut areas or remote farm pond water pumping. Contact dealer directly to verify availability.",
      te: "కరెంట్ లేని ప్రాంతాలు లేదా చెరువుల నుండి నీరు తోడడానికి ఉత్తమం. లభ్యత కోసం నేరుగా డీలర్‌ను సంప్రదించండి.",
      hi: "बिजली कटौती वाले क्षेत्रों या तालाबों के लिए उत्तम। उपलब्धता हेतु डीलर से सीधे संपर्क करें।",
    },
    rating: 4.9,
    reviews: 110,
  },
  {
    id: "tool4",
    cat: "Solar Motor",
    name: {
      en: "Shakti 5 HP Solar Submersible Pump & Smart VFD Controller",
      te: "శక్తి 5 HP సోలార్ సబ్‌మెర్సిబుల్ పంప్ & స్మార్ట్ VFD కంట్రోలర్",
      hi: "शक्ति 5 एचपी सोलर सबमर्सिबल पंप एवं स्मार्ट वीएफडी कंट्रोलर",
    },
    brand: { en: "Shakti Pumps", te: "శక్తి పంప్స్", hi: "शक्ति पंप्स" },
    power: { en: "5 HP DC / AC Dual Solar Driven", te: "5 HP DC / AC డ్యూయల్ సోలార్ ఆధారిత", hi: "5 एचपी डीसी/एसी सोलर ड्रिवेन" },
    icon: Zap,
    color: "#16A34A",
    image: farmSolarMotorImg,
    condition: {
      overall: "Near Mint / Factory Certified",
      score: 98,
      inspectedDate: "13 Oct 2026",
      windingHealth: "Permanent Magnet Brushless Motor (Maximum Energy Efficiency)",
      cableLength: "200 ft high-spec solar DC cable & MC4 waterproof connectors",
      deliveryHead: "120 meters dynamic head",
      starterPanel: "IP65 Weatherproof MPPT Solar VFD controller with digital screen",
      bearingStatus: "Laser-balanced stainless steel 304 rotor",
      waterDischargeRate: "40,000 to 75,000 Litres per sunny day",
      inspectionSummary: {
        en: "Tested with mobile solar rig; reaches full 50Hz frequency at 750 W/m² solar radiance.",
        te: "మొబైల్ సోలార్ రిగ్‌తో పరీక్షించారు; మంచి ఎండలో పూర్తి 50Hz ఫ్రీక్వెన్సీతో నీరు ఇస్తుంది.",
        hi: "मोबाइल सोलर रिग से टेस्ट किया गया; धूप में पूरी 50Hz फ्रीक्वेंसी पर पानी देता है।",
      },
    },
    dealer: {
      name: { en: "Telangana Solar Kisan Hub", te: "తెలంగాణ సోలార్ కిసాన్ హబ్", hi: "तेलंगाना सोलर किसान हब" },
      contactPerson: "Er. Ravinder Reddy",
      phone: "+91 99890 22184",
      altPhone: "+91 98481 99045",
      location: { en: "Narsampet Road, Warangal", te: "నర్సంపేట రోడ్, వరంగల్", hi: "नरसमपेट रोड, वारंगल" },
      distance: 6.1,
      dealerType: { en: "MNRE / PM-KUSUM Certified Solar Equipment Hub", te: "MNRE / పీఎం-కుసుమ్ సర్టిఫైడ్ సోలార్ హబ్", hi: "नवीन एवं नवीकरणीय ऊर्जा प्रमाणित सोलर हब" },
      timings: "8:00 AM - 7:00 PM",
      verifiedDealer: true,
      services: {
        en: ["Optional trailer-mounted mobile solar panel rig available", "Solar technician setup assistance", "Free demonstration before dispatch"],
        te: ["మొబైల్ సోలార్ ప్యానెల్ ట్రాలీ సదుపాయం", "టెక్నీషియన్ ద్వారా అమరిక సహాయం", "తీసుకెళ్లేముందు ఉచిత డెమో ప్రదర్శన"],
        hi: ["ट्रॉली माउंटेड मोबाइल सोलर पैनल सुविधा", "सोलर तकनीशियन सेटअप सहायता", "ले जाने से पहले मुफ्त लाइव डेमो"],
      },
    },
    depositTerms: {
      en: "Clean renewable irrigation without grid power bills. Call dealer for custom rental period agreement.",
      te: "కరెంట్ బిల్లులు లేని స్వచ్ఛమైన నీటిపారుదల. అద్దె సమయం మరియు ఒప్పందం కోసం డీలర్‌కు కాల్ చేయండి.",
      hi: "बिजली बिल रहित स्वच्छ सिंचाई। समयावधि एवं समझौते हेतु डीलर से कॉल पर संपर्क करें।",
    },
    rating: 4.9,
    reviews: 49,
  },
  {
    id: "tool5",
    cat: "Spraying Machine",
    name: {
      en: "Honda GX25 High Pressure Taiwan HTB Power Sprayer",
      te: "హోండా GX25 హై ప్రెజర్ పవర్ స్ప్రేయర్ (గన్ & 150మీ పైపు)",
      hi: "होंडा GX25 हाई प्रेशर पावर स्प्रेयर (गन एवं 150मी पाइप)",
    },
    brand: { en: "Honda / Aspee", te: "హోండా / ఆస్పీ", hi: "होंडा / आस्पी" },
    power: { en: "1.5 HP 4-Stroke Petrol Engine", te: "1.5 HP 4-స్ట్రోక్ పెట్రోల్ ఇంజిన్", hi: "1.5 एचपी 4-स्ट्रोक पेट्रोल इंजन" },
    icon: FlaskConical,
    color: "#DC2626",
    image: boomSprayerImg,
    condition: {
      overall: "Excellent",
      score: 95,
      inspectedDate: "09 Oct 2026",
      windingHealth: "Pure 4-stroke quiet engine, brass triple plunger pump",
      cableLength: "Includes 150 meters high-pressure chemical proof hose",
      deliveryHead: "Pressure up to 40 kg/cm² (Jet throw: 30 ft)",
      starterPanel: "Manual recoil start with accelerator pressure control",
      bearingStatus: "Solid ceramic plungers for prolonged pesticide spray",
      waterDischargeRate: "8 - 12 LPM fine mist / long jet spray",
      inspectionSummary: {
        en: "Nozzle pressure inspected with water and micron filter. Complete mist pattern intact.",
        te: "నీరు మరియు మైక్రాన్ ఫిల్టర్‌తో నాజిల్ ప్రెజర్ తనిఖీ చేయబడింది. పర్ఫెక్ట్ మిస్ట్ స్ప్రే అందిస్తుంది.",
        hi: "नोजल प्रेशर और माइक्रोन फिल्टर की जांच की गई। सटीक मिस्ट स्प्रे देता है।",
      },
    },
    dealer: {
      name: { en: "Bhadrakali Agro Tools & Garden Equipments", te: "భద్రకాళి ఆగ్రో టూల్స్ & గార్డెన్ ఎక్విప్‌మెంట్స్", hi: "भद्रकाली एग्रो टूल्स" },
      contactPerson: "G. Venkatesh",
      phone: "+91 93902 44109",
      altPhone: "+91 98495 12093",
      location: { en: "Station Road, Warangal", te: "స్టేషన్ రోడ్, వరంగల్", hi: "स्टेशन रोड, वारंगल" },
      distance: 2.1,
      dealerType: { en: "Agri Machinery & Tools Rental Hub", te: "వ్యవసాయ పరికరాలు & టూల్స్ అద్దె కేంద్రం", hi: "कृषि उपकरण व टूल्स रेंटल हब" },
      timings: "7:00 AM - 9:00 PM",
      verifiedDealer: true,
      services: {
        en: ["Includes 2 adjustable spray guns & 150m hose reel", "Free protective gloves & mask kit provided", "Demonstration on chemical ratio safety"],
        te: ["2 అడ్జస్టబుల్ స్ప్రే గన్లు & 150 మీటర్ల పైప్ రీల్", "ఉచిత రక్షణ చేతి తొడుగులు & మాస్క్", "రసాయనాల వినియోగ భద్రతా డెమో"],
        hi: ["2 एडजस्टेबल स्प्रे गन व 150 मीटर पाइप रील", "मुफ्त सुरक्षा दस्ताने व मास्क", "दवा छिड़काव अनुपात पर डेमो"],
      },
    },
    depositTerms: {
      en: "Rent by day or season without per-hour limits. Verify condition and inspect in person or arrange local delivery.",
      te: "గంటల పరిమితి లేకుండా రోజు లేదా సీజన్ వారీగా అద్దెకు పొందండి. షాప్ వద్ద స్వయంగా తనిఖీ చేసి తీసుకెళ్లవచ్చు.",
      hi: "प्रति घंटा सीमा के बिना दिन या सीजन अनुसार रेंटल। स्वयं जांचें या डिलीवरी बुक करें।",
    },
    rating: 4.6,
    reviews: 73,
  },
  {
    id: "tool6",
    cat: "Grass Cutter",
    name: {
      en: "Stihl FS 120 Heavy Duty Farm Brush / Grass Cutter",
      te: "స్టిల్ FS 120 బ్రష్ కట్టర్ / గడ్డి కటింగ్ మెషిన్",
      hi: "स्टिहल FS 120 ब्रश कटर / घास कटाई मशीन",
    },
    brand: { en: "Stihl Germany", te: "స్టిల్ జర్మనీ", hi: "स्टिहल" },
    power: { en: "1.8 HP 2-Stroke Power Head", te: "1.8 HP 2-స్ట్రోక్ పవర్ హెడ్", hi: "1.8 एचपी 2-स्ट्रोक पावर हेड" },
    icon: Sprout,
    color: "#15803D",
    image: powerTillerImg,
    condition: {
      overall: "Excellent",
      score: 93,
      inspectedDate: "08 Oct 2026",
      windingHealth: "Anti-vibration mount, sharp tungsten carbide paddy blade",
      cableLength: "Ergonomic shoulder harness included",
      deliveryHead: "Dual head: 2T metal blade + nylon tap-and-go trimmer",
      starterPanel: "Easy-start decompression valve",
      bearingStatus: "Solid drive shaft with bevel gear box",
      waterDischargeRate: "Cuts 1 acre weed / crop stalk in 3.5 hours",
      inspectionSummary: {
        en: "Carburetor tuned, blade sharpened, safety guard inspected and verified tight.",
        te: "కార్బ్యురేటర్ ట్యూన్ చేయబడింది, బ్లేడ్ పదును పెట్టబడింది, సేఫ్టీ గార్డ్ దృఢంగా ఉంది.",
        hi: "कार्बोरेटर ट्यून्ड, ब्लेड धारदार और सुरक्षा गार्ड पूरी तरह ठीक।",
      },
    },
    dealer: {
      name: { en: "Kakatiya Farm Implements & Tools", te: "కాకతీయ ఫార్మ్ ఇంప్లిమెంట్స్ & టూల్స్", hi: "काकतीय फार्म इंप्लीमेंट्स" },
      contactPerson: "Ch. Rajendra Prasad",
      phone: "+91 90521 88304",
      altPhone: "+91 94412 00192",
      location: { en: "Hanamkonda Bypass Road", te: "హనుమకొండ బైపాస్ రోడ్", hi: "हनमकोंडा बाईपास रोड" },
      distance: 3.9,
      dealerType: { en: "Certified Power Tool Rental & Repair Depot", te: "పవర్ టూల్స్ రెంట్ & రిపేర్ డిపో", hi: "पावर टूल रेंट एवं रिपेयर डिपो" },
      timings: "7:00 AM - 8:30 PM",
      verifiedDealer: true,
      services: {
        en: ["Includes double-shoulder support harness", "Spare 80T circular paddy harvest blade included", "Full fuel mix bottle provided"],
        te: ["డబుల్ షోల్డర్ సపోర్ట్ హార్నెస్ లభిస్తుంది", "వరి కోతకు ఉపయోగపడే 80T సర్క్యులర్ బ్లేడ్ ఉచితం", "మిక్సింగ్ బాటిల్ అందించబడుతుంది"],
        hi: ["डबल शोल्डर सपोर्ट हार्नेस", "धान कटाई हेतु 80T अतिरिक्त ब्लेड", "मिक्सिंग फ्यूल बॉटल"],
      },
    },
    depositTerms: {
      en: "Rent for weed clearing or harvest without hourly meter. Direct dealer call for pickup.",
      te: "కలుపు తీయడానికి లేదా కోతకు అద్దెకు తీసుకోండి. గంటల లెక్క లేదు. ఫోన్ చేసి బుక్ చేసుకోవచ్చు.",
      hi: "निराई-गुड़ाई या फसल कटाई के लिए लें। कोई घंटे की बाध्यता नहीं। डीलर से बात कर बुक करें।",
    },
    rating: 4.8,
    reviews: 55,
  },
];

export const DRIVERS = [
  { name: { en: "Anjaiah Goud", te: "అంజయ్య గౌడ్", hi: "अंजैया गौड़" }, exp: { en: "8 years", te: "8 సంవత్సరాలు", hi: "8 वर्ष" }, rating: 4.8, langs: { en: "Telugu, Hindi", te: "తెలుగు, హిందీ", hi: "तेलुगु, हिन्दी" }, phone: "+91 98765 43210",
    note: { en: "Experienced with tractors and harvesters", te: "ట్రాక్టర్లు మరియు హార్వెస్టర్లలో అనుభవం ఉంది", hi: "ट्रैक्टर और हार्वेस्टर चलाने का अनुभव" } },
  { name: { en: "Balaraju M", te: "బలరాజు ఎం", hi: "बलराजू एम" }, exp: { en: "5 years", te: "5 సంవత్సరాలు", hi: "5 वर्ष" }, rating: 4.6, langs: { en: "Telugu", te: "తెలుగు", hi: "तेलुगु" }, phone: "+91 91234 56780",
    note: { en: "Specialises in rotavator and tiller operation", te: "రోటావేటర్ మరియు టిల్లర్ నడపడంలో నైపుణ్యం", hi: "रोटावेटर और टिलर चलाने में विशेषज्ञ" } },
];

export const EXPERTS = [
  { id: "ex1", name: { en: "Dr. Padma Rao", te: "డాక్టర్ పద్మారావు", hi: "डॉ. पद्मा राव" }, spec: { en: "Soil Health & Fertility", te: "నేల ఆరోగ్యం & సారవంతం", hi: "मिट्टी स्वास्थ्य एवं उर्वरता" }, langs: { en: "Telugu, English", te: "తెలుగు, ఇంగ్లీష్", hi: "तेलुगु, अंग्रेज़ी" }, exp: { en: "14 years", te: "14 సంవత్సరాలు", hi: "14 वर्ष" }, rating: 4.9, reviews: 210, price: 150, avail: { en: "Today, 4–7 PM", te: "ఈరోజు, 4–7 PM", hi: "आज, 4–7 PM" } },
  { id: "ex2", name: { en: "K. Venkataiah", te: "కె. వెంకటయ్య", hi: "के. वेंकटैया" }, spec: { en: "Cotton & Pest Management", te: "పత్తి & పురుగు నిర్వహణ", hi: "कपास एवं कीट प्रबंधन" }, langs: { en: "Telugu, Hindi", te: "తెలుగు, హిందీ", hi: "तेलुगु, हिन्दी" }, exp: { en: "20 years", te: "20 సంవత్సరాలు", hi: "20 वर्ष" }, rating: 4.8, reviews: 340, price: 120, avail: { en: "Tomorrow, 9 AM–1 PM", te: "రేపు, 9 AM–1 PM", hi: "कल, 9 AM–1 PM" } },
  { id: "ex3", name: { en: "Dr. Sunitha Reddy", te: "డాక్టర్ సునీతారెడ్డి", hi: "डॉ. सुनीता रेड्डी" }, spec: { en: "Organic Farming", te: "సేంద్రీయ వ్యవసాయం", hi: "जैविक खेती" }, langs: { en: "Telugu, English", te: "తెలుగు, ఇంగ్లీష్", hi: "तेलुगु, अंग्रेज़ी" }, exp: { en: "9 years", te: "9 సంవత్సరాలు", hi: "9 वर्ष" }, rating: 4.7, reviews: 98, price: 180, avail: { en: "Today, 6–9 PM", te: "ఈరోజు, 6–9 PM", hi: "आज, 6–9 PM" } },
  { id: "ex4", name: { en: "M. Raghavendra", te: "ఎం. రాఘవేంద్ర", hi: "एम. राघवेंद्र" }, spec: { en: "Irrigation & Water Management", te: "నీటిపారుదల & నీటి నిర్వహణ", hi: "సిंचाई एवं जल प्रबंधन" }, langs: { en: "Telugu", te: "తెలుగు", hi: "तेलुगु" }, exp: { en: "11 years", te: "11 సంవత్సరాలు", hi: "11 वर्ष" }, rating: 4.6, reviews: 76, price: 100, avail: { en: "Tomorrow, 2–6 PM", te: "రేపు, 2–6 PM", hi: "कल, 2–6 PM" } },
];

export const SCHEMES = [
  {
    id: "sc1",
    name: { en: "PM-KISAN Samman Nidhi", te: "పీఎం-కిసాన్ సమ్మాన్ నిధి", hi: "पीएम-किसान सम्मान निधि" },
    category: { en: "Financial Aid & DBT", te: "ఆర్థిక సహాయం & DBT", hi: "वित्तीय सहायता और डीबीटी" },
    benefit: { en: "₹6,000 per year direct income support (3 installments of ₹2,000 via DBT)", te: "సంవత్సరానికి ₹6,000 ప్రత్యక్ష ఆదాయ మద్దతు (DBT ద్వారా 3 విడతలలో ₹2,000)", hi: "प्रति वर्ष ₹6,000 प्रत्यक्ष आय सहायता (डीबीटी द्वारा 3 किस्तों में ₹2,000)" },
    subsidyRate: { en: "100% Direct Cash Transfer", te: "100% ప్రత్యక్ష నగదు బదిలీ", hi: "100% प्रत्यक्ष नकद अंतरण" },
    uses: {
      en: "Procure certified high-yield seeds, fertilizers, and bio-pesticides before sowing. Meet seasonal labor wages, tractor plowing, and irrigation fuel expenses without borrowing at high interest rates from private moneylenders.",
      te: "విత్తే ముందు నాణ్యమైన విత్తనాలు, ఎరువులు మరియు పురుగుమందులను కొనుగోలు చేయడానికి ఉపయోగపడుతుంది. అధిక వడ్డీకి అప్పులు చేయకుండా కూలీల ఖర్చులు, ట్రాక్టర్ దుక్కి మరియు ఇంధన ఖర్చులను భరించడానికి సహాయపడుతుంది.",
      hi: "बुवाई से पहले उन्नत बीज, उर्वरक और कीटनाशक खरीदने में सहायता मिलती है। महंगे ब्याज पर कर्ज लिए बिना खेत मजदूरों की मजदूरी, ट्रैक्टर जुताई और सिंचाई के मौसमी खर्च पूरे करने में मदद मिलती है।"
    },
    eligibility: {
      en: "All landholder farmer families having cultivable land in their names across all states (institutional landholders and high income taxpayers excluded).",
      te: "తమ పేరు మీద సాగు భూమి ఉన్న అన్ని రైతు కుటుంబాలు (సంస్థాగత భూములు మరియు ఆదాయ పన్ను చెల్లించేవారు మినహా).",
      hi: "जिनके नाम पर कृषि योग्य भूमि है वे सभी किसान परिवार (संस्थागत भूमिधारक व आयकर दाता किसान परिवार को छोड़कर)।"
    },
    whatToDo: {
      en: [
        "Step 1: Check that your Aadhaar is linked to your active bank account and NPCI mapped for Direct Benefit Transfer (DBT).",
        "Step 2: Visit the official pmkisan.gov.in portal, nearest CSC / MeeSeva Center, or Village Agriculture Extension Officer (AEO).",
        "Step 3: Complete mandatory e-KYC using Aadhaar OTP or biometric fingerprint authentication.",
        "Step 4: Upload your land ownership passbook (Pattadar Passbook / 1-B / Khatauni) and bank account details.",
        "Step 5: Track application status with your Aadhaar number; ₹2,000 installments will be credited directly every 4 months."
      ],
      te: [
        "దశ 1: మీ ఆధార్ కార్డు మీ బ్యాంక్ ఖాతాతో లింక్ చేయబడి మరియు DBT/NPCI మ్యాపింగ్ చేయబడిందో లేదో తనిఖీ చేయండి.",
        "దశ 2: అధికారిక pmkisan.gov.in వెబ్‌సైట్, సమీప మీసేవా / CSC కేంద్రం లేదా గ్రామ వ్యవసాయ అధికారి (AEO)ని సంప్రదించండి.",
        "దశ 3: ఆధార్ ఓటీపీ లేదా వేలిముద్ర బయోమెట్రిక్ ద్వారా తప్పనిసరి e-KYC పూర్తి చేయండి.",
        "దశ 4: మీ పట్టాదార్ పాస్‌బుక్ / 1-B భూమి రికార్డు మరియు బ్యాంక్ పాస్‌బుక్ వివరాలను సమర్పించండి.",
        "దశ 5: ఆధార్ నంబర్ ద్వారా మీ దరఖాస్తు స్థితిని ట్రాక్ చేయండి; ప్రతి 4 నెలలకు ₹2,000 నేరుగా మీ ఖాతాలో జమవుతాయి."
      ],
      hi: [
        "चरण 1: जांचें कि आपका आधार कार्ड बैंक खाते से जुड़ा है और डीबीटी (NPCI) मैपिंग सक्रिय है।",
        "चरण 2: आधिकारिक पोर्टल pmkisan.gov.in, सीएससी (CSC) केंद्र या ग्राम कृषि विस्तार अधिकारी से संपर्क करें।",
        "चरण 3: आधार ओटीपी या बायोमेट्रिक फिंगरप्रिंट के माध्यम से अनिवार्य ई-केवाईसी (e-KYC) पूरा करें।",
        "चरण 4: अपना भूमि स्वामित्व दस्तावेज (पट्टा पासबुक/खतौनी) और बैंक पासबुक विवरण जमा करें।",
        "चरण 5: आधार संख्या से आवेदन की स्थिति जांचें; हर 4 महीने में ₹2,000 की किस्त सीधे खाते में आएगी।"
      ]
    },
    docs: {
      en: [
        "Aadhaar Card (linked to active mobile number)",
        "Land Ownership Document (Pattadar Passbook / RoR 1-B / Khatauni)",
        "Bank Account Passbook (with active IFSC & NPCI seeding)",
        "Active Mobile Number for OTP verification"
      ],
      te: [
        "ఆధార్ కార్డు (మొబైల్ నంబర్‌తో లింక్ చేయబడింది)",
        "భూమి యాజమాన్య పత్రం (పట్టాదార్ పాస్‌బుక్ / 1-B రికార్డు)",
        "బ్యాంక్ ఖాతా పాస్‌బుక్ (IFSC & NPCI మ్యాపింగ్‌తో)",
        "ఓటీపీ ధృవీకరణ కోసం మొబైల్ నంబర్"
      ],
      hi: [
        "आधार कार्ड (सक्रिय मोबाइल नंबर से लिंक)",
        "भूमि स्वामित्व दस्तावेज (पट्टा पासबुक / खतौनी / 1-B)",
        "बैंक खाता पासबुक (IFSC और NPCI सीडिंग के साथ)",
        "ओटीपी सत्यापन के लिए सक्रिय मोबाइल नंबर"
      ]
    },
    maxLand: 999,
    officialPortal: "https://pmkisan.gov.in",
    helpline: "155261 / 1800-115-526",
    department: { en: "Ministry of Agriculture & Farmers Welfare, Govt of India", te: "వ్యవసాయ & రైతుల సంక్షేమ మంత్రిత్వ శాఖ, భారత ప్రభుత్వం", hi: "कृषि एवं किसान कल्याण मंत्रालय, भारत सरकार" }
  },
  {
    id: "sc2",
    name: { en: "PM Fasal Bima Yojana (PMFBY)", te: "పీఎం ఫసల్ బీమా యోజన", hi: "पीएम फसल बीमा योजना" },
    category: { en: "Crop Insurance", te: "పంట బీమా", hi: "फसल बीमा" },
    benefit: { en: "Comprehensive crop loss protection with lowest farmer premium (1.5%–2%)", te: "అత్యల్ప ప్రీమియంతో (1.5%–2%) సమగ్ర పంట నష్ట పరిహార రక్షణ", hi: "न्यूनतम प्रीमियम (1.5%–2%) पर व्यापक फसल क्षति सुरक्षा" },
    subsidyRate: { en: "Up to 90% Premium Subsidized", te: "90% వరకు ప్రీమియం సబ్సిడీ", hi: "90% तक प्रीमियम अनुदान" },
    uses: {
      en: "Provides financial insurance claim compensation against non-preventable natural risks (drought, dry spells, unseasonal rains, flood, cyclonic storm, hail, pest outbreaks, and post-harvest losses). Allows farmers to recover cultivation investments and settle credit dues.",
      te: "కరువు, అకాల వర్షాలు, తుఫానులు, వరదలు, వడగళ్ల వాన మరియు తెగుళ్ల వల్ల సంభవించే పంట నష్టానికి పూర్తి బీమా పరిహారాన్ని అందిస్తుంది. రైతులు పెట్టిన పెట్టుబడిని తిరిగి పొందడానికి మరియు పంట రుణాలను చెల్లించడానికి సహాయపడుతుంది.",
      hi: "सूखा, बेमौसम बारिश, चक्रवात, बाढ़, ओलावृष्टि और कीट प्रकोप से होने वाले फसल नुकसान पर पूरा बीमा क्लेम मिलता है। किसान अपनी खेती की लागत वापस पाकर कर्ज के बोझ से बच सकते हैं।"
    },
    eligibility: {
      en: "All farmers including sharecroppers and tenant farmers growing notified crops in notified insurance clusters.",
      te: "నోటిఫై చేసిన ప్రాంతాలలో నోటిఫై చేసిన పంటలను సాగు చేసే రైతులందరూ (కౌలు రైతులు మరియు భాగస్వామ్య రైతులతో సహా).",
      hi: "अधिसूचित क्षेत्रों में अधिसूचित फसलें उगाने वाले सभी किसान (बटाईदार व किरायेदार किसान सहित)।"
    },
    whatToDo: {
      en: [
        "Step 1: Check enrollment cut-off dates for Kharif (July 31) and Rabi (Dec 31) seasons.",
        "Step 2: Loanee farmers are enrolled via banks; non-loanee farmers apply via pmfby.gov.in or CSC / MeeSeva center.",
        "Step 3: Submit crop sowing certificate, survey numbers, land passbook, and pay minimal farmer premium share.",
        "Step 4: In case of crop loss, report within 72 hours via the Crop Insurance App or toll-free helpline 1800-180-1551.",
        "Step 5: District agriculture surveyor assesses field damage; claim compensation is credited directly to your bank account."
      ],
      te: [
        "దశ 1: ఖరీఫ్ (జూలై 31) మరియు రబీ (డిసెంబర్ 31) నమోదు గడువు తేదీలను గమనించండి.",
        "దశ 2: రుణాలు ఉన్న రైతులు బ్యాంకు ద్వారా, రుణాలు లేని రైతులు మీసేవా/CSC కేంద్రం లేదా pmfby.gov.in ద్వారా నమోదు చేసుకోవచ్చు.",
        "దశ 3: విత్తన సర్టిఫికేట్, సర్వే నంబర్లు, పట్టాదార్ పాస్‌బుక్ వివరాలతో స్వల్ప ప్రీమియం చెల్లించండి.",
        "దశ 4: పంట నష్టం జరిగినప్పుడు 72 గంటల్లోపు 'Crop Insurance App' లేదా 1800-180-1551 టోల్-ఫ్రీ నంబర్ ద్వారా ఫిర్యాదు చేయండి.",
        "దశ 5: అధికారులు క్షేత్రస్థాయి విచారణ నిర్వహించి, నష్టపరిహార మొత్తాన్ని నేరుగా మీ బ్యాంక్ ఖాతాలో జమ చేస్తారు."
      ],
      hi: [
        "चरण 1: खरीफ (31 जुलाई) और रबी (31 दिसंबर) के लिए आवेदन की अंतिम तिथि की जांच करें।",
        "चरण 2: ऋणी किसान बैंक शाखा से और गैर-ऋणी किसान सीएससी (CSC) या pmfby.gov.in पर नामांकन करें।",
        "चरण 3: बुवाई प्रमाण पत्र, खसरा/सर्वे नंबर, पट्टा पासबुक और न्यूनतम प्रीमियम राशि जमा करें।",
        "चरण 4: प्राकृतिक आपदा या फसल क्षति होने पर 72 घंटे के भीतर 'क्रॉप इंश्योरेंस ऐप' या टोल-फ्री 1800-180-1551 पर सूचना दें।",
        "चरण 5: कृषि अधिकारी द्वारा नुकसान का आकलन करने के बाद बीमा क्लेम सीधे बैंक खाते में भेजा जाएगा।"
      ]
    },
    docs: {
      en: [
        "Aadhaar Card",
        "Pattadar Land Passbook / RoR 1-B Record (or Tenancy Certificate for tenant farmers)",
        "Crop Sowing Certificate (issued by Village Revenue Officer / Agriculture Extension Officer)",
        "Bank Account Passbook Copy (with IFSC code)",
        "Land Survey / Adangal Record"
      ],
      te: [
        "ఆధార్ కార్డు",
        "పట్టాదార్ భూమి పాస్‌బుక్ / 1-B (కౌలు రైతు అయితే కౌలు ధృవీకరణ పత్రం)",
        "విత్తన ధృవీకరణ పత్రం (VRO / వ్యవసాయ అధికారి జారీ చేసినది)",
        "బ్యాంక్ ఖాతా పాస్‌బుక్ కాపీ",
        "భూమి సర్వే నంబర్ & అడంగల్ / పహాణీ పత్రం"
      ],
      hi: [
        "आधार कार्ड",
        "पट्टादार पासबुक / खतौनी (बटाईदार हेतु अनुबंध प्रमाण)",
        "बुवाई प्रमाण पत्र (पटवारी या कृषि अधिकारी द्वारा प्रदत्त)",
        "बैंक पासबुक की प्रति",
        "खसरा/सर्वे नंबर व गिरदावरी प्रति"
      ]
    },
    maxLand: 999,
    officialPortal: "https://pmfby.gov.in",
    helpline: "1800-180-1551 / 14447",
    department: { en: "Ministry of Agriculture & Farmers Welfare", te: "వ్యవసాయం & రైతుల సంక్షేమ మంత్రిత్వ శాఖ", hi: "कृषि एवं किसान कल्याण मंत्रालय" }
  },
  {
    id: "sc3",
    name: { en: "PM-KUSUM Solar Agriculture Pump Scheme", te: "పీఎం-కుసుమ్ సోలార్ పంపు పథకం", hi: "पीएम-कुसुम सोलर पंप योजना" },
    category: { en: "Solar & Energy", te: "సోలార్ & పంపులు", hi: "सौर ऊर्जा और पंप" },
    benefit: { en: "Up to 60% subsidy (30% Central + 30% State) for 3 HP to 10 HP solar pumps. Farmer pays only 10%!", te: "3 HP నుండి 10 HP సోలార్ పంపులపై 60% వరకు సబ్సిడీ (30% కేంద్రం + 30% రాష్ట్రం). రైతు కేవలం 10% చెల్లిస్తే చాలు!", hi: "3 HP से 10 HP सोलर पंप पर 60% तक सब्सिडी (30% केंद्र + 30% राज्य)। किसान को केवल 10% भुगतान करना है!" },
    subsidyRate: { en: "60% Direct Capital Subsidy", te: "60% ప్రత్యక్ష సబ్సిడీ", hi: "60% प्रत्यक्ष पूंजीगत सब्सिडी" },
    uses: {
      en: "Eliminates monthly diesel costs (saving ₹30,000–₹60,000 yearly). Provides reliable, uninterrupted daytime solar irrigation without electricity cuts or low-voltage motor burnouts. Grid-connected pumps enable selling excess green power back to DISCOM for extra income.",
      te: "నెలవారీ డీజిల్ ఖర్చులను పూర్తిగా తొలగిస్తుంది (సంవత్సరానికి ₹30,000 నుండి ₹60,000 వరకు ఆదా). కరెంటు కోతలు లేకుండా పగటిపూట నిరంతరాయంగా నీరు పెట్టవచ్చు. గ్రిడ్ సోలార్ పంపుల ద్వారా మిగులు విద్యుత్తును ప్రభుత్వానికి అమ్మి అదనపు ఆదాయం పొందవచ్చు.",
      hi: "मासिक डीजल खर्च को पूरी तरह समाप्त करता है (सालाना ₹30,000–₹60,000 की बचत)। बिजली कटौती से मुक्त दिन के समय निर्बाध सिंचाई। ग्रिड से जुड़े पंपों द्वारा अतिरिक्त सौर ऊर्जा बेचकर अतिरिक्त कमाई की जा सकती है।"
    },
    eligibility: {
      en: "Individual farmers, farmer groups, water user associations with agricultural land and verified groundwater / borewell / open well source.",
      te: "సాగు భూమి మరియు బోరుబావి లేదా బావి నీటి వనరు ఉన్న రైతులు, రైతు సంఘాలు మరియు సహకార సంఘాలు.",
      hi: "कृषि भूमि और बोरवेल या कुएं का जल स्रोत रखने वाले व्यक्तिगत किसान व किसान समूह।"
    },
    whatToDo: {
      en: [
        "Step 1: Check your eligibility on the State Renewable Energy portal (e.g. TSREDCO/MNRE) or pmkusum.mnre.gov.in.",
        "Step 2: Choose pump capacity (3 HP, 5 HP, 7.5 HP) and type (Surface or Submersible AC/DC) based on water depth.",
        "Step 3: Upload land passbook, borewell water availability confirmation, and identity documents.",
        "Step 4: Pay only the 10% farmer contribution amount online or via challan after administrative sanction.",
        "Step 5: Empanelled vendor installs solar panel array, smart controller, and pump set with 5 years free warranty."
      ],
      te: [
        "దశ 1: రాష్ట్ర పునరుత్పాదక ఇంధన సంస్థ పోర్టల్ (TSREDCO/MNRE) లేదా pmkusum.mnre.gov.in లో అర్హతను తనిఖీ చేయండి.",
        "దశ 2: నీటి లోతును బట్టి అవసరమైన పంపు రకం మరియు సామర్థ్యం (3 HP, 5 HP, 7.5 HP) ఎంచుకోండి.",
        "దశ 3: భూమి పట్టాదార్ పాస్‌బుక్, బోరుబావి నీటి లభ్యత ధృవీకరణ పత్రం మరియు గుర్తింపు కార్డులను అప్‌లోడ్ చేయండి.",
        "దశ 4: అనుమతి లభించిన తర్వాత కేవలం 10% రైతు వాటా మొత్తాన్ని ఆన్‌లైన్ లేదా బ్యాంక్ చలాన్ ద్వారా చెల్లించండి.",
        "దశ 5: అధీకృత కంపెనీ మీ పొలంలో సోలార్ ప్యానెల్స్, కంట్రోలర్ మరియు పంపును 5 సంవత్సరాల ఉచిత వారంటీతో అమరుస్తుంది."
      ],
      hi: [
        "चरण 1: राज्य अक्षय ऊर्जा निगम पोर्टल या pmkusum.mnre.gov.in पर पात्रता जांचें।",
        "चरण 2: जल स्तर और गहराई के आधार पर उपयुक्त पंप क्षमता (3 HP, 5 HP, 7.5 HP) और पंप का प्रकार चुनें।",
        "चरण 3: अपनी भूमि के पट्टा दस्तावेज, बोरवेल/कुआं जल उपलब्धता प्रमाण व पहचान पत्र अपलोड करें।",
        "चरण 4: प्रशासनिक स्वीकृति मिलने के बाद केवल 10% किसान अंशदान का भुगतान करें।",
        "चरण 5: अधिकृत कंपनी 5 साल के मुफ्त रखरखाव के साथ खेत पर सोलर पैनल, पंप और कंट्रोलर स्थापित करेगी।"
      ]
    },
    docs: {
      en: [
        "Aadhaar Card",
        "Pattadar Land Passbook / 1-B Record",
        "Borewell / Open Well Groundwater Feasibility Certificate",
        "Bank Account Passbook Copy",
        "Electricity Connection Status Certificate / NOC",
        "Passport Size Photographs"
      ],
      te: [
        "ఆధార్ కార్డు",
        "పట్టాదార్ పాస్‌బుక్ / 1-B రికార్డు",
        "బోరుబావి / బావి నీటి లభ్యత ధృవీకరణ పత్రం",
        "బ్యాంక్ ఖాతా పాస్‌బుక్ కాపీ",
        "విద్యుత్ కనెక్షన్ లేదని / ఎన్‌ఓసీ (NOC) ధృవీకరణ",
        "పాస్‌పోర్ట్ సైజు ఫోటోలు"
      ],
      hi: [
        "आधार कार्ड",
        "पट्टादार पासबुक / खतौनी",
        "बोरवेल / कुआं जल उपलब्धता प्रमाण पत्र",
        "बैंक खाता पासबुक",
        "विद्युत अनापत्ति प्रमाण पत्र (NOC) / शपथ पत्र",
        "पासपोर्ट साइज फोटो"
      ]
    },
    maxLand: 999,
    officialPortal: "https://pmkusum.mnre.gov.in",
    helpline: "1800-180-3333 / 011-24360707",
    department: { en: "Ministry of New and Renewable Energy (MNRE)", te: "నూతన మరియు పునరుత్పాదక ఇంధన మంత్రిత్వ శాఖ", hi: "नवीन एवं नवीकरणीय ऊर्जा मंत्रालय" }
  },
  {
    id: "sc4",
    name: { en: "PM Krishi Sinchayee Yojana (PMKSY) - Drip & Sprinkler Subsidy", te: "పీఎం కృషి సించాయి యోజన (మైక్రో ఇరిగేషన్ డ్రిప్ సబ్సిడీ)", hi: "पीएम कृषि सिंचाई योजना (ड्रिप व स्प्रिंकलर सब्सिडी)" },
    category: { en: "Drip & Micro-Irrigation", te: "డ్రిప్ & సూక్ష్మ నీటిపారుదల", hi: "ड्रिप और सूक्ष्म सिंचाई" },
    benefit: { en: "70% to 80% subsidy for Small & Marginal farmers (up to 5 acres) on modern Drip & Sprinkler setups", te: "చిన్న & సన్నకారు రైతులకు (5 ఎకరాల వరకు) ఆధునిక డ్రిప్ & స్ప్రింక్లర్లపై 70% నుండి 80% సబ్సిడీ", hi: "लघु व सीमांत किसानों (5 एकड़ तक) को आधुनिक ड्रिप व स्प्रिंकलर पर 70% से 80% सब्सिडी" },
    subsidyRate: { en: "70% – 80% Subsidy", te: "70% – 80% సబ్సిడీ", hi: "70% – 80% सब्सिडी" },
    uses: {
      en: "Saves 40%–60% irrigation water, prevents weed growth between crop rows, and boosts crop yields by 25%–40%. Allows fertigation (delivering liquid fertilizers directly to plant roots), reducing fertilizer wastage by 35%.",
      te: "40% నుండి 60% వరకు నీటిని ఆదా చేస్తుంది, కలుపు మొక్కల పెరుగుదలను తగ్గిస్తుంది మరియు దిగుబడిని 25% నుండి 40% వరకు పెంచుతుంది. డ్రిప్ ద్వారా ఎరువులను నేరుగా వేర్లకు అందించడం (ఫెర్టిగేషన్) ద్వారా 35% ఎరువుల వృథా తగ్గుతుంది.",
      hi: "40% से 60% सिंचाई जल की बचत, खरपतवार की रोकथाम और 25% से 40% अधिक फसल उपज। ड्रिप पाइपों द्वारा सीधे पौधों की जड़ों में तरल उर्वरक (फर्टिगेशन) देने की सुविधा, जिससे खाद की 35% बर्बादी रुकती है।"
    },
    eligibility: {
      en: "All farmers owning cultivable land with an assured perennial water source (borewell, open well, canal lift). Small/marginal farmers receive highest subsidy.",
      te: "బోరుబావి, బావి లేదా కాలువ వంటి నమ్మకమైన నీటి వనరు ఉన్న సాగు భూమి గల రైతులందరూ. చిన్న రైతులకు గరిష్ట సబ్సిడీ లభిస్తుంది.",
      hi: "निश्चित सिंचाई जल स्रोत (बोरवेल, कुआं, नहर) युक्त कृषि भूमि वाले सभी किसान। लघु किसानों को अधिकतम सब्सिडी।"
    },
    whatToDo: {
      en: [
        "Step 1: Apply via State Horticulture / Micro Irrigation portal (e.g. TSMIP/MeeSeva) or at Mandal Horticulture Officer (MHO) office.",
        "Step 2: Choose an empanelled manufacturer (Jain Irrigation, Netafim, Finolex, Premier, etc.).",
        "Step 3: Company field engineer conducts GPS survey of your farm plot and prepares a technical CAD layout and estimate.",
        "Step 4: Pay your subsidized farmer contribution (20%–30%) through authorized challan / online portal.",
        "Step 5: System installation is completed with filters, lateral pipes, and drippers, followed by physical inspection and verification."
      ],
      te: [
        "దశ 1: రాష్ట్ర ఉద్యానవన / సూక్ష్మ నీటిపారుదల పోర్టల్ (TSMIP/మీసేవా) లేదా మండల ఉద్యానవన అధికారి (MHO) కార్యాలయంలో దరఖాస్తు చేసుకోండి.",
        "దశ 2: ప్రభుత్వం ఆమోదించిన మైక్రో ఇరిగేషన్ కంపెనీని (జైన్, నెటాఫిమ్, ఫినోలెక్స్ మొదలైనవి) ఎంచుకోండి.",
        "దశ 3: కంపెనీ ఇంజనీర్ మీ పొలాన్ని పరిశీలించి, జీపీఎస్ కొలతలు తీసుకుని డ్రిప్ లేఅవుట్ డిజైన్ మరియు అంచనాను తయారు చేస్తారు.",
        "దశ 4: రాయితీ పోను మిగిలిన మీ వాటా మొత్తాన్ని (20%-30%) అధికారిక పోర్టల్ లేదా చలాన్ ద్వారా చెల్లించండి.",
        "దశ 5: పైపులు, ఫిల్టర్లు, డ్రిప్పర్ల బిగింపు పూర్తయ్యాక అధికారులు తనిఖీ చేసి ధృవీకరిస్తారు."
      ],
      hi: [
        "चरण 1: राज्य बागवानी / सूक्ष्म सिंचाई पोर्टल (जैसे MeeSeva / TSMIP) या ब्लॉक बागवानी अधिकारी के कार्यालय में आवेदन करें।",
        "चरण 2: सरकार द्वारा अनुमोदित ड्रिप निर्माता कंपनी (जैसे जैन, नेटाफिम, फिनोलेक्स) का चयन करें।",
        "चरण 3: कंपनी इंजीनियर आपके खेत का जीपीएस सर्वे करके उपयुक्त ड्रिप लेआउट और लागत अनुमान तैयार करेगा।",
        "चरण 4: सरकारी सब्सिडी के बाद शेष किसान अंशदान (20%-30%) का चालान या ऑनलाइन भुगतान करें।",
        "चरण 5: खेत पर पाइप, फिल्टर और ड्रिपर्स लगने के बाद बागवानी अधिकारी द्वारा भौतिक सत्यापन किया जाएगा।"
      ]
    },
    docs: {
      en: [
        "Aadhaar Card",
        "Pattadar Passbook / 1-B Land Record",
        "Electricity Connection Passbook / Borewell Feasibility Proof",
        "Bank Account Passbook Copy",
        "Soil & Water Quality Test Report",
        "Passport Size Photos"
      ],
      te: [
        "ఆధార్ కార్డు",
        "పట్టాదార్ పాస్‌బుక్ / 1-B రికార్డు",
        "వ్యవసాయ విద్యుత్ కనెక్షన్ రసీదు / బోరుబావి రికార్డు",
        "బ్యాంక్ ఖాతా పాస్‌బుక్ కాపీ",
        "నేల & నీటి నాణ్యత పరీక్ష నివేదిక",
        "పాస్‌పోర్ట్ సైజు ఫోటోలు"
      ],
      hi: [
        "आधार कार्ड",
        "पट्टादार पासबुक / 1-B खतौनी",
        "कृषि बिजली कनेक्शन रसीद / बोरवेल साक्ष्य",
        "बैंक पासबुक की प्रति",
        "मिट्टी एवं जल परीक्षण रिपोर्ट",
        "पासपोर्ट साइज फोटो"
      ]
    },
    maxLand: 999,
    officialPortal: "https://pmksy.gov.in",
    helpline: "011-23383370 / 1800-180-1551",
    department: { en: "Department of Agriculture & Cooperation / State Horticulture", te: "వ్యవసాయ & రాష్ట్ర ఉద్యానవన శాఖ", hi: "कृषि एवं राज्य बागवानी विभाग" }
  },
  {
    id: "sc5",
    name: { en: "Sub-Mission on Agricultural Mechanisation (SMAM)", te: "వ్యవసాయ యాంత్రీకరణ సబ్సిడీ మిషన్ (SMAM)", hi: "कृषि यंत्रीकरण उप-मिशन (मशीनरी सब्सिडी)" },
    category: { en: "Farm Machinery Subsidy", te: "వ్యవసాయ పరికరాల సబ్సిడీ", hi: "कृषि यंत्र सब्सिडी" },
    benefit: { en: "40% to 50% subsidy (up to ₹1.5L–₹3L) on Tractors, Power Tillers, Rotavators, Harvesters, and Drone Sprayers", te: "ట్రాక్టర్లు, పవర్ టిల్లర్లు, రోటవేటర్లు, హార్వెస్టర్లు మరియు డ్రోన్ స్ప్రేయర్లపై 40% నుండి 50% సబ్సిడీ (₹1.5 లక్షల నుండి ₹3 లక్షల వరకు)", hi: "ट्रैक्टर, पावर टिलर, रोटावेटर, हार्वेस्टर और ड्रोन स्प्रेयर पर 40% से 50% सब्सिडी (₹1.5 लाख से ₹3 लाख तक)" },
    subsidyRate: { en: "40% – 50% Capital Subsidy", te: "40% – 50% పరికరాల సబ్సిడీ", hi: "40% – 50% उपकरण सब्सिडी" },
    uses: {
      en: "Eliminates acute farm labor shortages, completes seedbed preparation and harvesting 5x faster, and enables establishing Custom Hiring Centers (CHCs) to earn regular rental income from nearby farmers.",
      te: "కూలీల కొరత సమస్యను తగ్గిస్తుంది, పొలం పనులు మరియు కోతలను 5 రెట్లు వేగంగా పూర్తి చేయవచ్చు. పరికరాలను ఇతరులకు అద్దెకు ఇవ్వడం ద్వారా (కస్టమ్ హైరింగ్ సెంటర్) నిరంతర ఆదాయం పొందవచ్చు.",
      hi: "मजदूरों की कमी की समस्या से राहत, खेत की तैयारी और कटाई 5 गुना तेजी से पूरी। पड़ोस के किसानों को किराए पर उपकरण देकर (कस्टम हायरिंग सेंटर) नियमित आमदनी कमाई जा सकती है।"
    },
    eligibility: {
      en: "All farmers, farmer producer groups (FPOs), and rural entrepreneurs with cultivable agricultural land. SC, ST, women, and small farmers receive priority and maximum subsidy.",
      te: "సాగు భూమి ఉన్న రైతులు, రైతు సంఘాలు (FPOలు) మరియు గ్రామీణ యువత. మహిళలు, ఎస్సీ/ఎస్టీ మరియు చిన్న రైతులకు గరిష్ట సబ్సిడీ ప్రాధాన్యత ఉంటుంది.",
      hi: "कृषि भूमि धारक सभी किसान, किसान उत्पादक समूह (FPO)। महिला, लघु, सीमांत और SC/ST किसानों को प्राथमिकता व अधिकतम सब्सिडी।"
    },
    whatToDo: {
      en: [
        "Step 1: Register on the Central Direct Benefit Transfer portal (agrimachinery.nic.in) or state mechanisation portal.",
        "Step 2: Select desired machinery type, manufacturing company, and authorized district dealer.",
        "Step 3: Upload required land documents, Aadhaar, and caste certificate (if claiming higher SC/ST/Women subsidy).",
        "Step 4: Receive administrative sanction order from District Agriculture Officer.",
        "Step 5: Purchase machinery from authorized dealer; subsidy amount is reimbursed directly via DBT to your bank account."
      ],
      te: [
        "దశ 1: కేంద్ర డీబీటీ పోర్టల్ agrimachinery.nic.in లేదా రాష్ట్ర వ్యవసాయ యాంత్రీకరణ పోర్టల్‌లో నమోదు చేసుకోండి.",
        "దశ 2: మీకు కావలసిన యంత్రం, కంపెనీ మోడల్ మరియు జిల్లాలోని అధీకృత డీలర్‌ను ఎంచుకోండి.",
        "దశ 3: పట్టాదార్ పాస్‌బుక్, ఆధార్ కార్డు మరియు కుల ధృవీకరణ పత్రాన్ని అప్‌లోడ్ చేయండి (మహిళలు, ఎస్సీ/ఎస్టీ రైతులకు గరిష్ట సబ్సిడీ).",
        "దశ 4: జిల్లా వ్యవసాయ అధికారి నుండి అనుమతి పత్రం (వర్క్ ఆర్డర్) అందుకోండి.",
        "దశ 5: డీలర్ వద్ద యంత్రాన్ని కొనుగోలు చేయండి; ప్రభుత్వం తనిఖీ చేసిన తర్వాత సబ్సిడీ మొత్తం నేరుగా మీ ఖాతాలో జమవుతుంది."
      ],
      hi: [
        "चरण 1: कृषि यंत्रीकरण पोर्टल agrimachinery.nic.in या राज्य कृषि पोर्टल पर ऑनलाइन पंजीकरण करें।",
        "चरण 2: अपनी आवश्यकतानुसार मशीन का प्रकार, मॉडल और अधिकृत स्थानीय डीलर का चयन करें।",
        "चरण 3: पट्टा पासबुक, आधार और जाति प्रमाण पत्र अपलोड करें (महिला/SC/ST किसानों को अधिकतम सब्सिडी)।",
        "चरण 4: जिला कृषि अधिकारी से प्रशासनिक स्वीकृति आदेश प्राप्त करें।",
        "चरण 5: डीलर से मशीन खरीदें; सत्यापन के बाद सब्सिडी सीधे बैंक खाते में डीबीटी द्वारा आएगी।"
      ]
    },
    docs: {
      en: [
        "Aadhaar Card",
        "Pattadar Land Passbook / RoR 1-B Record",
        "Bank Account Passbook (with active NPCI mapping)",
        "Caste Certificate (for SC/ST higher subsidy tier)",
        "Driving License (mandatory for tractors and self-propelled machinery)",
        "Quotation from authorized machinery dealer"
      ],
      te: [
        "ఆధార్ కార్డు",
        "పట్టాదార్ పాస్‌బుక్ / 1-B రికార్డు",
        "బ్యాంక్ ఖాతా పాస్‌బుక్ కాపీ",
        "కుల ధృవీకరణ పత్రం (ఎస్సీ/ఎస్టీ అదనపు సబ్సిడీకి)",
        "డ్రైవింగ్ లైసెన్స్ (ట్రాక్టర్లు మరియు స్వీయ-చోదక యంత్రాలకు)",
        "అధికారిక డీలర్ నుండి కొటేషన్"
      ],
      hi: [
        "आधार कार्ड",
        "पट्टादार पासबुक / 1-B खतौनी",
        "बैंक खाता पासबुक (डीबीटी लिंक्ड)",
        "जाति प्रमाण पत्र (SC/ST विशेष सब्सिडी हेतु)",
        "ड्राइविंग लाइसेंस (ट्रैक्टर व चालित मशीनों हेतु)",
        "अधिकृत डीलर से कोटेशन"
      ]
    },
    maxLand: 999,
    officialPortal: "https://agrimachinery.nic.in",
    helpline: "011-23382926 / 1800-180-1551",
    department: { en: "Mechanization and Technology Division, MoA&FW", te: "వ్యవసాయ యాంత్రీకరణ విభాగం", hi: "कृषि यंत्रीकरण एवं प्रौद्योगिकी प्रभाग" }
  },
  {
    id: "sc6",
    name: { en: "Kisan Credit Card (KCC) Scheme", te: "కిసాన్ క్రెడిట్ కార్డు (KCC) రాయితీ పంట రుణాలు", hi: "किसान क्रेडिट कार्ड (KCC) रियायती फसल ऋण" },
    category: { en: "Crop Credit & KCC", te: "పంట రుణాలు & KCC", hi: "फसल ऋण और केसीसी" },
    benefit: { en: "Institutional crop credit up to ₹3,00,000 at low 4% subsidized annual interest (with prompt repayment incentive)", te: "సకాలంలో చెల్లిస్తే కేవలం 4% రాయితీ వడ్డీకే ₹3,00,000 వరకు పంట రుణాలు", hi: "समय पर पुनर्भुगतान करने पर मात्र 4% रियायती ब्याज दर पर ₹3,00,000 तक फसल ऋण" },
    subsidyRate: { en: "Subsidized 4% Effective Interest Rate", te: "కేవలం 4% రాయితీ వడ్డీ రేటు", hi: "मात्र 4% रियायती ब्याज दर" },
    uses: {
      en: "Provides timely working capital for buying seeds, fertilizers, pesticides, harvesting labor, and post-harvest storage. Protects farmers from moneylenders charging 24%–36% interest. Includes built-in accidental insurance coverage.",
      te: "విత్తనాలు, ఎరువులు, పురుగుమందులు, కూలీలు మరియు నిల్వ ఖర్చుల కోసం తక్కువ వడ్డీతో పెట్టుబడిని అందిస్తుంది. అధిక వడ్డీ వ్యాపారుల బారి నుండి రైతులను కాపాడుతుంది. ఇందులో ఉచిత ప్రమాద బీమా సౌకర్యం కూడా ఉంటుంది.",
      hi: "उन्नत बीज, संतुलित खाद, कीटनाशक, कटाई और भंडारण के लिए समय पर सस्ती पूंजी मिलती है। साहूकारों के भारी ब्याज (24%–36%) से मुक्ति दिलाता है। इसमें दुर्घटना बीमा सुरक्षा भी शामिल है।"
    },
    eligibility: {
      en: "All individual farmers, joint cultivators, tenant farmers, oral lessees, and sharecroppers cultivating agricultural crops.",
      te: "వ్యవసాయ పంటలు పండించే రైతులు, ఉమ్మడి రైతులు, కౌలు రైతులు మరియు భాగస్వామ్య సాగుదారులు అందరూ.",
      hi: "फसल उगाने वाले सभी व्यक्तिगत किसान, संयुक्त ऋणदाता, पट्टेदार और बटाईदार किसान।"
    },
    whatToDo: {
      en: [
        "Step 1: Download the simple one-page KCC form from pmkisan.gov.in or obtain it from any Commercial / Grameena / Cooperative Bank branch.",
        "Step 2: Fill in cultivated land details, survey numbers, and crops planned for the season.",
        "Step 3: Attach Aadhaar, PAN card, land passbook, and crop sowing certificate.",
        "Step 4: Bank processes and sanctions credit limit within 14 days based on District Scale of Finance.",
        "Step 5: Receive your RuPay KCC ATM Card to withdraw cash or purchase fertilizers directly from point-of-sale machines."
      ],
      te: [
        "దశ 1: pmkisan.gov.in నుండి లేదా ఏదైనా గ్రామీణ/వాణిజ్య/సహకార బ్యాంకు శాఖ నుండి ఒక పేజీ KCC దరఖాస్తు ఫారమ్‌ను తీసుకోండి.",
        "దశ 2: మీ భూమి సర్వే నంబర్లు, విస్తీర్ణం మరియు మీరు పండించే పంటల వివరాలను పూరించండి.",
        "దశ 3: ఆధార్, పాన్ కార్డు, పట్టాదార్ పాస్‌బుక్ మరియు పంట సాగు ధృవీకరణ పత్రాలను జత చేయండి.",
        "దశ 4: బ్యాంక్ 14 రోజుల్లో మీ పంటల పరిమాణాన్ని బట్టి క్రెడిట్ పరిమితిని మంజూరు చేస్తుంది.",
        "దశ 5: ఎరువుల దుకాణాల్లో నేరుగా కొనుగోలు చేయడానికి లేదా నగదు విత్‌డ్రా చేసుకోవడానికి RuPay KCC ఏటీఎం కార్డును పొందండి."
      ],
      hi: [
        "चरण 1: pmkisan.gov.in से या किसी भी ग्रामीण/सहकारी/व्यावसायिक बैंक से एक पेज का KCC फॉर्म लें।",
        "चरण 2: अपनी कृषि भूमि, खसरा नंबर और बोई जाने वाली फसलों का विवरण भरें।",
        "चरण 3: आधार, पैन कार्ड, पट्टा पासबुक और बुवाई घोषणा पत्र संलग्न करें।",
        "चरण 4: बैंक 14 दिनों के भीतर फसल वित्त पैमाने के आधार पर क्रेडिट सीमा स्वीकृत करेगा।",
        "चरण 5: खाद-बीज खरीदने या नकदी निकालने के लिए RuPay KCC एटीएम कार्ड प्राप्त करें।"
      ]
    },
    docs: {
      en: [
        "Duly Filled KCC Application Form",
        "Aadhaar Card",
        "PAN Card (or Form 60)",
        "Pattadar Land Passbook / RoR 1-B / Land Revenue Tax Receipt",
        "Crop Sowing Certificate / VRO Adangal Extract",
        "2 Passport Size Photographs"
      ],
      te: [
        "పూర్తి చేసిన KCC దరఖాస్తు ఫారమ్",
        "ఆధార్ కార్డు",
        "పాన్ కార్డు (లేదా ఫారమ్ 60)",
        "పట్టాదార్ పాస్‌బుక్ / 1-B రికార్డు / భూమి పన్ను రసీదు",
        "పంట సాగు ధృవీకరణ పత్రం / పహాణీ కాపీ",
        "2 పాస్‌పోర్ట్ సైజు ఫోటోలు"
      ],
      hi: [
        "भरा हुआ केसीसी आवेदन पत्र",
        "आधार कार्ड",
        "पैन कार्ड (या फॉर्म 60)",
        "पट्टादार पासबुक / खतौनी / भू-राजस्व रसीद",
        "फसल बुवाई प्रमाण पत्र / खसरा प्रति",
        "2 पासपोर्ट साइज फोटो"
      ]
    },
    maxLand: 999,
    officialPortal: "https://www.myscheme.gov.in/schemes/kcc",
    helpline: "1800-180-1551 / 1800-115-526",
    department: { en: "Department of Financial Services & Ministry of Agriculture", te: "ఆర్థిక సేవల విభాగం & వ్యవసాయ మంత్రిత్వ శాఖ", hi: "वित्तीय सेवाएं विभाग एवं कृषि मंत्रालय" }
  },
  {
    id: "sc7",
    name: { en: "Soil Health Card Scheme", te: "సాయిల్ హెల్త్ కార్డు పథకం (ఉచిత నేల పరీక్ష)", hi: "मृदा स्वास्थ्य कार्ड योजना (निःशुल्क मिट्टी परीक्षण)" },
    category: { en: "Soil Health & Testing", te: "నేల పరీక్ష & పోషకాలు", hi: "मृदा स्वास्थ्य व परीक्षण" },
    benefit: { en: "100% Free laboratory testing of 12 soil nutrient parameters with tailored fertilizer advice", te: "12 నేల పోషకాలపై 100% ఉచిత ల్యాబ్ పరీక్ష మరియు పంటలవారీగా ఖచ్చితమైన ఎరువుల సిఫార్సులు", hi: "12 मिट्टी पोषक मानकों की 100% निःशुल्क जांच और फसल अनुसार सटीक खाद सलाह" },
    subsidyRate: { en: "100% Free Government Service", te: "100% ఉచిత ప్రభుత్వ సేవ", hi: "100% निःशुल्क सरकारी सेवा" },
    uses: {
      en: "Provides customized scientific fertilizer advice tailored to exact soil nutrient deficiencies. Prevents over-fertilization (like excessive Urea dumping) that ruins soil structure. Saves ₹2,000–₹4,000 per acre on wasted chemicals and enhances long-term soil organic health.",
      te: "మీ నేలలో లోపించిన పోషకాల ఆధారంగా ఖచ్చితమైన ఎరువుల సిఫార్సులను అందిస్తుంది. అధిక యూరియా వినియోగం వల్ల నేల పాడవకుండా మరియు డబ్బు వృథా కాకుండా కాపాడుతుంది. నేల సహజ సారాన్ని పునరుద్ధరిస్తుంది మరియు ఎకరాకు ₹2,000 నుండి ₹4,000 వరకు ఎరువుల ఖర్చును తగ్గిస్తుంది.",
      hi: "आपकी मिट्टी में पोषक तत्वों की कमी के अनुसार सटीक खाद की सिफारिशें मिलती हैं। अत्यधिक यूरिया के उपयोग से मिट्टी को खराब होने से बचाता है। मिट्टी की प्राकृतिक उर्वरता बढ़ाता है और प्रति एकड़ ₹2,000 से ₹4,000 तक खाद के खर्च में बचत कराता है।"
    },
    eligibility: {
      en: "All farmers across all districts in India cultivating agricultural or horticultural crops.",
      te: "భారతదేశంలోని అన్ని జిల్లాల్లో పంటలను సాగు చేసే రైతులందరూ.",
      hi: "भारत के सभी जिलों में खेती करने वाले सभी किसान।"
    },
    whatToDo: {
      en: [
        "Step 1: Collect soil samples in a 'V' shape from 8 to 10 random spots in your plot at 0–15 cm root depth.",
        "Step 2: Mix spot samples thoroughly in a tray, air-dry in shade, and pack 500g in a clean cloth bag.",
        "Step 3: Hand over sample with survey number to Village Agriculture Extension Officer (AEO) or nearest Krishi Vigyan Kendra (KVK).",
        "Step 4: Soil chemistry analysis is conducted at District Soil Testing Laboratory.",
        "Step 5: Receive your printed Soil Health Card and digital SMS with exact fertilizer and micro-nutrient recommendations."
      ],
      te: [
        "దశ 1: మీ పొలంలో 8 నుండి 10 చోట్ల 'V' ఆకారంలో 15 సెం.మీ లోతు వరకు మట్టి నమూనాలను సేకరించండి.",
        "దశ 2: సేకరించిన మట్టిని శుభ్రమైన పళ్ళెంలో కలిపి, నీడలో ఆరబెట్టి, 500 గ్రాముల మట్టిని శుభ్రమైన సంచిలో ప్యాక్ చేయండి.",
        "దశ 3: మీ సర్వే నంబర్, పంట వివరాలతో పాటు నమూనాను గ్రామ వ్యవసాయ అధికారి (AEO) లేదా కృషి విజ్ఞాన కేంద్రం (KVK)కు ఇవ్వండి.",
        "దశ 4: జిల్లా నేల పరీక్ష ప్రయోగశాలలో మట్టి నమూనా విశ్లేషణ చేయబడుతుంది.",
        "దశ 5: ముద్రిత సాయిల్ హెల్త్ కార్డును మరియు మీ పంటకు అవసరమైన ఎరువుల వివరాలను ఎస్ఎంఎస్ ద్వారా పొందండి."
      ],
      hi: [
        "चरण 1: अपने खेत में 8 से 10 अलग-अलग स्थानों से 'V' आकार में 0-15 सेमी गहराई से मिट्टी के नमूने एकत्र करें।",
        "चरण 2: सभी नमूनों को अच्छी तरह मिलाएं, छाया में सुखाएं और 500 ग्राम मिट्टी साफ थैली में पैक करें।",
        "चरण 3: सर्वे नंबर और फसल विवरण के साथ नमूना ग्राम कृषि अधिकारी या निकटतम कृषि विज्ञान केंद्र (KVK) में जमा करें।",
        "चरण 4: जिला मृदा परीक्षण प्रयोगशाला में मिट्टी के 12 मानकों की जांच की जाएगी।",
        "चरण 5: पोषक तत्वों और खाद की सटीक सिफारिशों के साथ अपना मुद्रित 'मृदा स्वास्थ्य कार्ड' प्राप्त करें।"
      ]
    },
    docs: {
      en: [
        "Aadhaar Card",
        "Land Survey Number & Khata Details",
        "Field Plot Location Details",
        "Previous Season Crop History Information"
      ],
      te: [
        "ఆధార్ కార్డు",
        "భూమి సర్వే నంబర్ మరియు ఖాతా వివరాలు",
        "పొలం స్థాన వివరాలు",
        "గత సీజన్ పంట చరిత్ర సమాచారం"
      ],
      hi: [
        "आधार कार्ड",
        "खसरा/सर्वे नंबर और खाता विवरण",
        "खेत की अवस्थिति विवरण",
        "पिछले मौसम की फसल इतिहास जानकारी"
      ]
    },
    maxLand: 999,
    officialPortal: "https://soilhealth.dac.gov.in",
    helpline: "011-24305591 / 1800-180-1551",
    department: { en: "Integrated Nutrient Management Division, MoA&FW", te: "సమగ్ర పోషక నిర్వహణ విభాగం, కేంద్ర వ్యవసాయ మంత్రిత్వ శాఖ", hi: "एकीकृत पोषक तत्व प्रबंधन प्रभाग, भारत सरकार" }
  },
  {
    id: "sc8",
    name: { en: "Rythu Bharosa / Rythu Bandhu Investment Support", te: "రైతు భరోసా / రైతు బంధు పెట్టుబడి సహాయం", hi: "रायथु भरोसा / रायथु बंधु निवेश सहायता" },
    category: { en: "Financial Aid & DBT", te: "ఆర్థిక సహాయం & DBT", hi: "वित्तीय सहायता और डीबीटी" },
    benefit: { en: "₹10,000 to ₹15,000 per acre per year direct investment assistance deposited before Kharif and Rabi seasons", te: "ఖరీఫ్ మరియు రబీ సీజన్ల ప్రారంభంలో ఎకరానికి సంవత్సరానికి ₹10,000 నుండి ₹15,000 పెట్టుబడి సహాయం", hi: "खरीफ और रबी सत्र से पहले प्रति एकड़ ₹10,000 से ₹15,000 की प्रत्यक्ष निवेश सहायता" },
    subsidyRate: { en: "100% Direct DBT Cash", te: "100% ప్రత్యక్ష నగదు బదిలీ", hi: "100% प्रत्यक्ष डीबीटी नकद" },
    uses: {
      en: "Upfront cash for seasonal land plowing, purchasing certified quality seeds, early basal fertilizers, and crop maintenance without taking loans from informal lenders.",
      te: "దుక్కి దున్నడం, నాణ్యమైన విత్తనాలు, ప్రాథమిక ఎరువులు మరియు పంట నిర్వహణ ఖర్చుల కోసం నేరుగా ఆర్థిక సహాయం అందిస్తుంది. అప్పుల భారాన్ని తగ్గిస్తుంది.",
      hi: "जुताई, प्रमाणित बीज, प्रारंभिक खाद और फसल रखरखाव के लिए समय पर अग्रिम नकद सहायता प्रदान करता है।"
    },
    eligibility: {
      en: "All land-owning farmers in the state holding valid digital Pattadar Passbooks.",
      te: "చెల్లుబాటు అయ్యే డిజిటల్ పట్టాదార్ పాస్‌బుక్ ఉన్న రాష్ట్రంలోని భూమి గల రైతులందరూ.",
      hi: "वैध डिजिटल पट्टा पासबुक धारक राज्य के सभी भूमि मालिक किसान।"
    },
    whatToDo: {
      en: [
        "Step 1: Ensure your land ownership details are updated on the state Dharani / Webland revenue portal.",
        "Step 2: Verify that your Aadhaar is seeded with your primary active bank account.",
        "Step 3: Agriculture Extension Officer verifies the eligible patta list in the village database.",
        "Step 4: Once seasonal disbursement begins, funds are transferred directly via RBI e-Kuber portal to your bank account.",
        "Step 5: Check DBT credit SMS on your registered phone number or verify through MeeSeva portal."
      ],
      te: [
        "దశ 1: మీ భూమి యాజమాన్య వివరాలు రాష్ట్ర ధరణి / వెబ్‌ల్యాండ్ రెవెన్యూ పోర్టల్‌లో నమోదై ఉన్నాయని నిర్ధారించుకోండి.",
        "దశ 2: మీ ఆధార్ కార్డు మీ బ్యాంక్ ఖాతాతో సీడ్ చేయబడిందో లేదో తనిఖీ చేయండి.",
        "దశ 3: గ్రామ వ్యవసాయ విస్తరణ అధికారి (AEO) అర్హులైన పట్టాదారుల జాబితాను ధృవీకరిస్తారు.",
        "దశ 4: సీజన్ ప్రారంభంలో నిధులు నేరుగా మీ బ్యాంక్ ఖాతాకు బదిలీ చేయబడతాయి.",
        "దశ 5: మీ రిజిస్టర్డ్ మొబైల్ నంబర్‌కు వచ్చే ఎస్ఎంఎస్ లేదా మీసేవా ద్వారా క్రెడిట్ స్థితిని తనిఖీ చేయండి."
      ],
      hi: [
        "चरण 1: सुनिश्चित करें कि आपका भूमि स्वामित्व राज्य धरणी/वेबलैंड पोर्टल पर सही दर्ज है।",
        "चरण 2: जांचें कि आपका आधार कार्ड आपके बैंक खाते से सक्रिय रूप से लिंक है।",
        "चरण 3: कृषि विस्तार अधिकारी ग्राम स्तर पर पात्र पट्टाधारकों की सूची सत्यापित करते हैं।",
        "चरण 4: धनराशि सीधे आपके बैंक खाते में ई-कुबेर प्रणाली द्वारा भेजी जाती है।",
        "चरण 5: अपने पंजीकृत मोबाइल पर आए एसएमएस या सेवा केंद्र से भुगतान की पुष्टि करें।"
      ]
    },
    docs: {
      en: [
        "Digital Pattadar Passbook / 1-B Record",
        "Aadhaar Card",
        "Bank Account Passbook (with IFSC and Aadhaar seeding)",
        "Mobile Number registered with Aadhaar"
      ],
      te: [
        "డిజిటల్ పట్టాదార్ పాస్‌బుక్ / 1-B రికార్డు",
        "ఆధార్ కార్డు",
        "బ్యాంక్ ఖాతా పాస్‌బుక్ (IFSC మరియు ఆధార్ సీడింగ్‌తో)",
        "ఆధార్‌తో నమోదైన మొబైల్ నంబర్"
      ],
      hi: [
        "डिजिटल पट्टा पासबुक / 1-B नकल",
        "आधार कार्ड",
        "बैंक पासबुक (IFSC व आधार लिंक्ड)",
        "आधार से जुड़ा मोबाइल नंबर"
      ]
    },
    maxLand: 999,
    officialPortal: "https://rythubandhu.telangana.gov.in",
    helpline: "040-23383520 / 1800-425-3536",
    department: { en: "State Department of Agriculture", te: "రాష్ట్ర వ్యవసాయ శాఖ", hi: "राज्य कृषि विभाग" }
  },
];

export const CROP_RULES = {
  cotton: { next: { en: "Chickpea (Rabi)", te: "శనగలు (రబీ)", hi: "चना (रबी)" }, alt: { en: "Red gram (Tur)", te: "కందులు (తుర్)", hi: "अरहर (तुअर)" },
    reason: { en: "Legumes fix nitrogen in the soil after cotton, improving fertility for the next season.", te: "పత్తి తర్వాత పప్పుధాన్యాలు నేలలో నత్రజనిని స్థిరీకరిస్తాయి, తద్వారా తదుపరి సీజన్‌కు సారవంతం పెరుగుతుంది.", hi: "कपास के बाद दलहनी फसलें मिट्टी में नाइट्रोजन स्थिर करती हैं, जिससे अगले सीज़न की उर्वरता बढ़ती है।" },
    duration: { en: "100–120 days", te: "100–120 రోజులు", hi: "100–120 दिन" },
    fert: { en: "DAP 50 kg/acre at sowing, Urea 25 kg/acre at 30 days", te: "విత్తే సమయంలో DAP 50 కిలోలు/ఎకరం, 30 రోజులకు యూరియా 25 కిలోలు/ఎకరం", hi: "बुवाई पर DAP 50 किलो/एकड़, 30 दिन पर यूरिया 25 किलो/एकड़" },
    water: { en: "3–4 irrigations, low water need", te: "3–4 నీటిపారుదలలు, తక్కువ నీటి అవసరం", hi: "3–4 सिंचाई, कम पानी की आवश्यकता" } },
  chickpea: { next: { en: "Cotton (Kharif)", te: "పత్తి (ఖరీఫ్)", hi: "कपास (खरीफ)" }, alt: { en: "Maize", te: "మొక్కజొన్న", hi: "मक्का" },
    reason: { en: "Cotton uses the residual nitrogen left behind by chickpea and suits the black soil well.", te: "పత్తి శనగలు వదిలిన మిగిలిన నత్రజనిని వినియోగించుకుంటుంది మరియు నల్ల నేలకు బాగా సరిపోతుంది.", hi: "कपास चने से बची हुई नाइट्रोजन का उपयोग करता है और काली मिट्टी के लिए उपयुक्त है।" },
    duration: { en: "150–180 days", te: "150–180 రోజులు", hi: "150–180 दिन" },
    fert: { en: "Urea 50 kg/acre split in 2 doses, DAP 40 kg/acre", te: "యూరియా 50 కిలోలు/ఎకరం 2 మోతాదులలో, DAP 40 కిలోలు/ఎకరం", hi: "यूरिया 50 किलो/एकड़ 2 खुराक में, DAP 40 किलो/एकड़" },
    water: { en: "6–8 irrigations depending on rainfall", te: "వర్షపాతాన్ని బట్టి 6–8 నీటిపారుదలలు", hi: "वर्षा के अनुसार 6–8 सिंचाई" } },
  paddy: { next: { en: "Black gram / Green gram", te: "మినుములు / పెసలు", hi: "उड़द / मूंग" }, alt: { en: "Vegetables (tomato, brinjal)", te: "కూరగాయలు (టమాటా, వంకాయ)", hi: "सब्ज़ियाँ (टमाटर, बैंगन)" },
    reason: { en: "Short duration pulses restore soil structure after paddy's continuous flooding.", te: "వరి యొక్క నిరంతర నీటి ముంపు తర్వాత తక్కువ కాల పప్పుధాన్యాలు నేల నిర్మాణాన్ని పునరుద్ధరిస్తాయి.", hi: "धान की लगातार बाढ़ के बाद कम अवधि की दलहनी फसलें मिट्टी की संरचना बहाल करती हैं." },
    duration: { en: "60–90 days", te: "60–90 రోజులు", hi: "60–90 दिन" },
    fert: { en: "Minimal — pulses fix their own nitrogen", te: "కనిష్టం — పప్పుధాన్యాలు తమ నత్రజనిని తామే స్థిరీకరిస్తాయి", hi: "न्यूनतम — दलहन अपनी नाइट्रोजन स्वयं स्थिर करते हैं" },
    water: { en: "2–3 light irrigations", te: "2–3 తేలికపాటి నీటిపారుదలలు", hi: "2–3 हल्की सिंचाई" } },
  maize: { next: { en: "Groundnut", te: "వేరుశెనగ", hi: "मूंगफली" }, alt: { en: "Sunflower", te: "పొద్దుతిరుగుడు", hi: "सूरजमुखी" },
    reason: { en: "Groundnut breaks the pest cycle common to cereals and adds nitrogen back to soil.", te: "వేరుశెనగ ధాన్యపు పంటలకు సాధారణమైన పురుగు చక్రాన్ని విచ్ఛిన్నం చేసి నేలకు నత్రజనిని తిరిగి జోడిస్తుంది.", hi: "मूंगफली अनाज की सामान्य कीट श्रृंखला को तोड़ती है और मिट्टी में नाइट्रोजन वापस जोड़ती है।" },
    duration: { en: "100–110 days", te: "100–110 రోజులు", hi: "100–110 दिन" },
    fert: { en: "SSP 40 kg/acre, gypsum 20 kg/acre", te: "SSP 40 కిలోలు/ఎకరం, జిప్సం 20 కిలోలు/ఎకరం", hi: "SSP 40 किलो/एकड़, जिप्सम 20 किलो/एकड़" },
    water: { en: "4–5 irrigations, moderate need", te: "4–5 నీటిపారుదలలు, మధ్యస్థ అవసరం", hi: "4–5 सिंचाई, मध्यम आवश्यकता" } },
  default: { next: { en: "Red gram (Tur)", te: "కందులు (తుర్)", hi: "अरहर (तुअर)" }, alt: { en: "Groundnut", te: "వేరుశెనగ", hi: "मूंगफली" },
    reason: { en: "A legume rotation is generally recommended to restore soil nitrogen and break pest cycles.", te: "నేల నత్రజనిని పునరుద్ధరించడానికి మరియు పురుగు చక్రాలను విచ్ఛిన్నం చేయడానికి సాధారణంగా పప్పుధాన్య మార్పిడి సిఫార్సు చేయబడుతుంది.", hi: "मिट्टी की नाइट्रोजन बहाल करने और कीट चक्र तोड़ने के लिए आम तौर पर दलहनी फसल चक्र की सिफ़ारिश की जाती है।" },
    duration: { en: "120–150 days", te: "120–150 రోజులు", hi: "120–150 दिन" },
    fert: { en: "DAP 40 kg/acre at sowing", te: "విత్తే సమయంలో DAP 40 కిలోలు/ఎకరం", hi: "बुवाई पर DAP 40 किलो/एकड़" },
    water: { en: "Moderate — 4–5 irrigations", te: "మధ్యస్థం — 4–5 నీటిపారుదలలు", hi: "मध्यम — 4–5 सिंचाई" } },
};

export const FERTILIZER_DB = {
  cotton: {
    type: { en: "Urea + DAP + MOP (NPK mix)", te: "యూరియా + DAP + MOP (NPK మిశ్రమం)", hi: "यूरिया + DAP + MOP (NPK मिश्रण)" },
    qty: { en: "Urea 100 kg/acre, DAP 50 kg/acre, MOP 25 kg/acre (split over season)", te: "యూరియా 100 కిలోలు/ఎకరం, DAP 50 కిలోలు/ఎకరం, MOP 25 కిలోలు/ఎకరం (సీజన్‌లో విభజించి)", hi: "यूरिया 100 किलो/एकड़, DAP 50 किलो/एकड़, MOP 25 किलो/एकड़ (सीज़न में बाँटकर)" },
    timing: { en: "Basal dose at sowing, top dose at 30 and 60 days", te: "విత్తే సమయంలో ప్రాథమిక మోతాదు, 30 మరియు 60 రోజులకు టాప్ మోతాదు", hi: "बुवाई पर आधार खुराक, 30 और 60 दिन पर टॉप खुराक" },
    method: { en: "Broadcast + place near root zone, irrigate after application", te: "వెదజల్లడం + వేరు ప్రాంతానికి దగ్గరగా వేయడం, వేసిన తర్వాత నీరు పెట్టండి", hi: "छिड़काव + जड़ क्षेत्र के पास रखें, डालने के बाद सिंचाई करें" },
    chemical: {
      type: { en: "Urea + DAP + MOP (NPK Complex)", te: "యూరియా + DAP + MOP (NPK మిశ్రమం)", hi: "यूरिया + DAP + MOP (NPK मिश्रण)" },
      qty: { en: "Urea 100 kg/acre, DAP 50 kg/acre, MOP 25 kg/acre", te: "యూరియా 100 కిలోలు/ఎకరం, DAP 50 కిలోలు/ఎకరం, MOP 25 కిలోలు/ఎకరం", hi: "यूरिया 100 किलो/एकड़, DAP 50 किलो/एकड़, MOP 25 किलो/एकड़" },
      timing: { en: "Basal dose at sowing, top dose at 30 and 60 days", te: "విత్తే సమయంలో ప్రాథమిక మోతాదు, 30 మరియు 60 రోజులకు టాప్ మోతాదు", hi: "बुवाई पर आधार खुराक, 30 और 60 दिन पर टॉप खुराक" },
      method: { en: "Broadcast near root zone, irrigate immediately", te: "వేరు ప్రాంతానికి దగ్గరగా వేయండి, వెంటనే నీరు పెట్టండి", hi: "जड़ क्षेत्र के पास डालें, तुरंत सिंचाई करें" }
    },
    organic: {
      type: { en: "Vermicompost + Neem Cake + Jeevamrutha", te: "వర్మీకంపోస్ట్ + వేప పిండి + జీవామృతం", hi: "वर्मीकंपोस्ट + नीम खली + जीवामृत" },
      qty: { en: "Vermicompost 2 tonnes/acre, Neem cake 150 kg/acre, Jeevamrutha 200 L/acre", te: "వర్మీకంపోస్ట్ 2 టన్నులు/ఎకరం, వేప పిండి 150 కిలోలు/ఎకరం, జీవామృతం 200 లీటర్లు/ఎకరం", hi: "वर्मीकंपोस्ट 2 टन/एकड़, नीम खली 150 किलो/एकड़, जीवामृत 200 लीटर/एकड़" },
      timing: { en: "Basal during land prep; spray Jeevamrutha every 21 days", te: "దుక్కి సమయంలో వర్మీకంపోస్ట్; ప్రతి 21 రోజులకు జీవామృతం పిచికారీ", hi: "खेत की तैयारी में कंपोस्ट; हर 21 दिन में जीवामृत छिड़काव" },
      method: { en: "Mix into topsoil during ploughing; drench soil with Jeevamrutha", te: "దున్నుతున్నప్పుడు కలియదున్నండి; నేలను జీవామృతంతో తడపండి", hi: "जुताई में मिट्टी में मिलाएं; जीवामृत से सींचें" },
      benefits: { en: "Improves soil humus, increases boll weight, and repels sucking pests naturally", te: "నేల సారాన్ని పెంచుతుంది, కాయ బరువు పెంచుతుంది, పురుగుల నిరోధకతను ఇస్తుంది", hi: "मिट्टी की उर्वरता बढ़ाता है, गूलर का वजन बढ़ाता है और कीटों से सुरक्षा देता है" }
    }
  },
  chickpea: {
    type: { en: "DAP + Rhizobium culture", te: "DAP + రైజోబియం కల్చర్", hi: "DAP + राइज़ोबियम कल्चर" },
    qty: { en: "DAP 40 kg/acre, seed treatment with Rhizobium culture", te: "DAP 40 కిలోలు/ఎకరం, రైజోబియం కల్చర్‌తో విత్తన శుద్ధి", hi: "DAP 40 किलो/एकड़, राइज़ोबियम कल्चर से बीज उपचार" },
    timing: { en: "Full dose at sowing", te: "విత్తే సమయంలో పూర్తి మోతాదు", hi: "बुवाई पर पूरी खुराक" },
    method: { en: "Basal placement below seed line", te: "విత్తన రేఖకు దిగువన ప్రాథమిక ఉంపు", hi: "बीज रेखा के नीचे आधार में रखें" },
    chemical: {
      type: { en: "DAP (18:46:0) + Single Super Phosphate (SSP)", te: "DAP (18:46:0) + సింగిల్ సూపర్ ఫాస్ఫేట్ (SSP)", hi: "DAP (18:46:0) + सिंगल सुपर फॉस्फेट (SSP)" },
      qty: { en: "DAP 40 kg/acre, SSP 25 kg/acre at sowing", te: "విత్తే సమయంలో DAP 40 కిలోలు/ఎకరం, SSP 25 కిలోలు/ఎకరం", hi: "बुवाई पर DAP 40 किलो/एकड़, SSP 25 किलो/एकड़" },
      timing: { en: "Full basal dose at sowing time", te: "విత్తే సమయంలో పూర్తి ప్రాథమిక మోతాదు", hi: "बुवाई के समय पूरी आधार खुराक" },
      method: { en: "Drill 4-5 cm below seed depth", te: "విత్తనం కింద 4-5 సెం.మీ లోతులో డ్రిల్ చేయండి", hi: "बीज से 4-5 सेमी नीचे ड्रिल करें" }
    },
    organic: {
      type: { en: "Farmyard Manure (FYM) + Rhizobium & PSB Bio-fertilizers", te: "పశువుల ఎరువు (FYM) + రైజోబియం & PSB జీవ ఎరువులు", hi: "गोबर की खाद (FYM) + राइज़ोबियम और PSB जैव उर्वरक" },
      qty: { en: "Well-decomposed FYM 2.5 tonnes/acre, Rhizobium 250g/10kg seed", te: "పశువుల ఎరువు 2.5 టన్నులు/ఎకరం, రైజోబియం 250 గ్రా/10 కిలోల విత్తనానికి", hi: "सड़ी गोबर खाद 2.5 टन/एकड़, राइज़ोबियम 250 ग्राम/10 किलो बीज" },
      timing: { en: "Seed inoculation before sowing; FYM 15 days prior", te: "విత్తే ముందు విత్తన శుద్ధి; 15 రోజుల ముందు పశువుల ఎరువు", hi: "बुवाई से पहले बीज उपचार; 15 दिन पहले गोबर खाद" },
      method: { en: "Seed treatment with jaggery slurry; incorporate FYM into soil", te: "బెల్లం పాకంతో విత్తన శుద్ధి చేయండి; నేలలో పశువుల ఎరువు కలపండి", hi: "गुड़ के घोल से बीज उपचारित करें; गोबर खाद मिट्टी में मिलाएं" },
      benefits: { en: "Increases root nodulation, fixes atmospheric nitrogen naturally, enriches soil health", te: "వేరు బుడిపెల సంఖ్యను పెంచుతుంది, గాల్లోని నత్రజనిని సహజంగా స్థిరీకరిస్తుంది", hi: "जड़ों में गांठें बढ़ाता है, वायुमंडलीय नाइट्रोजन को स्थिर करता है" }
    }
  },
  paddy: {
    type: { en: "Urea + SSP + MOP", te: "యూరియా + SSP + MOP", hi: "यूरिया + SSP + MOP" },
    qty: { en: "Urea 120 kg/acre, SSP 60 kg/acre, MOP 40 kg/acre", te: "యూరియా 120 కిలోలు/ఎకరం, SSP 60 కిలోలు/ఎకరం, MOP 40 కిలోలు/ఎకరం", hi: "यूरिया 120 किलो/एकड़, SSP 60 किलो/एकड़, MOP 40 किलो/एकड़" },
    timing: { en: "Basal + 3 top dressings at tillering, panicle initiation, flowering", te: "ప్రాథమిక + దుబ్బుచేయు దశ, వెన్ను ఏర్పాటు, పూత దశలలో 3 టాప్ డ్రెస్సింగ్‌లు", hi: "आधार + कल्ले फूटने, बाली बनने, फूल आने पर 3 टॉप ड्रेसिंग" },
    method: { en: "Broadcast into standing water, drain briefly after", te: "నిలిచిన నీటిలో వెదజల్లండి, తర్వాత కొద్దిసేపు నీరు తీసివేయండి", hi: "खड़े पानी में छिड़काव करें, बाद में थोड़ी देर पानी निकाल दें" },
    chemical: {
      type: { en: "Urea + SSP + MOP + Zinc Sulphate", te: "యూరియా + SSP + MOP + జింక్ సల్ఫేట్", hi: "यूरिया + SSP + MOP + जिंक सल्फेट" },
      qty: { en: "Urea 120 kg/acre, SSP 60 kg/acre, MOP 40 kg/acre, ZnSO4 10 kg/acre", te: "యూరియా 120 కిలోలు/ఎకరం, SSP 60 కిలోలు/ఎకరం, MOP 40 కిలోలు/ఎకరం, జింక్ 10 కిలోలు/ఎకరం", hi: "यूरिया 120 किलो/एकड़, SSP 60 किलो/एकड़, MOP 40 किलो/एकड़, ज़िंक 10 किलो/एकड़" },
      timing: { en: "Basal at puddling, split Urea at 21, 42, and 60 DAT", te: "దంపు సమయంలో ప్రాథమికం, నాటిన 21, 42, 60 రోజులకు యూరియా విభజించి వేయండి", hi: "रोपाई पर आधार, 21, 42 और 60 दिन पर यूरिया विभाजन" },
      method: { en: "Broadcast evenly in shallow standing water; withhold drainage for 24h", te: "తక్కువ నీరు ఉన్నప్పుడు వెదజల్లండి; 24 గంటల వరకు నీరు ఉంచండి", hi: "हल्के खड़े पानी में डालें; 24 घंटे पानी न निकालें" }
    },
    organic: {
      type: { en: "Azolla + Green Manuring (Dhaincha) + Ghanajeevamrutha", te: "అజోల్లా + పచ్చిరొట్ట ఎరువు (జీలుగు) + ఘనజీవామృతం", hi: "अज़ोला + हरी खाद (ढैंचा) + घनजीवामृत" },
      qty: { en: "Dhaincha 15 kg/acre seeds, Azolla 400 kg/acre, Ghanajeevamrutha 250 kg/acre", te: "జీలుగు 15 కిలోలు/ఎకరం, అజోల్లా 400 కిలోలు/ఎకరం, ఘనజీవామృతం 250 కిలోలు/ఎకరం", hi: "ढैंचा 15 किलो/एकड़, अज़ोला 400 किलो/एकड़, घनजीवामृत 250 किलो/एकड़" },
      timing: { en: "Incorporate green manure 10 days before transplanting; release Azolla 7 DAT", te: "నాటడానికి 10 రోజుల ముందు పచ్చిరొట్ట కలియదున్నండి; నాటిన 7 రోజులకు అజోల్లా", hi: "रोपाई से 10 दिन पहले हरी खाद दबाएँ; 7 दिन बाद अज़ोला डालें" },
      method: { en: "Incorporate green manure into puddle; broadcast Azolla in standing water", te: "దంపులో పచ్చిరొట్ట కలియదున్నండి; నిలిచిన నీటిలో అజోల్లా వెదజల్లండి", hi: "रोपाई में हरी खाद मिलाएं; खड़े पानी में अज़ोला फैलाएं" },
      benefits: { en: "Saves up to 30% synthetic nitrogen, cools root temperature, and suppresses weeds", te: "30% రసాయన నత్రజనిని ఆదా చేస్తుంది, కలుపు అణచివేస్తుంది, నేల సారాన్ని పెంచుతుంది", hi: "30% रासायनिक नाइट्रोजन बचाता है, खरपतवार दबाता है" }
    }
  },
  maize: {
    type: { en: "Urea + SSP + Zinc Sulphate", te: "యూరియా + SSP + జింక్ సల్ఫేట్", hi: "यूरिया + SSP + ज़िंक सल्फेट" },
    qty: { en: "Urea 110 kg/acre, SSP 50 kg/acre, Zinc Sulphate 10 kg/acre", te: "యూరియా 110 కిలోలు/ఎకరం, SSP 50 కిలోలు/ఎకరం, జింక్ సల్ఫేట్ 10 కిలోలు/ఎకరం", hi: "यूरिया 110 किलो/एकड़, SSP 50 किलो/एकड़, ज़िंक सल्फेट 10 किलो/एकड़" },
    timing: { en: "Basal at sowing, top dose at knee-high stage", te: "విత్తే సమయంలో ప్రాథమికం, మోకాలి ఎత్తు దశలో టాప్ మోతాదు", hi: "बुवाई पर आधार, घुटने-ऊँची अवस्था पर टॉप खुराक" },
    method: { en: "Band placement 5cm from seed row", te: "విత్తన వరుస నుండి 5cm దూరంలో బ్యాండ్ ఉంపు", hi: "बीज पंक्ति से 5cm दूरी पर बैंड में रखें" },
    chemical: {
      type: { en: "Urea + DAP + Potash (MOP) + Zinc Sulphate", te: "యూరియా + DAP + పొటాష్ (MOP) + జింక్ సల్ఫేట్", hi: "यूरिया + DAP + पोटाश (MOP) + जिंक सल्फेट" },
      qty: { en: "Urea 110 kg/acre, DAP 50 kg/acre, MOP 30 kg/acre, ZnSO4 10 kg/acre", te: "యూరియా 110 కిలోలు/ఎకరం, DAP 50 కిలోలు/ఎకరం, MOP 30 కిలోలు/ఎకరం, జింక్ 10 కిలోలు/ఎకరం", hi: "यूरिया 110 किलो/एकड़, DAP 50 किलो/एकड़, MOP 30 किलो/एकड़, ज़िंक 10 किलो/एकड़" },
      timing: { en: "Basal at sowing, 2nd dose at knee-high, 3rd dose at tasseling", te: "విత్తే సమయంలో ప్రాథమికం, మోకాలి ఎత్తులో 2వది, కంకి దశలో 3వ మోతాదు", hi: "बुवाई पर आधार, घुटने पर दूसरी, भुट्टे पर तीसरी खुराक" },
      method: { en: "Band placement 5cm away from plant line; cover with soil", te: "మొక్కల వరుసకు 5 సెం.మీ దూరంలో వేసి మట్టితో కప్పండి", hi: "पौधों से 5 सेमी दूर कतार में डालें और ढकें" }
    },
    organic: {
      type: { en: "Enriched Farmyard Manure + Panchagavya + Bio NPK", te: "సుసంపన్న పశువుల ఎరువు + పంచగవ్య + బయో NPK", hi: "समृद्ध गोबर खाद + पंचगव्य + बायो NPK" },
      qty: { en: "FYM 3 tonnes/acre, Panchagavya 3% foliar spray, Bio NPK 2 kg/acre", te: "పశువుల ఎరువు 3 టన్నులు/ఎకరం, పంచగవ్య 3% పిచికారీ, బయో NPK 2 కిలోలు/ఎకరం", hi: "गोबर खाद 3 टन/एकड़, पंचगव्य 3% छिड़काव, बायो NPK 2 किलो/एकड़" },
      timing: { en: "FYM at last ploughing; spray Panchagavya at 30, 45, and 60 days", te: "చివరి దుక్కిలో పశువుల ఎరువు; 30, 45, 60 రోజులకు పంచగవ్య", hi: "अंतिम जुताई में खाद; 30, 45 और 60 दिन पर पंचगव्य" },
      method: { en: "Mix Bio-NPK with moist FYM; spray Panchagavya early morning", te: "బయో-NPKని పశువుల ఎరువుతో కలిపి వేయండి; ఉదయాన్నే పంచగవ్య పిచికారీ", hi: "बायो-NPK को खाद में मिलाकर डालें; सुबह पंचगव्य छिड़कें" },
      benefits: { en: "Enriches cob grain filling, improves drought resilience and sweet flavor", te: "కంకి గింజ నిండడాన్ని పెంచుతుంది, కరువు తట్టుకునే శక్తిని ఇస్తుంది", hi: "दानों का भराव बढ़ाता है, सूखा सहन करने की क्षमता देता है" }
    }
  },
  default: {
    type: { en: "Balanced NPK (19:19:19)", te: "సమతుల్య NPK (19:19:19)", hi: "संतुलित NPK (19:19:19)" },
    qty: { en: "50 kg/acre as a general starting point", te: "సాధారణ ప్రారంభ బిందువుగా 50 కిలోలు/ఎకరం", hi: "सामान्य शुरुआती बिंदु के रूप में 50 किलो/एकड़" },
    timing: { en: "Apply at sowing and again at mid-growth", te: "విత్తే సమయంలో మరియు మధ్య పెరుగుదల దశలో మళ్ళీ వేయండి", hi: "बुवाई पर और मध्य-वृद्धि पर फिर से डालें" },
    method: { en: "Broadcast evenly and irrigate lightly after", te: "సమానంగా వెదజల్లి, తర్వాత తేలికగా నీరు పెట్టండి", hi: "समान रूप से छिड़कें और बाद में हल्की सिंचाई करें" },
    chemical: {
      type: { en: "Balanced Complex NPK (19:19:19 or 20:20:0:13)", te: "సమతుల్య NPK (19:19:19 లేదా 20:20:0:13)", hi: "संतुलित NPK (19:19:19 या 20:20:0:13)" },
      qty: { en: "50-75 kg/acre based on soil fertility test", te: "భూసార పరీక్ష ఆధారంగా 50-75 కిలోలు/ఎకరం", hi: "मिट्टी परीक्षण के अनुसार 50-75 किलो/एकड़" },
      timing: { en: "50% basal at planting, remaining 50% during active vegetative growth", te: "50% నాటే సమయంలో ప్రాథమికం, మిగిలిన 50% ఎదుగుదల దశలో", hi: "50% बुवाई के समय, शेष 50% वानस्पतिक वृद्धि के समय" },
      method: { en: "Incorporate into moist root zone", te: "తేమగా ఉన్న వేరు భాగంలో కలపండి", hi: "नमी वाले जड़ क्षेत्र में मिलाएं" }
    },
    organic: {
      type: { en: "Well-rotted Compost + Vermicompost + Liquid Jeevamrutha", te: "మంచి కంపోస్ట్ + వర్మీకంపోస్ట్ + ద్రవ జీవామృతం", hi: "सड़ी कंपोस्ट + वर्मीकंपोस्ट + तरल जीवामृत" },
      qty: { en: "Compost 2 tonnes/acre, Jeevamrutha 200 Litres/acre every month", te: "కంపోస్ట్ 2 టన్నులు/ఎకరం, ప్రతి నెలా జీవామృతం 200 లీటర్లు/ఎకరం", hi: "कंपोस्ट 2 टन/एकड़, प्रति माह जीवामृत 200 लीटर/एकड़" },
      timing: { en: "Basal during field preparation + fertigate every 20-30 days", te: "భూమి తయారీ సమయంలో ప్రాథమికం + ప్రతి 20-30 రోజులకు సాగునీటితో", hi: "खेत की तैयारी के समय + हर 20-30 दिन में सिंचाई के साथ" },
      method: { en: "Mix into soil bed and irrigate with liquid bio-culture", te: "మట్టిలో కలిపి జీవ ద్రావణంతో సాగునీరు అందించండి", hi: "मिट्टी में मिलाएं और जैविक घोल से सींचें" },
      benefits: { en: "Restores organic carbon, enhances beneficial microbes, builds long-term fertility", te: "సేంద్రీయ కర్బనాన్ని పెంచుతుంది, మేలు చేసే సూక్ష్మజీవులను వృద్ధి చేస్తుంది", hi: "जैविक कार्बन बढ़ाता है, लाभकारी सूक्ष्मजीव बढ़ाता है और टिकाऊ उत्पादकता देता है" }
    }
  }
};

export const PEST_RESULTS = [
  { pest: { en: "Pink Bollworm", te: "గులాబీ కాయతొలుచు పురుగు", hi: "गुलाबी सुंडी" }, confidence: 87,
    symptoms: { en: "Small holes in bolls, pink larvae inside, rosette flowers", te: "కాయలలో చిన్న రంధ్రాలు, లోపల గులాబీ లార్వాలు, రోసెట్ పువ్వులు", hi: "गूलर में छोटे छेद, अंदर गुलाबी सुंडी, फूल गुच्छेदार" },
    action: { en: "Remove and destroy affected bolls immediately", te: "ప్రభావిత కాయలను వెంటనే తీసివేసి నాశనం చేయండి", hi: "प्रभावित गूलर तुरंत हटाकर नष्ट करें" },
    treatment: { en: "Spray Profenophos 50EC @ 2ml/litre, install pheromone traps", te: "ప్రోఫెనోఫాస్ 50EC @ 2ml/లీటరు పిచికారీ చేయండి, ఫెరోమోన్ ఉచ్చులు అమర్చండి", hi: "प्रोफ़ेनोफ़ॉस 50EC @ 2ml/लीटर छिड़कें, फेरोमोन ट्रैप लगाएँ" },
    prevention: { en: "Use pheromone traps early, avoid late sowing, destroy crop residue", te: "ముందుగానే ఫెరోమోన్ ఉచ్చులు వాడండి, ఆలస్యంగా విత్తడం మానుకోండి, పంట అవశేషాలను నాశనం చేయండి", hi: "जल्दी फेरोमोन ट्रैप लगाएँ, देर से बुवाई से बचें, फसल अवशेष नष्ट करें" } },
  { pest: { en: "Leaf Curl Virus", te: "ఆకు ముడత వైరస్", hi: "पत्ती मरोड़ विषाणु" }, confidence: 79,
    symptoms: { en: "Upward curling of leaves, thickened veins, stunted growth", te: "ఆకులు పైకి ముడుచుకోవడం, మందపాటి ఈనెలు, ఎదుగుదల ఆగిపోవడం", hi: "पत्तियों का ऊपर मुड़ना, मोटी नसें, बढ़वार रुकना" },
    action: { en: "Remove and destroy infected plants to stop spread", te: "వ్యాప్తి ఆపడానికి సోకిన మొక్కలను తీసివేసి నాశనం చేయండి", hi: "फैलाव रोकने के लिए संक्रमित पौधे हटाकर नष्ट करें" },
    treatment: { en: "Control whitefly vector with Imidacloprid @ 0.5ml/litre", te: "ఇమిడాక్లోప్రిడ్ @ 0.5ml/లీటరుతో తెల్లదోమను నియంత్రించండి", hi: "इमिडाक्लोप्रिड @ 0.5ml/लीटर से सफ़ेद मक्खी को नियंत्रित करें" },
    prevention: { en: "Use resistant varieties, yellow sticky traps for whitefly", te: "నిరోధక రకాలు వాడండి, తెల్లదోమ కోసం పసుపు జిగురు ఉచ్చులు వాడండి", hi: "प्रतिरोधी किस्में लगाएँ, सफ़ेद मक्खी के लिए पीले चिपचिपे ट्रैप लगाएँ" } },
  { pest: { en: "Aphid Infestation", te: "పేను పురుగుల బెడద", hi: "माहू (एफ़िड) प्रकोप" }, confidence: 92,
    symptoms: { en: "Clusters of small insects on new growth, sticky honeydew, sooty mould", te: "కొత్త చిగుళ్లపై చిన్న పురుగుల గుంపులు, జిగురు తేనె, నల్ల బూజు", hi: "नई कोंपलों पर छोटे कीटों के झुंड, चिपचिपा मधुरस, काली फफूंद" },
    action: { en: "Spray with neem oil solution as a first step", te: "మొదటి అడుగుగా వేప నూనె ద్రావణం పిచికారీ చేయండి", hi: "पहले कदम के रूप में नीम तेल घोल छिड़कें" },
    treatment: { en: "Neem oil 5ml/litre or Imidacloprid @ 0.3ml/litre if severe", te: "వేప నూనె 5ml/లీటరు లేదా తీవ్రంగా ఉంటే ఇమిడాక్లోప్రిడ్ @ 0.3ml/లీటరు", hi: "नीम तेल 5ml/लीटर या गंभीर हो तो इमिडाक्लोप्रिड @ 0.3ml/लीटर" },
    prevention: { en: "Encourage ladybird beetles, avoid excess nitrogen fertilizer", te: "లేడీబర్డ్ బీటిల్స్‌ను ప్రోత్సహించండి, అధిక నత్రజని ఎరువులు మానుకోండి", hi: "लेडीबर्ड बीटल को बढ़ावा दें, अतिरिक्त नाइट्रोजन खाद से बचें" } },
  { pest: { en: "Healthy — no major issue detected", te: "ఆరోగ్యంగా ఉంది — పెద్ద సమస్య కనిపించలేదు", hi: "स्वस्थ — कोई बड़ी समस्या नहीं मिली" }, confidence: 95,
    symptoms: { en: "No visible pest damage or disease symptoms", te: "పురుగుల నష్టం లేదా వ్యాధి లక్షణాలు కనిపించలేదు", hi: "कीट क्षति या रोग के कोई लक्षण नहीं" },
    action: { en: "Continue regular monitoring", te: "క్రమం తప్పకుండా పరిశీలన కొనసాగించండి", hi: "नियमित निगरानी जारी रखें" },
    treatment: { en: "No treatment needed at this time", te: "ప్రస్తుతం చికిత్స అవసరం లేదు", hi: "फ़िलहाल किसी उपचार की आवश्यकता नहीं" },
    prevention: { en: "Keep monitoring weekly, maintain balanced fertilization", te: "వారానికి ఒకసారి పరిశీలిస్తూ ఉండండి, సమతుల్య ఎరువులు వాడండి", hi: "साप्ताहिक निगरानी करें, संतुलित उर्वरीकरण बनाए रखें" } },
];

export const INITIAL_POSTS = [
  { id: "p1", author: { en: "Narsimha Rao", te: "నర్సింహారావు", hi: "नरसिंह राव" }, loc: { en: "Warangal", te: "వరంగల్", hi: "वारंगल" }, cat: "Fertilizer",
    text: { en: "Has anyone used DAP + Zinc combo for cotton this season? My leaves look pale yellow.", te: "ఈ సీజన్‌లో పత్తికి DAP + జింక్ కాంబో ఎవరైనా వాడారా? నా ఆకులు లేత పసుపు రంగులో ఉన్నాయి.", hi: "क्या इस सीज़न किसी ने कपास के लिए DAP + ज़िंक कॉम्बो इस्तेमाल किया? मेरी पत्तियाँ पीली दिख रही हैं।" },
    likes: 14, comments: [{ author: { en: "Padma", te: "పద్మ", hi: "पद्मा" }, text: { en: "Try zinc sulphate spray 0.5%, worked well for me last year.", te: "జింక్ సల్ఫేట్ 0.5% పిచికారీ ప్రయత్నించండి, గత సంవత్సరం నాకు బాగా పనిచేసింది.", hi: "ज़िंक सल्फ़ेट 0.5% स्प्रे आज़माएँ, पिछले साल मेरे लिए अच्छा काम किया।" } }],
    time: { en: "2h ago", te: "2 గంటల క్రితం", hi: "2 घंटे पहले" } },
  { id: "p2", author: { en: "Lakshmamma", te: "లక్ష్మమ్మ", hi: "लक्ष्मम्मा" }, loc: { en: "Hanamkonda", te: "హనుమకొండ", hi: "हनमकोंडा" }, cat: "Equipment",
    text: { en: "Rented a rotavator from Bhumitra last week, very smooth booking. Recommend Shaktiman RY-6.", te: "గత వారం భూమిత్ర నుండి రోటావేటర్ అద్దెకు తీసుకున్నాను, బుకింగ్ చాలా సులభంగా జరిగింది. శక్తిమాన్ RY-6ను సిఫార్సు చేస్తున్నాను.", hi: "पिछले हफ़्ते भूमित्र से रोटावेटर किराए पर लिया, बुकिंग बहुत आसान थी। शक्तिमान RY-6 की सिफ़ारिश करता हूँ।" },
    likes: 22, comments: [], time: { en: "5h ago", te: "5 గంటల క్రితం", hi: "5 घंटे पहले" } },
  { id: "p3", author: { en: "Ravinder", te: "రవీందర్", hi: "रविंदर" }, loc: { en: "Jangaon", te: "జనగామ", hi: "जनगाँव" }, cat: "Market",
    text: { en: "Cotton prices at Jangaon mandi touched ₹7,200/quintal today. Good time to sell.", te: "ఈరోజు జంగాన్ మండిలో పత్తి ధర క్వింటాలుకు ₹7,200కి చేరింది. అమ్మడానికి మంచి సమయం.", hi: "आज जनगाँव मंडी में कपास का भाव ₹7,200/क्विंटल पहुँचा। बेचने का अच्छा समय है।" },
    likes: 31, comments: [{ author: { en: "Srinivas", te: "శ్రీనివాస్", hi: "श्रीनिवास" }, text: { en: "Thanks for the update, heading there tomorrow.", te: "అప్‌డేట్‌కి ధన్యవాదాలు, రేపు అక్కడికి వెళ్తున్నాను.", hi: "अपडेट के लिए धन्यवाद, कल वहाँ जा रहा हूँ।" } }],
    time: { en: "1d ago", te: "1 రోజు క్రితం", hi: "1 दिन पहले" } },
];

export const VOICE_EXAMPLES_BY_LANG = {
  en: ["What fertilizer for cotton?", "Open equipment rental", "Check my crop for pests", "Open government schemes"],
  te: ["పత్తికి ఏ ఎరువు వేయాలి?", "పరికరాల అద్దె తెరవండి", "నా పంటలో పురుగు ఉందా చూడండి", "ప్రభుత్వ పథకాలు తెరవండి"],
  hi: ["कपास के लिए कौन सी खाद?", "उपकरण किराया खोलें", "मेरी फसल में कीट जांचें", "सरकारी योजनाएं खोलें"],
};

export const OPEN_WORDS = {
  en: ["open", "show me", "show", "take me to", "go to", "start"],
  te: ["తెరవండి", "తెరు", "చూపించు", "చూపించండి", "వెళ్ళు", "ఓపెన్", "open", "show"],
  hi: ["खोलो", "खोलें", "खोल दो", "दिखाओ", "दिखाइए", "ले चलो", "open", "show"],
};

export const TOPIC_PHOTOS = {
  equipment: "tractor", crop: "leaf", pest: "leaf", fertilizer: "leaf",
  schemes: "scheme", experts: "expert", community: "market", market: "market",
};

export const INTENTS = [
  { keys: ["tractor", "equipment", "rent", "rental", "machine", "harvester", "sprayer", "bore", "motor", "pump", "solar", "addhe", "kiraya", "ట్రాక్టర్", "పరికర", "అద్దె", "మోటార్", "బోర్", "उपकरण", "किराया", "ट्रैक्टर", "मोटर", "पंप"], screen: "equipment", reply: "reply_equipment" },
  { keys: ["crop", "grow", "rotation", "plant next", "seed", "beej", "vittanam", "పంట", "విత్తన", "फसल", "बीज"], screen: "crop", reply: "reply_crop" },
  { keys: ["pest", "disease", "check my crop", "insect", "bug", "purugu", "keeda", "sundi", "mandu", "dawai", "spot", "curl", "పురుగు", "వ్యాధి", "తెగులు", "మందు", "कीट", "बीमारी", "रोग", "दवा"], screen: "pest", reply: "reply_pest" },
  { keys: ["fertilizer", "fertiliser", "nutrient", "urea", "dap", "potash", "eruvu", "khaad", "khad", "yuria", "ఎరువు", "యూరియా", "పొటాష్", "उर्वरक", "खाद", "यूरिया"], screen: "fertilizer", reply: "reply_fertilizer" },
  { keys: ["scheme", "subsidy", "government", "kisan", "bima", "yojana", "pathakam", "పథక", "ప్రభుత్వ", "సబ్సిడీ", "योजना", "सरकारी", "सब्सिडी"], screen: "schemes", reply: "reply_schemes" },
  { keys: ["expert", "agronomist", "consult", "talk to", "doctor", "salah", "నిపుణ", "వైద్య", "विशेषज्ञ", "सलाह"], screen: "experts", reply: "reply_experts" },
  { keys: ["community", "other farmers", "post", "discussion", "సంఘ", "సోదర", "समुदाय"], screen: "community", reply: "reply_community" },
  { keys: ["market", "sell crop", "sell my", "mandi", "price of", "crop price", "rate", "bhav", "dhar", "dhara", "retu", "మార్కెట్", "మండి", "సంత", "ధర", "రేటు", "मंडी", "बाज़ार", "भाव", "रेट"], screen: "market", reply: "reply_market" },
];

export const SELLABLE_CROPS = [
  { key: "cotton", name: "Cotton", tkey: "crop_cotton" },
  { key: "chilli", name: "Chilli", tkey: "crop_chilli" },
  { key: "paddy", name: "Paddy", tkey: "crop_paddy" },
  { key: "chickpea", name: "Chickpea", tkey: "crop_chickpea" },
  { key: "maize", name: "Maize", tkey: "crop_maize" },
  { key: "wheat", name: "Wheat", tkey: "crop_wheat" },
  { key: "groundnut", name: "Groundnut", tkey: "crop_groundnut" },
  { key: "soybean", name: "Soybean", tkey: "crop_soybean" },
  { key: "turmeric", name: "Turmeric", tkey: "crop_turmeric" },
  { key: "sugarcane", name: "Sugarcane", tkey: "crop_sugarcane" },
  { key: "tomato", name: "Tomato", tkey: "crop_tomato" },
  { key: "onion", name: "Onion", tkey: "crop_onion" },
  { key: "redgram", name: "Red gram (Tur)", tkey: "crop_redgram" },
];

export interface CropCatalogItem {
  key: string;
  category: "cereals" | "commercial" | "pulses" | "oilseeds" | "vegetables" | "fruits";
  typicalYield: string;
  icon: string;
  names: {
    en: string;
    te: string;
    hi: string;
  };
}

export const CROP_CATEGORIES = [
  { id: "all", label: { en: "All Crops", te: "అన్ని పంటలు", hi: "सभी फसलें" }, icon: "🌱" },
  { id: "cereals", label: { en: "Cereals & Millets", te: "ధాన్యాలు & చిరుధాన్యాలు", hi: "अनाज व मोटे अनाज" }, icon: "🌾" },
  { id: "commercial", label: { en: "Commercial Crops", te: "వాణిజ్య పంటలు", hi: "नकदी / वाणिज्यिक" }, icon: "💰" },
  { id: "pulses", label: { en: "Pulses & Legumes", te: "పప్పుధాన్యాలు", hi: "दलहनी फसलें" }, icon: "🫘" },
  { id: "oilseeds", label: { en: "Oilseeds", te: "నూనెగింజలు", hi: "तिलहन फसलें" }, icon: "🌻" },
  { id: "vegetables", label: { en: "Vegetables & Spices", te: "కూరగాయలు & మసాలాలు", hi: "सब्जियां व मसाले" }, icon: "🥬" },
  { id: "fruits", label: { en: "Fruits & Orchards", te: "పండ్ల తోటలు", hi: "फल व बागवानी" }, icon: "🥭" },
];

export const ALL_CROPS_CATALOG: CropCatalogItem[] = [
  // Cereals & Millets
  {
    key: "Paddy",
    category: "cereals",
    typicalYield: "25-30 Q/Acre",
    icon: "🌾",
    names: { en: "Paddy (Rice)", te: "వరి (వరి ధాన్యం)", hi: "धान (चावल)" },
  },
  {
    key: "Maize",
    category: "cereals",
    typicalYield: "22-28 Q/Acre",
    icon: "🌽",
    names: { en: "Maize (Corn)", te: "మొక్కజొన్న", hi: "मक्का" },
  },
  {
    key: "Wheat",
    category: "cereals",
    typicalYield: "18-22 Q/Acre",
    icon: "🌾",
    names: { en: "Wheat", te: "గోధుమ", hi: "गेहूं" },
  },
  {
    key: "Jowar",
    category: "cereals",
    typicalYield: "12-16 Q/Acre",
    icon: "🌾",
    names: { en: "Jowar (Sorghum)", te: "జొన్నలు", hi: "ज्वार" },
  },
  {
    key: "Bajra",
    category: "cereals",
    typicalYield: "10-14 Q/Acre",
    icon: "🌾",
    names: { en: "Bajra (Pearl Millet)", te: "సజ్జలు", hi: "बाजरा" },
  },
  {
    key: "Ragi",
    category: "cereals",
    typicalYield: "8-12 Q/Acre",
    icon: "🌾",
    names: { en: "Ragi (Finger Millet)", te: "రాగులు (తైదలు)", hi: "रागी (मडुआ)" },
  },
  {
    key: "Barley",
    category: "cereals",
    typicalYield: "14-18 Q/Acre",
    icon: "🌾",
    names: { en: "Barley", te: "బార్లీ (యవలు)", hi: "जौ" },
  },

  // Commercial & Cash Crops
  {
    key: "Cotton",
    category: "commercial",
    typicalYield: "10-14 Q/Acre",
    icon: "☁️",
    names: { en: "Cotton (Bt)", te: "పత్తి (దూది)", hi: "कपास (कॉटन)" },
  },
  {
    key: "Chilli",
    category: "commercial",
    typicalYield: "15-20 Q/Acre",
    icon: "🌶️",
    names: { en: "Chilli (Red Mirchi)", te: "మిర్చి (ఎర్ర మిరప)", hi: "मिर्च (लाल मिर्च)" },
  },
  {
    key: "Sugarcane",
    category: "commercial",
    typicalYield: "35-45 Tonnes/Acre",
    icon: "🎋",
    names: { en: "Sugarcane", te: "చెరకు", hi: "गन्ना" },
  },
  {
    key: "Turmeric",
    category: "commercial",
    typicalYield: "20-25 Q/Acre",
    icon: "🟡",
    names: { en: "Turmeric", te: "పసుపు", hi: "हल्दी" },
  },
  {
    key: "Tobacco",
    category: "commercial",
    typicalYield: "8-12 Q/Acre",
    icon: "🍂",
    names: { en: "Tobacco", te: "పొగాకు", hi: "तंबाकू" },
  },
  {
    key: "Jute",
    category: "commercial",
    typicalYield: "12-16 Q/Acre",
    icon: "🧶",
    names: { en: "Jute", te: "జనపనార", hi: "पटसन (जूट)" },
  },

  // Pulses & Legumes
  {
    key: "Red Gram",
    category: "pulses",
    typicalYield: "6-9 Q/Acre",
    icon: "🫘",
    names: { en: "Red Gram (Pigeon Pea / Tur)", te: "కందులు (తుర్)", hi: "अरहर (तुअर दाल)" },
  },
  {
    key: "Chickpea",
    category: "pulses",
    typicalYield: "7-10 Q/Acre",
    icon: "🫘",
    names: { en: "Bengal Gram (Chickpea / Chana)", te: "శనగలు (చన)", hi: "चना (छोले)" },
  },
  {
    key: "Black Gram",
    category: "pulses",
    typicalYield: "5-7 Q/Acre",
    icon: "🫘",
    names: { en: "Black Gram (Urad)", te: "మినుములు (ఉద్ది)", hi: "उड़द दाल" },
  },
  {
    key: "Green Gram",
    category: "pulses",
    typicalYield: "4-6 Q/Acre",
    icon: "🫘",
    names: { en: "Green Gram (Moong)", te: "పెసలు (ముంగ్)", hi: "मूंग दाल" },
  },
  {
    key: "Horse Gram",
    category: "pulses",
    typicalYield: "4-5 Q/Acre",
    icon: "🫘",
    names: { en: "Horse Gram", te: "ఉలవలు", hi: "कुलथी दाल" },
  },
  {
    key: "Cowpea",
    category: "pulses",
    typicalYield: "5-7 Q/Acre",
    icon: "🫘",
    names: { en: "Cowpea (Lobia)", te: "అలసందలు (బొబ్బర్లు)", hi: "लोबिया" },
  },
  {
    key: "Green Peas",
    category: "pulses",
    typicalYield: "30-40 Q/Acre",
    icon: "🫛",
    names: { en: "Green Peas", te: "బఠానీలు", hi: "हरी मटर" },
  },

  // Oilseeds
  {
    key: "Groundnut",
    category: "oilseeds",
    typicalYield: "12-16 Q/Acre",
    icon: "🥜",
    names: { en: "Groundnut (Peanut)", te: "వేరుశనగ (పల్లీ)", hi: "मूंगफली" },
  },
  {
    key: "Soybean",
    category: "oilseeds",
    typicalYield: "8-12 Q/Acre",
    icon: "🌱",
    names: { en: "Soybean", te: "సోయాబీన్", hi: "सोयाबीन" },
  },
  {
    key: "Mustard",
    category: "oilseeds",
    typicalYield: "6-8 Q/Acre",
    icon: "🌼",
    names: { en: "Mustard", te: "ఆవాలు", hi: "सरसों" },
  },
  {
    key: "Sunflower",
    category: "oilseeds",
    typicalYield: "7-10 Q/Acre",
    icon: "🌻",
    names: { en: "Sunflower", te: "పొద్దుతిరుగుడు", hi: "सूरजमुखी" },
  },
  {
    key: "Sesame",
    category: "oilseeds",
    typicalYield: "3-5 Q/Acre",
    icon: "✨",
    names: { en: "Sesame (Til)", te: "నువ్వులు", hi: "तिल" },
  },
  {
    key: "Castor",
    category: "oilseeds",
    typicalYield: "6-8 Q/Acre",
    icon: "🌿",
    names: { en: "Castor", te: "ఆముదం", hi: "अरंडी" },
  },
  {
    key: "Safflower",
    category: "oilseeds",
    typicalYield: "5-7 Q/Acre",
    icon: "🌸",
    names: { en: "Safflower", te: "కుసుమలు", hi: "कुसुम" },
  },

  // Vegetables & Spices
  {
    key: "Tomato",
    category: "vegetables",
    typicalYield: "120-160 Q/Acre",
    icon: "🍅",
    names: { en: "Tomato", te: "టమాటా", hi: "टमाटर" },
  },
  {
    key: "Onion",
    category: "vegetables",
    typicalYield: "80-120 Q/Acre",
    icon: "🧅",
    names: { en: "Onion", te: "ఉల్లిపాయ", hi: "प्याज" },
  },
  {
    key: "Potato",
    category: "vegetables",
    typicalYield: "100-140 Q/Acre",
    icon: "🥔",
    names: { en: "Potato", te: "బంగాళాదుంప (ఆలూ)", hi: "आलू" },
  },
  {
    key: "Brinjal",
    category: "vegetables",
    typicalYield: "100-140 Q/Acre",
    icon: "🍆",
    names: { en: "Brinjal (Eggplant)", te: "వంకాయ", hi: "बैंगन" },
  },
  {
    key: "Bhendi",
    category: "vegetables",
    typicalYield: "40-60 Q/Acre",
    icon: "🥬",
    names: { en: "Okra / Lady Finger (Bhendi)", te: "బెండకాయ", hi: "भिंडी" },
  },
  {
    key: "Garlic",
    category: "vegetables",
    typicalYield: "25-35 Q/Acre",
    icon: "🧄",
    names: { en: "Garlic", te: "వెల్లుల్లి", hi: "लहसुन" },
  },
  {
    key: "Ginger",
    category: "vegetables",
    typicalYield: "40-60 Q/Acre",
    icon: "🫚",
    names: { en: "Ginger", te: "అల్లం", hi: "अदरक" },
  },
  {
    key: "Cabbage",
    category: "vegetables",
    typicalYield: "80-120 Q/Acre",
    icon: "🥬",
    names: { en: "Cabbage", te: "క్యాబేజీ", hi: "पत्ता गोभी" },
  },
  {
    key: "Cauliflower",
    category: "vegetables",
    typicalYield: "70-100 Q/Acre",
    icon: "🥦",
    names: { en: "Cauliflower", te: "కాలీఫ్లవర్", hi: "फूल गोभी" },
  },
  {
    key: "Bottle Gourd",
    category: "vegetables",
    typicalYield: "120-150 Q/Acre",
    icon: "🥒",
    names: { en: "Bottle Gourd", te: "సొరకాయ (ఆనపకాయ)", hi: "लौकी" },
  },
  {
    key: "Bitter Gourd",
    category: "vegetables",
    typicalYield: "40-60 Q/Acre",
    icon: "🥒",
    names: { en: "Bitter Gourd", te: "కాకరకాయ", hi: "करेला" },
  },
  {
    key: "Coriander",
    category: "vegetables",
    typicalYield: "15-20 Q/Acre",
    icon: "🌿",
    names: { en: "Coriander", te: "కొత్తిమీర (ధనియాలు)", hi: "धनिया" },
  },

  // Fruits & Orchards
  {
    key: "Banana",
    category: "fruits",
    typicalYield: "20-25 Tonnes/Acre",
    icon: "🍌",
    names: { en: "Banana", te: "అరటి", hi: "केला" },
  },
  {
    key: "Mango",
    category: "fruits",
    typicalYield: "4-6 Tonnes/Acre",
    icon: "🥭",
    names: { en: "Mango", te: "మామిడి", hi: "आम" },
  },
  {
    key: "Guava",
    category: "fruits",
    typicalYield: "8-10 Tonnes/Acre",
    icon: "🍈",
    names: { en: "Guava", te: "జామకాయ", hi: "अमरूद" },
  },
  {
    key: "Papaya",
    category: "fruits",
    typicalYield: "25-30 Tonnes/Acre",
    icon: "🍈",
    names: { en: "Papaya", te: "బొప్పాయి", hi: "पपीता" },
  },
  {
    key: "Pomegranate",
    category: "fruits",
    typicalYield: "5-7 Tonnes/Acre",
    icon: "🍎",
    names: { en: "Pomegranate", te: "దానిమ్మ", hi: "अनार" },
  },
  {
    key: "Sweet Orange",
    category: "fruits",
    typicalYield: "6-8 Tonnes/Acre",
    icon: "🍊",
    names: { en: "Sweet Orange (Mosambi)", te: "బత్తాయి", hi: "मौसंबी" },
  },
  {
    key: "Watermelon",
    category: "fruits",
    typicalYield: "15-20 Tonnes/Acre",
    icon: "🍉",
    names: { en: "Watermelon", te: "పుచ్చకాయ", hi: "तरबूज" },
  },
  {
    key: "Lemon",
    category: "fruits",
    typicalYield: "6-8 Tonnes/Acre",
    icon: "🍋",
    names: { en: "Lemon / Lime", te: "నిమ్మకాయ", hi: "नींबू" },
  },
  {
    key: "Coconut",
    category: "fruits",
    typicalYield: "10,000-12,000 Nuts/Acre",
    icon: "🥥",
    names: { en: "Coconut", te: "కొబ్బరి", hi: "नारियल" },
  },
];

export const MARKETS = [
  {
    id: "mkt1",
    name: {
      en: "Enumamula Agricultural Market",
      te: "ఏనుమాముల వ్యవసాయ మార్కెట్",
      hi: "एनुमामुला कृषि मंडी",
    },
    location: {
      en: "Warangal Rural",
      te: "వరంగల్ గ్రామీణ",
      hi: "वारंगल ग्रामीण",
    },
    distance: 4.2,
    crops: {
      cotton: { price: 7250, trend: "up", change: 80 },
      chickpea: { price: 5450, trend: "flat", change: 0 },
      paddy: { price: 2150, trend: "up", change: 30 },
      maize: { price: 1980, trend: "down", change: -20 },
      redgram: { price: 6900, trend: "up", change: 120 },
      groundnut: { price: 6300, trend: "flat", change: 10 },
    },
  },
  {
    id: "mkt2",
    name: {
      en: "Hanamkonda Rythu Bazar & Mandi",
      te: "హనుమకొండ రైతు బజార్ & మార్కెట్",
      hi: "हनमकोंडा रायथु बाज़ार एवं मंडी",
    },
    location: {
      en: "Hanamkonda",
      te: "హనుమకొండ",
      hi: "हनमकोंडा",
    },
    distance: 6.8,
    crops: {
      cotton: { price: 7180, trend: "flat", change: 0 },
      chickpea: { price: 5500, trend: "up", change: 40 },
      paddy: { price: 2100, trend: "flat", change: 0 },
      maize: { price: 2020, trend: "up", change: 15 },
      redgram: { price: 6750, trend: "down", change: -30 },
      groundnut: { price: 6180, trend: "down", change: -25 },
    },
  },
  {
    id: "mkt3",
    name: {
      en: "Jangaon Cotton Market Yard",
      te: "జనగాం కాటన్ మార్కెట్ యార్డ్",
      hi: "जनगांव कपास मंडी यार्ड",
    },
    location: {
      en: "Jangaon",
      te: "జనగాం",
      hi: "जनगांव",
    },
    distance: 15.4,
    crops: {
      cotton: { price: 7320, trend: "up", change: 150 },
      chickpea: { price: 5380, trend: "down", change: -20 },
      paddy: { price: 2080, trend: "down", change: -10 },
      maize: { price: 1940, trend: "flat", change: 0 },
      redgram: { price: 6820, trend: "flat", change: 0 },
      groundnut: { price: 6250, trend: "up", change: 40 },
    },
  },
  {
    id: "mkt4",
    name: {
      en: "Kazipet Grain Market",
      te: "కాజీపేట ధాన్యపు మార్కెట్",
      hi: "काजीपेट अनाज मंडी",
    },
    location: {
      en: "Kazipet",
      te: "కాజీపేట",
      hi: "काजीपेट",
    },
    distance: 9.1,
    crops: {
      cotton: { price: 7100, trend: "down", change: -40 },
      chickpea: { price: 5420, trend: "flat", change: 0 },
      paddy: { price: 2130, trend: "up", change: 20 },
      maize: { price: 1995, trend: "up", change: 25 },
      redgram: { price: 6870, trend: "up", change: 60 },
      groundnut: { price: 6220, trend: "flat", change: 0 },
    },
  },
  {
    id: "mkt5",
    name: {
      en: "Hasanparthy Local Mandi",
      te: "హసన్‌పర్తి స్థానిక మార్కెట్",
      hi: "हसनपर्ती स्थानीय मंडी",
    },
    location: {
      en: "Hasanparthy",
      te: "హసన్‌పర్తి",
      hi: "हसनपर्ती",
    },
    distance: 3.5,
    crops: {
      cotton: { price: 7050, trend: "flat", change: 0 },
      chickpea: { price: 5350, trend: "down", change: -15 },
      paddy: { price: 2090, trend: "flat", change: 0 },
      maize: { price: 1960, trend: "down", change: -10 },
      redgram: { price: 6780, trend: "flat", change: 0 },
      groundnut: { price: 6150, trend: "down", change: -20 },
    },
  },
];

export function getMarketCropData(market: any, cropKey: string) {
  if (!market) return { price: 7200, trend: "flat", change: 0 };
  const cleanKey = (cropKey || "cotton").toLowerCase();
  if (market.crops && market.crops[cleanKey]) {
    return market.crops[cleanKey];
  }
  const benchmarks: Record<string, number> = {
    cotton: 7250, chilli: 18500, paddy: 2150, chickpea: 5450,
    maize: 1980, wheat: 2450, groundnut: 6300, soybean: 4900,
    turmeric: 14200, sugarcane: 3180, tomato: 2380, onion: 2180,
    redgram: 6850,
  };
  const base = benchmarks[cleanKey] || 5000;
  return { price: base, trend: "up", change: 40 };
}

export const PEER_BUYERS = [
  { id: "pb1", name: { en: "Sri Traders", te: "శ్రీ ట్రేడర్స్", hi: "श्री ट्रेडर्स" }, location: { en: "Warangal Rural", te: "వరంగల్ గ్రామీణ", hi: "वारंगल ग्रामीण" }, crop: "cotton", qty: "20–30 quintals", priceOffer: 7280, distance: 3.9, verified: true },
  { id: "pb2", name: { en: "Lakshmi Rice Mills", te: "లక్ష్మి రైస్ మిల్స్", hi: "लक्ष्मी राइस मिल्स" }, location: { en: "Hanamkonda", te: "హనుమకొండ", hi: "हनमकोंडा" }, crop: "paddy", qty: "Any quantity", priceOffer: 2140, distance: 6.1, verified: true },
  { id: "pb3", name: { en: "Ravinder (fellow farmer, needs seed stock)", te: "రవీందర్ (తోటి రైతు, విత్తనాలు కావాలి)", hi: "रविंदर (साथी किसान, बीज की आवश्यकता)" }, location: { en: "Kazipet", te: "కాజీపేట", hi: "काजीपेट" }, crop: "chickpea", qty: "5–8 quintals", priceOffer: 5500, distance: 8.4, verified: false },
  { id: "pb4", name: { en: "Telangana AgroExports", te: "తెలంగాణ ఆగ్రో ఎక్స్‌పోర్ట్స్", hi: "तेलंगाना एग्रो एक्सपोर्ट्स" }, location: { en: "Jangaon", te: "జనగాం", hi: "जनगांव" }, crop: "cotton", qty: "50+ quintals", priceOffer: 7350, distance: 14.8, verified: true },
  { id: "pb5", name: { en: "Green Valley Groundnut Co.", te: "గ్రీన్ వ్యాలీ గ్రౌండ్‌నట్ సంస్థ", hi: "ग्रीन वैली मूंगफली कंपनी" }, location: { en: "Hasanparthy", te: "హసన్‌పర్తి", hi: "हसनपर्ती" }, crop: "groundnut", qty: "10–15 quintals", priceOffer: 6280, distance: 3.2, verified: true },
  { id: "pb6", name: { en: "Anjamma (fellow farmer)", te: "అంజమ్మ (తోటి రైతు)", hi: "अंजम्मा (साथी किसान)" }, location: { en: "Warangal Rural", te: "వరంగల్ గ్రామీణ", hi: "वारंगल ग्रामीण" }, crop: "maize", qty: "10 quintals", priceOffer: 1990, distance: 4.5, verified: false },
];

export const HELPLINE_NUMBER = "1800-123-4567";
export const HELPLINE_TEL = "18001234567";
export const KCC_NUMBER = "1800-180-1551";
export const KCC_TEL = "18001801551";

export function svgPhoto(bg1, bg2, emoji) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='260'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${bg1}'/><stop offset='1' stop-color='${bg2}'/></linearGradient></defs><rect width='400' height='260' fill='url(#g)'/><text x='200' y='150' font-size='96' text-anchor='middle'>${emoji}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

export const AGRI_FINANCE_OPTIONS = [
  {
    id: "fin1",
    title: { en: "Kisan Credit Card (KCC) Loan", te: "కిసాన్ క్రెడిట్ కార్డ్ (KCC) రుణం", hi: "किसान क्रेडिट कार्ड (KCC) ऋण" },
    provider: { en: "SBI, NABARD & Regional Rural Banks", te: "SBI, NABARD & ప్రాంతీయ గ్రామీణ బ్యాంకులు", hi: "SBI, NABARD और क्षेत्रीय ग्रामीण बैंक" },
    amount: { en: "Up to ₹3,00,000", te: "₹3,00,000 వరకు", hi: "₹3,00,000 तक" },
    interest: { en: "4% p.a. (with prompt repayment subsidy)", te: "సంవత్సరానికి 4% (సకాలంలో చెల్లింపు రాయితీతో)", hi: "4% वार्षिक (समय पर भुगतान छूट सहित)" },
    tenure: { en: "12 Months (Renewable)", te: "12 నెలలు (పునరుద్ధరణ)", hi: "12 महीने (नवीकरणीय)" },
    category: { en: "Crop Loan / Working Capital", te: "పంట రుణం / సాగు పెట్టుబడి", hi: "फसल ऋण / कार्यशील पूंजी" },
    description: {
      en: "Instant short-term credit for seeds, fertilizers, pesticides, harvesting labor, and post-harvest maintenance at heavily subsidized interest rates.",
      te: "విత్తనాలు, ఎరువులు, పురుగుమందులు, కూలీల ఖర్చులు మరియు పంట కోతల కొరకు అత్యల్ప వడ్డీ రేటుతో స్వల్పకాలిక రుణం.",
      hi: "बीज, उर्वरक, कीटनाशक, कटाई मजदूरी और फसल रखरखाव के लिए अत्यंत कम ब्याज दर पर अल्पावधि ऋण सुविधा।"
    },
    requirements: {
      en: ["Aadhaar Card", "Land Ownership / Pattadar Passbook", "Soil Health Card", "Passport Size Photos"],
      te: ["ఆధార్ కార్డు", "భూమి యాజమాన్య / పట్టాదార్ పాస్‌బుక్", "సాయిల్ హెల్త్ కార్డ్", "పాస్‌పోర్ట్ సైజ్ ఫోటోలు"],
      hi: ["आधार कार्ड", "भूमि स्वामित्व / पट्टा पासबुक", "मृदा स्वास्थ्य कार्ड", "पासपोर्ट साइज फोटो"]
    },
  },
  {
    id: "fin2",
    title: { en: "Tractor & Machinery Term Loan", te: "ట్రాక్టర్ & యంత్రాల టర్మ్ లోన్", hi: "ट्रैक्टर और मशीनरी टर्म लोन" },
    provider: { en: "Nationalized & Commercial Banks", te: "జాతీయ మరియు వాణిజ్య బ్యాంకులు", hi: "राष्ट्रीयकृत और कमर्शियल बैंक" },
    amount: { en: "₹2,00,000 - ₹12,00,000", te: "₹2,00,000 - ₹12,00,000", hi: "₹2,00,000 - ₹12,00,000" },
    interest: { en: "7.5% - 8.8% p.a.", te: "సంవత్సరానికి 7.5% - 8.8%", hi: "7.5% - 8.8% वार्षिक" },
    tenure: { en: "3 to 7 Years", te: "3 నుండి 7 సంవత్సరాలు", hi: "3 से 7 वर्ष" },
    category: { en: "Farm Mechanization", te: "వ్యవసాయ యంత్రీకరణ", hi: "कृषि मशीनीकरण" },
    description: {
      en: "Financing for tractors, power weeders, harvesters, rotavators, and sprayers with 85% loan-to-value (LTV) and minimal margin money.",
      te: "ట్రాక్టర్లు, రోటావేటర్లు, హార్వెస్టర్లు మరియు పవర్ టిల్లర్ల కొనుగోలుకు 85% వరకు బ్యాంకు రుణ సౌకర్యం.",
      hi: "ट्रैक्टर, रोटावेटर, हार्वेस्टर और स्प्रेयर खरीदने के लिए 85% तक बैंक वित्त पोषण और आसान किश्तें।"
    },
    requirements: {
      en: ["Quotation from Authorized Dealer", "Pattadar Passbook / 2 Acres+ Land", "Income Proof / Bank Statement", "Aadhaar & PAN"],
      te: ["అధికృత డీలర్ కోటేషన్", "పట్టాదార్ పాస్‌బుక్ / 2 ఎకరాల భూమి", "ఆదాయ రుజువు / బ్యాంక్ స్టేట్‌మెంట్", "ఆధార్ & పాన్ కార్డ్"],
      hi: ["प्राधिकृत डीलर का कोटेशन", "पट्टा पासबुक / 2 एकड़+ भूमि", "आय प्रमाण / बैंक स्टेटमेंट", "आधार और पैन"]
    },
  },
  {
    id: "fin3",
    title: { en: "PM Fasal Bima Yojana (Crop Insurance)", te: "ప్రధాన మంత్రి ఫసల్ బీమా యోజన (పంట బీమా)", hi: "प्रधानमंत्री फसल बीमा योजना" },
    provider: { en: "Agriculture Ministry / Insurance Partners", te: "వ్యవసాయ మంత్రిత్వ శాఖ / బీమా భాగస్వాములు", hi: "कृषि मंत्रालय / बीमा पार्टनर्स" },
    amount: { en: "Full Sum Insured Cover", te: "పూర్తి బీమా హామీ కవరేజ్", hi: "पूर्ण बीमित राशि सुरक्षा" },
    interest: { en: "Only 1.5% (Rabi) / 2% (Kharif) Premium", te: "కేవలం 1.5% (రబీ) / 2% (ఖరీఫ్) ప్రీమియం", hi: "केवल 1.5% (रबी) / 2% (खरीफ) प्रीमियम" },
    tenure: { en: "Per Crop Season", te: "ప్రతి పంట కాలానికి", hi: "प्रति फसल मौसम" },
    category: { en: "Crop Insurance & Risk Cover", te: "పంట బీమా & నష్ట రక్షణ", hi: "फसल बीमा व जोखिम सुरक्षा" },
    description: {
      en: "Complete financial security against unseasonal rains, drought, pest attacks, localized calamities, and post-harvest losses.",
      te: "అకాల వర్షాలు, కరువు, తెగుళ్ళు మరియు తుఫానుల వల్ల పంట నష్టం జరిగితే పూర్తి ఆర్థిక రక్షణ.",
      hi: "असमय बारिश, सूखा, कीट प्रकोप और स्थानीय आपदाओं से फसल नुकसान पर पूर्ण वित्तीय सुरक्षा।"
    },
    requirements: {
      en: ["Sowing Certificate", "Bank Passbook", "Aadhaar Card", "Land Details"],
      te: ["విత్తన ధృవీకరణ పత్రం", "బ్యాంక్ పాస్‌బుక్", "ఆధార్ కార్డు", "భూమి వివరాలు"],
      hi: ["बुवाई प्रमाण पत्र", "बैंक पासबुक", "आधार कार्ड", "भूमि विवरण"]
    },
  },
  {
    id: "fin4",
    title: { en: "PM-KUSUM Solar Pump & Grid Loan", te: "పీఎం-కుసుమ్ సోలార్ పంప్ & గ్రిడ్ లోన్", hi: "पीएम-कुसुम सोलर पंप व ग्रिड लोन" },
    provider: { en: "IREDA & State Renewable Energy Corp", te: "IREDA & రాష్ట్ర పునరుత్పాదక శక్తి సంస్థ", hi: "IREDA और राज्य अक्षय ऊर्जा निगम" },
    amount: { en: "Up to ₹5,00,000 (60% Subsidy + 30% Loan)", te: "₹5,00,000 వరకు (60% సబ్సిడీ + 30% రుణం)", hi: "₹5,00,000 तक (60% सब्सिडी + 30% ऋण)" },
    interest: { en: "3.5% p.a. Concessional", te: "సంవత్సరానికి 3.5% రాయితీ వడ్డీ", hi: "3.5% वार्षिक रियायती ब्याज" },
    tenure: { en: "5 Years", te: "5 సంవత్సరాలు", hi: "5 वर्ष" },
    category: { en: "Irrigation & Solar Energy", te: "నీటిపారుదల & సోలార్ శక్తి", hi: "सिंचाई व सौर ऊर्जा" },
    description: {
      en: "Install standalone solar water pumps or grid-connected solar power plants on agricultural land with 60% direct central/state subsidy.",
      te: "పొలంలో సోలార్ వాటర్ పంపులు లేదా సోలార్ విద్యుత్ ప్లాంట్ల ఏర్పాటుకు 60% సబ్సిడీ మరియు 30% సాఫ్ట్ లోన్.",
      hi: "खेती के लिए सोलर वाटर पंप या ग्रिड-कनेक्टेड सोलर प्लांट स्थापना पर 60% सब्सिडी व 30% आसान ऋण।"
    },
    requirements: {
      en: ["Borewell / Water Source Proof", "Electricity Disconnection / Connection Status", "Land Passbook", "Aadhaar"],
      te: ["బోరుబావి / నీటి వనరు రుజువు", "విద్యుత్ కనెక్షన్ / డిస్కనెక్షన్ స్థితి", "భూమి పాస్‌బుక్", "ఆధార్ కార్డు"],
      hi: ["बोरवेल / जल स्रोत प्रमाण", "बिजली कनेक्शन स्थिति", "भूमि पासबुक", "आधार"]
    },
  },
  {
    id: "fin5",
    title: { en: "Women Farmer Micro-Credit & SHG Loan", te: "మహిళా రైతు మైక్రో-క్రెడిట్ & SHG రుణం", hi: "महिला किसान माइक्रो-क्रेडिट और SHG ऋण" },
    provider: { en: "NABARD & Cooperative Societies", te: "నబార్డ్ & సహకార సంఘాలు", hi: "नाबार्ड और सहकारी समितियां" },
    amount: { en: "₹50,000 - ₹2,00,000", te: "₹50,000 - ₹2,00,000", hi: "₹50,000 - ₹2,00,000" },
    interest: { en: "0% to 3% p.a. (Interest Subvention)", te: "0% నుండి 3% వరకు (వడ్డీ రాయితీ)", hi: "0% से 3% वार्षिक (ब्याज छूट)" },
    tenure: { en: "24 Months", te: "24 నెలలు", hi: "24 महीने" },
    category: { en: "Microfinance & Allied Agri", te: "మైక్రోఫైనాన్స్ & అనుబంధ వ్యవసాయం", hi: "माइक्रोफाइनेंस व कृषि सह-व्यवसाय" },
    description: {
      en: "Special financial backing for women-led farming groups, dairy farming, poultry, kitchen gardening, and value-added food processing.",
      te: "మహిళా రైతు సంఘాలు, డైరీ ఫార్మింగ్, కోళ్ల పెంపకం మరియు ఆహార శుద్ధి పరిశ్రమలకు ప్రత్యేక వడ్డీ లేని రుణాలు.",
      hi: "महिला किसान समूहों, डेयरी फार्मिंग, पोल्ट्री और खाद्य प्रसंस्करण के लिए विशेष रियायती ऋण।"
    },
    requirements: {
      en: ["SHG Group Membership / ID", "Aadhaar Card", "Joint Liability Statement", "Bank Account"],
      te: ["SHG గ్రూప్ మెంబర్‌షిప్ / ID", "ఆధార్ కార్డు", "ఉమ్మడి బాధ్యత ప్రకటన", "బ్యాంక్ ఖాతా వివరాలు"],
      hi: ["SHG समूह सदस्यता / ID", "आधार कार्ड", "संयुक्त देयता विवरण", "बैंक खाता"]
    },
  },
];

export const SOIL_AGENCIES = [
  {
    id: "soil1",
    name: { en: "District Soil Testing Laboratory", te: "జిల్లా భూసార పరీక్షా కేంద్రం", hi: "जिला मृदा परीक्षण प्रयोगशाला" },
    location: { en: "Main Agricultural Research Station, Warangal", te: "ప్రధాన వ్యవసాయ పరిశోధన కేంద్రం, వరంగల్", hi: "मुख्य कृषि अनुसंधान केंद्र, वारंगल" },
    distance: 2.1,
    phone: "+91 870 2456102",
    timings: { en: "Mon - Sat: 9:30 AM - 5:00 PM", te: "సోమ - శని: 9:30 ఉదయం - 5:00 సాయంత్రం", hi: "सोम - शनि: 9:30 सुबह - 5:00 शाम" },
    services: {
      en: ["Macro-nutrient Analysis (N, P, K)", "Micro-nutrient Testing (Zn, Fe, Cu, Mn, B)", "Soil pH & Electrical Conductivity (EC)", "Organic Carbon & Gypsum Requirement"],
      te: ["స్థూల పోషకాల విశ్లేషణ (N, P, K)", "సూక్ష్మ పోషకాల పరీక్ష (Zn, Fe, Cu, Mn, B)", "నేల pH & విద్యుత్ వాహకత (EC)", "సేంద్రీయ కార్బన్ & జిప్సం సిఫార్సు"],
      hi: ["मुख्य पोषक तत्व विश्लेषण (N, P, K)", "सूक्ष्म पोषक तत्व परीक्षण (Zn, Fe, Cu, Mn, B)", "मृदा pH और विद्युत चालकता (EC)", "कार्बन और जिप्सम आवश्यकता"]
    },
    fee: { en: "₹50 per sample (Govt Subsidized)", te: "నమూనాకు ₹50 (ప్రభుత్వ సబ్సిడీ)", hi: "₹50 प्रति नमूना (सरकारी सब्सिडी)" },
  },
  {
    id: "soil2",
    name: { en: "Mobile Soil Testing Van (Govt of TS)", te: "మొబైల్ భూసార పరీక్షా వాహనం", hi: "मोबाइल मृदा परीक्षण वैन" },
    location: { en: "Visits Mandal Panchayat Office every Wednesday", te: "ప్రతి బుధవారం మండల పంచాయతీ కార్యాలయానికి వస్తుంది", hi: "प्रत्येक बुधवार को पंचायत कार्यालय आती है" },
    distance: 1.2,
    phone: "+91 94401 88210",
    timings: { en: "Wednesdays: 10:00 AM - 2:00 PM", te: "బుధవారాలు: 10:00 ఉదయం - 2:00 మధ్యాహ్నం", hi: "बुधवार: 10:00 सुबह - 2:00 दोपहर" },
    services: {
      en: ["On-the-spot Soil Health Card Generation", "Instant NPK & pH Testing", "Fertilizer Dosage Advisory", "Water Quality & Salinity Test"],
      te: ["తక్షణ భూసార ఆరోగ్య కార్డు (Soil Health Card) జారీ", "క్షణంలో NPK & pH పరీక్ష", "ఎరువుల మోతాదు సలహా", "నీటి నాణ్యత పరీక్ష"],
      hi: ["मौके पर सॉइल हेल्थ कार्ड निर्माण", "तत्काल NPK व pH परीक्षण", "उर्वरक खुराक सलाह", "जल गुणवत्ता परीक्षण"]
    },
    fee: { en: "Free for Small & Marginal Farmers", te: "చిన్న & సన్నకారు రైతులకు ఉచితం", hi: "छोटे और सीमांत किसानों के लिए निःशुल्क" },
  },
  {
    id: "soil3",
    name: { en: "Krishi Vigyan Kendra (KVK) Soil Lab", te: "కృషి విజ్ఞాన కేంద్రం (KVK) నేల పరీక్షా కేంద్రం", hi: "कृषि विज्ञान केंद्र (KVK) मृदा लैब" },
    location: { en: "Mamnoor, Warangal Rural", te: "మామునూరు, వరంగల్ గ్రామీణ", hi: "मामूनूर, वारंगल ग्रामीण" },
    distance: 7.8,
    phone: "+91 870 2561943",
    timings: { en: "Mon - Fri: 10:00 AM - 4:30 PM", te: "సోమ - శుక్ర: 10:00 ఉదయం - 4:30 సాయంత్రం", hi: "सोम - शुक्र: 10:00 सुबह - 4:30 शाम" },
    services: {
      en: ["Complete Soil Profile & Fertilizer Prescription", "Plant Tissue & Leaf Analysis", "Irrigation Water Testing", "Compost & Manure Quality Testing"],
      te: ["పూర్తి నేల ప్రొఫైల్ & ఎరువుల సిఫార్సు", "మొక్కల కణజాలం & ఆకుల విశ్లేషణ", "సాగునీటి పరీక్ష", "కంపోస్ట్ & ఎరువుల నాణ్యత పరీక్ష"],
      hi: ["पूर्ण मृदा प्रोफ़ाइल व उर्वरक अनुशंसा", "पौधे के ऊतक व पत्ती विश्लेषण", "सिंचाई जल परीक्षण", "खाद गुणवत्ता परीक्षण"]
    },
    fee: { en: "₹100 per full test report", te: "పూర్తి పరీక్ష నివేదికకు ₹100", hi: "पूर्ण परीक्षण रिपोर्ट हेतु ₹100" },
  },
  {
    id: "soil4",
    name: { en: "Hanamkonda Certified Agro Analytical Lab", te: "హనుమకొండ సర్టిఫైడ్ అగ్రో అనలిటికల్ ల్యాబ్", hi: "हनमकोंडा सर्टिफाइड एग्रो लैब" },
    location: { en: "Near Bus Station, Hanamkonda", te: "బస్ స్టేషన్ సమీపంలో, హనుమకొండ", hi: "बस स्टैंड के पास, हनमकोंडा" },
    distance: 3.8,
    phone: "+91 90142 66781",
    timings: { en: "Mon - Sat: 9:00 AM - 6:00 PM", te: "సోమ - శని: 9:00 ఉదయం - 6:00 సాయంత్రం", hi: "सोम - शनि: 9:00 सुबह - 6:00 शाम" },
    services: {
      en: ["Rapid 24-hour Soil Report", "Pesticide Residue Testing", "Heavy Metal Contamination Check", "Organic Carbon Enrichment Plan"],
      te: ["24 గంటలలో వేగవంతమైన నేల నివేదిక", "పురుగుమందుల అవశేషాల పరీక్ష", "భారీ లోహాల కాలుష్య పరీక్ష", "సేంద్రీయ కార్బన్ పెంపు ప్రణాళిక"],
      hi: ["24 घंटे में त्वरित मृदा रिपोर्ट", "कीटनाशक अवशेष परीक्षण", "भारी धातु संदूषण जांच", "जैविक कार्बन वृद्धि योजना"]
    },
    fee: { en: "₹250 for express report", te: "ఎక్స్‌ప్రెస్ రిపోర్ట్ కోసం ₹250", hi: "एक्सप्रेस रिपोर्ट के लिए ₹250" },
  },
];

export const PHOTOS = {
  hero: farmHeroLogoImg,
  tractor: mahindraTractorImg,
  rotavator: rotavatorImg,
  tiller: powerTillerImg,
  seeddrill: seedDrillImg,
  sprayer: boomSprayerImg,
  harvester: combineHarvesterImg,
  cultivator: springCultivatorImg,
  leaf: leafPestSampleImg,
  expert: farmerEmblemImg,
  market: apmcMandiYardImg,
  scheme: farmerEmblemImg,
};

export function equipmentPhoto(cat, item) {
  if (item?.image) return item.image;
  const key = (cat || "").toLowerCase().replace(/\s/g, "");
  if (key.includes("tractor")) return PHOTOS.tractor;
  if (key.includes("rotavator")) return PHOTOS.rotavator;
  if (key.includes("tiller")) return PHOTOS.tiller;
  if (key.includes("seed")) return PHOTOS.seeddrill;
  if (key.includes("spray")) return PHOTOS.sprayer;
  if (key.includes("harvest")) return PHOTOS.harvester;
  if (key.includes("cultivat")) return PHOTOS.cultivator;
  return PHOTOS.tractor;
}
