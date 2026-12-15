export type LanguageCode = "en" | "te" | "hi";

export interface EquipmentItem {
  id: string;
  cat: string;
  icon: any;
  name: string;
  brand: string;
  power: string;
  owner: string;
  ownerPhone: string;
  location: string;
  distance: number;
  priceHour: number;
  priceDay: number;
  rating: number;
  reviews: number;
  driver: boolean;
  deposit: number;
  color: string;
  specs: { en: string[]; te: string[]; hi: string[] };
}

export interface ExpertItem {
  id: string;
  name: string;
  spec: { en: string; te: string; hi: string };
  langs: string;
  exp: string;
  rating: number;
  reviews: number;
  price: number;
  avail: string;
}

export interface SchemeItem {
  id: string;
  name: { en: string; te: string; hi: string };
  benefit: { en: string; te: string; hi: string };
  eligibility: { en: string; te: string; hi: string };
  docs: { en: string[]; te: string[]; hi: string[] };
  maxLand: number;
}

export interface CommunityPost {
  id: string;
  author: string;
  loc: string;
  cat: string;
  text: { en: string; te: string; hi: string } | string;
  likes: number;
  comments: { author: string; text: { en: string; te: string; hi: string } | string }[];
  time: { en: string; te: string; hi: string } | string;
}

export interface MarketItem {
  id: string;
  name: string;
  location: string;
  distance: number;
  crops: Record<string, { price: number; trend: "up" | "down" | "flat"; change: number }>;
}

export interface FarmerProfile {
  name: string;
  location: string;
  farmSize: string;
  soilType: string;
  crops: string[];
  language: string;
}
