export interface Category {
  id: string;
  name: string;
  nameBn: string;
  slug: string;
  icon: string;
  itemCount: number;
  featuredKeywords: string[];
  description: string;
}

export const categories: Category[] = [
  {
    id: "fishing-equipment",
    name: "Fishing Equipment",
    nameBn: "মাছ ধরার সরঞ্জাম",
    slug: "fishing-equipment",
    icon: "Compass",
    itemCount: 21,
    featuredKeywords: ["fish", "bait", "finder", "oxygen", "underwater"],
    description: "High-definition underwater visual fish finders, bait counters, oxygen pumps & fishing accessories."
  },
  {
    id: "womens-dress",
    name: "Women's Dress",
    nameBn: "মহিলাদের পোশাক ও ড্রেস",
    slug: "womens-dress",
    icon: "Sparkles",
    itemCount: 30,
    featuredKeywords: ["dress", "women", "skirt", "shirt"],
    description: "Korean style summer dresses, evening gowns & trendy wholesale fashion directly from Guangzhou."
  },
  {
    id: "womens-jewelry",
    name: "Women's Jewelry",
    nameBn: "জুয়েলারি ও ফ্যাশন এক্সেসরিজ",
    slug: "womens-jewelry",
    icon: "Gem",
    itemCount: 53,
    featuredKeywords: ["ring", "jewelry", "diamond", "clover", "necklace", "zircon"],
    description: "Titanium steel non-fading rings, 4-leaf clover diamond necklaces & zircon luxury jewelry from Yiwu."
  },
  {
    id: "mens-shoes",
    name: "Men's Shoes",
    nameBn: "পুরুষদের জুতা",
    slug: "mens-shoes",
    icon: "Footprints",
    itemCount: 24,
    featuredKeywords: ["shoe", "men", "sneaker", "boot"],
    description: "Comfortable men's sports sneakers, casual loafers & running shoes from Jinjiang & Wenzhou factories."
  },
  {
    id: "womens-shoes",
    name: "Women's Shoes",
    nameBn: "মহিলাদের জুতা",
    slug: "womens-shoes",
    icon: "Footprints",
    itemCount: 2,
    featuredKeywords: ["shoe", "women", "heel", "sandal"],
    description: "Trendy women's sneakers, platform heels & comfortable flats at wholesale rates."
  },
  {
    id: "baby-dress",
    name: "Baby Dress",
    nameBn: "শিশুদের পোশাক",
    slug: "baby-dress",
    icon: "Baby",
    itemCount: 24,
    featuredKeywords: ["baby", "child", "infant", "toddler"],
    description: "Cute baby dresses, organic cotton rompers & children's seasonal sets at lowest bulk prices."
  },
  {
    id: "gym-wear",
    name: "Gym Wear & Activewear",
    nameBn: "জিম ও ফিটনেস ওয়্যার",
    slug: "gym-wear",
    icon: "Activity",
    itemCount: 28,
    featuredKeywords: ["yoga", "gym", "running", "activewear"],
    description: "High-stretch seamless yoga pants, sports bras & compression activewear for men and women."
  },
  {
    id: "bra",
    name: "Bra & Lingerie",
    nameBn: "অন্তর্বাস ও ব্রা",
    slug: "bra",
    icon: "Heart",
    itemCount: 16,
    featuredKeywords: ["bra", "underwear", "lingerie"],
    description: "Comfortable seamless bras, wire-free push-up sets & innerwear from Shantou factories."
  },
  {
    id: "stationary",
    name: "Stationery",
    nameBn: "স্টেশনারি ও অফিস সরঞ্জাম",
    slug: "stationary",
    icon: "BookOpen",
    itemCount: 23,
    featuredKeywords: ["pen", "pencil", "stationary", "notebook", "book", "paper"],
    description: "Creative student stationery, gel pens, art notebooks & office organization supplies."
  },
  {
    id: "cosmetics",
    name: "Cosmetics & Skincare",
    nameBn: "কসমেটিকস ও স্কিনকেয়ার",
    slug: "cosmetics",
    icon: "Sparkles",
    itemCount: 9,
    featuredKeywords: ["cosmetic", "cream", "beauty", "makeup", "lipstick"],
    description: "Popular beauty tools, makeup brushes, beauty blenders & verified cosmetics."
  }
];
