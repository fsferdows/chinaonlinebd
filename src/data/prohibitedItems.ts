export interface ProhibitedItem {
  id: string;
  nameEn: string;
  nameBn: string;
  category: 'banned' | 'restricted' | 'hazardous' | 'special_permit';
  reason: string;
  icon: string;
}

export const prohibitedItemsList: ProhibitedItem[] = [
  {
    id: "drone",
    nameEn: "Drones & Drone Spare Parts",
    nameBn: "ড্রোন / ড্রোন এর পার্টস",
    category: "banned",
    reason: "Banned by Civil Aviation Authority of Bangladesh (CAAB) and Defense Ministry without special government clearance.",
    icon: "Navigation"
  },
  {
    id: "skd",
    nameEn: "SKD (Semi Knocked Down) of Prohibited Goods",
    nameBn: "SKD (আমদানী নিষিদ্ধ পন্যের অংশ বিশেষ)",
    category: "banned",
    reason: "Parts or disassembled components of banned machinery or restricted electronic goods.",
    icon: "AlertOctagon"
  },
  {
    id: "furniture-wood",
    nameEn: "Wood / Solid Furniture (Except Plastic)",
    nameBn: "ফার্নিচার (প্লাষ্টিক ব্যতীত কাঠের/মেটাল ফার্নিচার)",
    category: "restricted",
    reason: "Subject to high plant quarantine regulations, high volumetric tariff, and commercial sea cargo container only.",
    icon: "Armchair"
  },
  {
    id: "lighter",
    nameEn: "Gas Lighters & Flammable Torches",
    nameBn: "গ্যাস লাইটার ও শিখা প্রজ্বলনকারী সরঞ্জাম",
    category: "hazardous",
    reason: "Explosive and flammable material strictly prohibited on air cargo flights (IATA regulations).",
    icon: "Flame"
  },
  {
    id: "pakistani-cream",
    nameEn: "Restricted Mercury/Steroid Bleaching Creams",
    nameBn: "পাকিস্তানি ক্রিম ও ক্ষতিকর মারকারি ক্রিম",
    category: "banned",
    reason: "Banned by BSTI and Directorate General of Drug Administration due to toxic heavy metal content.",
    icon: "Sparkles"
  },
  {
    id: "security-weapons",
    nameEn: "Handcuffs, Guns, Pistols, Airsoft & Replicas",
    nameBn: "সিকিউরিটি পন্য হাতকড়া / পিস্তল / বন্দুক / খেলনা অস্ত্র",
    category: "banned",
    reason: "Strictly prohibited security weapons, ammunition, airsoft replicas, and police gear.",
    icon: "ShieldAlert"
  },
  {
    id: "gold-currency",
    nameEn: "Gold, Silver Bullion & Foreign Banknotes",
    nameBn: "স্বর্ণ, রৌপ্য ও বৈদেশিক মুদ্রা",
    category: "banned",
    reason: "Prohibited under Bangladesh Foreign Exchange Regulation and Customs Anti-Smuggling Act.",
    icon: "Coins"
  },
  {
    id: "e-cigarette",
    nameEn: "Vape, E-Cigarettes & Nicotine Pods",
    nameBn: "ই-সিগারেট, ভেপ ও নিকোটিন লিকুইড",
    category: "banned",
    reason: "Strictly banned for commercial import under Ministry of Health public health directives.",
    icon: "Ban"
  },
  {
    id: "seeds-plants",
    nameEn: "Live Plants, Seeds & Unprocessed Soil",
    nameBn: "জীবন্ত চারা, বীজ ও মাটি",
    category: "special_permit",
    reason: "Requires Plant Quarantine Department import permit and phytosanitary certificate.",
    icon: "Leaf"
  },
  {
    id: "walkie-talkie",
    nameEn: "Walkie-Talkies & Wireless Transceivers",
    nameBn: "ওয়াকিটকি ও রেডিও ফ্রিকোয়েন্সি ট্রান্সসিভার",
    category: "special_permit",
    reason: "Requires BTRC (Bangladesh Telecommunication Regulatory Commission) frequency spectrum clearance.",
    icon: "Radio"
  }
];
