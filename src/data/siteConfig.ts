export const siteConfig = {
  name: "China Online BD",
  shortName: "ChinaOnlineBD",
  tagline: "Wholesale buy from China, 1688, Taobao & Alibaba at lowest price in BDT",
  description: "Direct wholesale cross-border supply chain from China to Bangladesh. Best for f-commerce sellers, e-commerce brands, shopkeepers, and local wholesalers.",
  phone: "+8801811677154",
  whatsapp: "+8801811677154",
  email: "support@chinaonlinebd.com",
  messengerUrl: "https://m.me/109012968398097",
  facebookUrl: "https://www.facebook.com/chinaonlinebd",
  youtubeUrl: "https://www.youtube.com/@chinaonlinebd7453",
  
  // Currency exchange
  exchangeRateRmbToBdt: 18.50, // 1 RMB = 18.50 BDT

  // Logistics Rates
  shippingRates: {
    air: {
      standardPerKg: 750,      // BDT per KG
      sensitivePerKg: 850,     // Battery/liquid/powder per KG
      deliveryDays: "7 - 12 Days",
      departure: "Daily Flights (Guangzhou / Shenzhen -> Dhaka)",
      minWeight: 1, // kg
    },
    sea: {
      standardPerKg: 280,      // BDT per KG
      cbmRate: 18500,          // BDT per CBM (cubic meter)
      deliveryDays: "25 - 35 Days",
      departure: "Weekly Vessels (Ningbo / Guangzhou -> Chittagong)",
      minWeight: 10, // kg
    },
    localDelivery: {
      insideDhaka: 80,
      outsideDhaka: 150,
    }
  },

  // Offices & Warehouses
  offices: {
    dhakaHeadquarters: {
      title: "Dhaka Head Office",
      address: "House - 07, Road - 2/A, Sector - 4, Uttara, Dhaka - 1230, Bangladesh",
      hours: "Saturday - Thursday: 10:00 AM - 8:00 PM",
      phone: "+8801811677154"
    },
    guangzhouWarehouse: {
      name: "China Online BD Guangzhou Logistics Hub",
      addressZh: "广州市白云区石井街道大冈东街工业区8号仓 (China Online BD - 唛头)",
      addressEn: "Warehouse No. 8, Dagang East St Industrial Park, Shijing, Baiyun District, Guangzhou, China",
      recipient: "Mr. Lin / COBD Logistics",
      phone: "+86 186 2018 7752",
      postalCode: "510430"
    },
    yiwuWarehouse: {
      name: "China Online BD Yiwu Logistics Hub",
      addressZh: "浙江省金华市义乌市北苑街道望道路301号物流中心 (China Online BD - 唛头)",
      addressEn: "Logistics Center, 301 Wangdao Rd, Beiyuan St, Yiwu, Jinhua, Zhejiang, China",
      recipient: "Mr. Chen / COBD Yiwu",
      phone: "+86 139 5849 1120",
      postalCode: "322000"
    }
  },

  // Features / Trust
  features: [
    {
      title: "1688 & Taobao Direct",
      desc: "Access 100M+ wholesale factory prices directly from Chinese manufacturers.",
      icon: "Factory"
    },
    {
      title: "BDT Payment Gateway",
      desc: "Pay in Bangladeshi Taka via bKash, Nagad, Rocket, or Bank Transfer. No credit card or forex limit needed.",
      icon: "CreditCard"
    },
    {
      title: "Full Customs Clearance",
      desc: "100% customs handling, VAT/Tax included in shipping rates. No surprise customs fees at arrival.",
      icon: "ShieldCheck"
    },
    {
      title: "China Warehouse Inspection",
      desc: "Free parcel inspection, damage checking, and repacking to minimize volumetric weight.",
      icon: "PackageCheck"
    }
  ],

  // Payment Methods
  paymentMethods: [
    { id: "bkash", name: "bKash Merchant / Personal", fee: "1.5%", icon: "Smartphone" },
    { id: "nagad", name: "Nagad", fee: "1.2%", icon: "PhoneCall" },
    { id: "rocket", name: "Rocket / DBBL", fee: "1.5%", icon: "Wallet" },
    { id: "bank", name: "City Bank / Brac Bank / Islami Bank", fee: "0%", icon: "Building2" },
    { id: "card", name: "Visa / Mastercard / Amex", fee: "2.0%", icon: "CreditCard" }
  ]
};
