# China Online BD — Wholesale Cross-Border E-Commerce Platform

A full-stack Next.js 15, Tailwind CSS, and Framer Motion e-commerce & logistics platform for wholesale sourcing from China (1688, Taobao, Alibaba) to Bangladesh in BDT (`৳`).

**Developer:** FS FERDOWS

---

## Features

- **1688 / Alibaba Wholesale Catalog**: 230+ products across 10 core categories (`baby-dress`, `womens-shoes`, `fishing-equipment`, `womens-jewelry`, `cosmetics`, `womens-dress`, `stationary`, `mens-shoes`, `gym-wear`, `bra`) with real-time `BDT` (`৳`) / `RMB` (`¥`) currency switching.
- **Smart Link Importer**: Paste any 1688, Taobao, or Alibaba product URL directly into the search bar to parse and order.
- **Shipping & Cargo Calculator**: Instant Air Cargo (`৳750/kg`, 7–12 days) and Sea Freight (`৳280/kg`, 25–35 days) cost estimation with customs clearance included.
- **2-Step Payment Gateway (SSLCommerz & MFS)**:
  - **Step 1**: Advance goods payment via bKash, Nagad, Rocket, Upay, Visa/Mastercard, or Bank Transfer.
  - **Step 2**: Weight-based freight settlement upon arrival at the Dhaka Uttara hub.
- **Live Cargo Tracking & Self-Shipping**: Track parcels by tracking ID and create China warehouse cargo bookings (`/shipping-service`).
- **Dedicated Pages**: `/about-us`, `/contact`, `/privacy-policy`, `/return-refund`, `/cancellation-policy`, `/prohibited-item`, `/shipping-service`, `/shop/[slug]`, `/product/[id]`, `/cart`, `/wishlist`, and `/dashboard`.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Author

**FS FERDOWS**
- GitHub: [@fsferdows](https://github.com/fsferdows)
