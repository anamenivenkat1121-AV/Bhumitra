import cottonImg from "../assets/images/crop_cotton_1794944585175.jpg";
import paddyImg from "../assets/images/crop_paddy_1794944585381.jpg";
import chilliImg from "../assets/images/crop_chilli_1794944585264.jpg";
import maizeImg from "../assets/images/crop_maize_1794944584854.jpg";
import groundnutImg from "../assets/images/crop_groundnut_1794944585183.jpg";
import chickpeaImg from "../assets/images/crop_chickpea_1794944585381.jpg";
import turmericImg from "../assets/images/crop_turmeric_1794944605367.jpg";
import vegetablesImg from "../assets/images/crop_vegetables_1794944606033.jpg";
import pulsesImg from "../assets/images/crop_pulses_1794944607463.jpg";
import leafPestImg from "../assets/images/leaf_pest_sample_1794944585567.jpg";
import mandiYardImg from "../assets/images/apmc_mandi_yard_1794944586397.jpg";
import soilLabImg from "../assets/images/soil_testing_lab_1794944607134.jpg";
import tractorImg from "../assets/images/mahindra_tractor_1789637347212.jpg";
import solarMotorImg from "../assets/images/farm_solar_motor_1791898694799.jpg";
import borewellMotorImg from "../assets/images/borewell_motor_pump_1791898590644.jpg";
import ureaBagImg from "../assets/images/urea_fertilizer_bag_1791352785660.jpg";
import dapBagImg from "../assets/images/dap_fertilizer_bag_1791352798121.jpg";
import organicCompostImg from "../assets/images/organic_compost_bag_1791352811643.jpg";
import dairyCowImg from "../assets/images/dairy_cow_livestock_1791364195141.jpg";
import vetDoctorImg from "../assets/images/veterinary_doctor_care_1791364239627.jpg";
import farmerEmblemImg from "../assets/images/bhumitra_farmer_emblem_1792057543549.jpg";
import farmHeroLogoImg from "../assets/images/bhumitra_farmers_crop_logo_1792057543251.jpg";

export const FEATURE_IMAGES = {
  hero: farmHeroLogoImg,
  leaf: leafPestImg,
  pest: leafPestImg,
  mandi: mandiYardImg,
  market: mandiYardImg,
  soil: soilLabImg,
  tractor: tractorImg,
  solar: solarMotorImg,
  borewell: borewellMotorImg,
  fertilizer: ureaBagImg,
  dap: dapBagImg,
  compost: organicCompostImg,
  cattle: dairyCowImg,
  vet: vetDoctorImg,
  expert: farmerEmblemImg,
  scheme: farmerEmblemImg,
};

export const CROP_IMAGE_MAP: Record<string, string> = {
  cotton: cottonImg,
  paddy: paddyImg,
  rice: paddyImg,
  wheat: paddyImg,
  jowar: maizeImg,
  bajra: maizeImg,
  ragi: maizeImg,
  barley: paddyImg,
  chilli: chilliImg,
  mirchi: chilliImg,
  maize: maizeImg,
  corn: maizeImg,
  groundnut: groundnutImg,
  peanut: groundnutImg,
  chickpea: chickpeaImg,
  chana: chickpeaImg,
  gram: chickpeaImg,
  turmeric: turmericImg,
  vegetables: vegetablesImg,
  tomato: vegetablesImg,
  onion: vegetablesImg,
  potato: vegetablesImg,
  brinjal: vegetablesImg,
  bhendi: vegetablesImg,
  pulses: pulsesImg,
  redgram: pulsesImg,
  blackgram: pulsesImg,
  greengram: pulsesImg,
  soybean: pulsesImg,
  mustard: groundnutImg,
  sunflower: groundnutImg,
  sugarcane: turmericImg,
};

export function getCropImage(cropNameOrKey?: string): string {
  const raw = String(cropNameOrKey || "").toLowerCase().trim();
  if (!raw) return cottonImg;
  for (const [k, img] of Object.entries(CROP_IMAGE_MAP)) {
    if (raw.includes(k)) return img;
  }
  return cottonImg;
}

export interface VisualShortcut {
  id: string;
  image: string;
  screen: string;
  cropKey?: string;
  label: { en: string; te: string; hi: string };
  sub: { en: string; te: string; hi: string };
  voiceSummary: { en: string; te: string; hi: string };
}

export const FARMER_VISUAL_SHORTCUTS: VisualShortcut[] = [
  {
    id: "vs_cotton",
    image: cottonImg,
    screen: "crop",
    cropKey: "cotton",
    label: { en: "Cotton", te: "పత్తి", hi: "कपास" },
    sub: { en: "Care & Spray", te: "పంట & మందులు", hi: "देखभाल व स्प्रे" },
    voiceSummary: {
      en: "Cotton guide: sowing to picking steps and bollworm spray timing.",
      te: "పత్తి పంట గైడ్: విత్తనం నుండి ఏరివేత వరకు మరియు పురుగు మందు సమయం.",
      hi: "कपास गाइड: बुवाई से तुड़ाई तक की पूरी जानकारी और कीट दवा।",
    },
  },
  {
    id: "vs_paddy",
    image: paddyImg,
    screen: "crop",
    cropKey: "paddy",
    label: { en: "Paddy", te: "వరి", hi: "धान" },
    sub: { en: "Water & Urea", te: "నీరు & యూరియా", hi: "पानी व यूरिया" },
    voiceSummary: {
      en: "Paddy guide: water level, urea split dose, and stem borer care.",
      te: "వరి పంట గైడ్: నీటి మట్టం, యూరియా మోతాదు మరియు పురుగు రక్షణ.",
      hi: "धान गाइड: पानी का स्तर, यूरिया खुराक और तना छेदक बचाव।",
    },
  },
  {
    id: "vs_chilli",
    image: chilliImg,
    screen: "crop",
    cropKey: "chilli",
    label: { en: "Chilli", te: "మిర్చి", hi: "मिर्च" },
    sub: { en: "Leaf Curl Care", te: "ఆకు ముడత", hi: "पत्ता मरोड़" },
    voiceSummary: {
      en: "Chilli guide: thrips and mite spray plus drying care.",
      te: "మిర్చి పంట గైడ్: తామరపురుగు, నల్లి నివారణ మరియు ఆరబెట్టడం.",
      hi: "मिर्च गाइड: थ्रिप्स और माइट्स दवा तथा सुखाने के उपाय।",
    },
  },
  {
    id: "vs_pest",
    image: leafPestImg,
    screen: "pest",
    label: { en: "Leaf Scan", te: "ఆకు స్కాన్", hi: "पत्ती जांच" },
    sub: { en: "Photo Doctor", te: "ఫోటో డాక్టర్", hi: "फोटो डॉक्टर" },
    voiceSummary: {
      en: "Take a photo of an infected leaf to find the disease and medicine.",
      te: "పురుగు సోకిన ఆకు ఫోటో తీసి వ్యాధి మరియు మందు తెలుసుకోండి.",
      hi: "बीमार पत्ती का फोटो खींचकर रोग और सही दवा जानें।",
    },
  },
  {
    id: "vs_mandi",
    image: mandiYardImg,
    screen: "market",
    label: { en: "Mandi Rates", te: "మండి ధరలు", hi: "मंडी भाव" },
    sub: { en: "Today Rate", te: "నేటి ధర", hi: "आज का रेट" },
    voiceSummary: {
      en: "Check today's mandi market price and compare nearby yards.",
      te: "నేటి మండి ధరలు చూడండి మరియు సమీప మార్కెట్లను పోల్చండి.",
      hi: "आज के मंडी भाव देखें और नजदीकी मंडियों की तुलना करें।",
    },
  },
  {
    id: "vs_soil",
    image: soilLabImg,
    screen: "soil",
    label: { en: "Soil Lab", te: "మట్టి పరీక్ష", hi: "मिट्टी जांच" },
    sub: { en: "NPK Check", te: "NPK పరీక్ష", hi: "NPK जांच" },
    voiceSummary: {
      en: "Check soil pH and NPK fertility and book a nearby soil testing lab.",
      te: "నేల pH, NPK సారం తెలుసుకుని దగ్గరలో భూసార పరీక్ష బుక్ చేయండి.",
      hi: "मिट्टी की जांच करवाएं और नजदीकी मृदा लैब बुक करें।",
    },
  },
  {
    id: "vs_fertilizer",
    image: ureaBagImg,
    screen: "fertilizer",
    label: { en: "Fertilizer", te: "ఎరువులు", hi: "खाद-उर्वरक" },
    sub: { en: "Urea & DAP", te: "యూరియా & DAP", hi: "यूरिया व डीएपी" },
    voiceSummary: {
      en: "Find the right fertilizer dose, usage steps, and order from nearby dealers.",
      te: "సరైన ఎరువుల మోతాదు, వాడే విధానం చూసి డీలర్ వద్ద ఆర్డర్ చేయండి.",
      hi: "सही खाद मात्रा, उपयोग के तरीके जानें और नजदीकी दुकान से मंगाएं।",
    },
  },
  {
    id: "vs_tractor",
    image: tractorImg,
    screen: "equipment",
    label: { en: "Tractors", te: "ట్రాక్టర్లు", hi: "ट्रैक्टर" },
    sub: { en: "Rent Nearby", te: "అద్దెకు తీసుకోండి", hi: "किराए पर लें" },
    voiceSummary: {
      en: "Rent tractors, rotavators, harvesters, bore motors, and solar pumps nearby.",
      te: "ట్రాక్టర్లు, రోటావేటర్లు, బోర్ మోటార్లు మరియు సోలార్ పంపులు అద్దెకు పొందండి.",
      hi: "आस-पास ट्रैक्टर, रोटावेटर, बोर मोटर और सोलर पंप किराए पर लें।",
    },
  },
  {
    id: "vs_cattle",
    image: dairyCowImg,
    screen: "cattle",
    label: { en: "Livestock", te: "పశువులు", hi: "पशुपालन" },
    sub: { en: "Vet & Dairy", te: "వైద్యం & పాలు", hi: "डॉक्टर व दूध" },
    voiceSummary: {
      en: "Call 1962 animal ambulance, check vaccines, and track daily milk yield.",
      te: "1962 పశు అంబులెన్స్, టీకాలు మరియు రోజువారీ పాల లెక్కలు చూడండి.",
      hi: "1962 पशु एम्बुलेंस, टीकाकरण और रोज़ाना दूध हिसाब देखें।",
    },
  },
  {
    id: "vs_schemes",
    image: farmerEmblemImg,
    screen: "schemes",
    label: { en: "Schemes", te: "పథకాలు", hi: "योजनाएं" },
    sub: { en: "PM-KISAN", te: "PM-కిసాన్", hi: "पीएम-किसान" },
    voiceSummary: {
      en: "Apply for PM-KISAN, crop insurance, drip subsidy, and KCC farm loans.",
      te: "PM-కిసాన్, పంట బీమా, డ్రిప్ సబ్సిడీ మరియు KCC రుణాలకు దరఖాస్తు చేయండి.",
      hi: "पीएम-किसान, फसल बीमा, ड्रिप सब्सिडी और केसीसी लोन के लिए आवेदन करें।",
    },
  },
];
