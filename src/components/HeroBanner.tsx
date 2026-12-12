'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plane,
  Ship,
  ShieldCheck,
  Zap,
  ArrowRight,
  TrendingUp,
  Package,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface HeroBannerProps {
  onOpenCalculator: () => void;
  onOpenTracker: () => void;
  onOpenBooking: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onOpenCalculator,
  onOpenTracker,
  onOpenBooking,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      badge: "Direct Factory Wholesale Sourcing",
      badgeIcon: Sparkles,
      title: "Buy Directly from 1688 & Alibaba in BDT",
      highlight: "At Lowest Factory Price",
      description: "Direct wholesale cross-border supply chain from Chinese factories to Dhaka. Pay securely in Bangladeshi Taka via bKash or Bank. 100% Customs Cleared.",
      ctaPrimary: "Explore 1688 Products",
      ctaSecondary: "Calculate Shipping Cost",
      bgGradient: "from-[#101828] via-[#1e293b] to-[#751a30]",
      statNumber: "৳18.50",
      statLabel: "Live RMB Exchange Rate"
    },
    {
      badge: "Fastest Air Cargo to Dhaka",
      badgeIcon: Plane,
      title: "Guangzhou to Dhaka Air Freight",
      highlight: "7 - 12 Days Express Delivery",
      description: "Daily cargo flights from Guangzhou & Shenzhen to Hazrat Shahjalal International Airport. Fixed ৳750/kg including full customs duty, VAT & clearance.",
      ctaPrimary: "Ship via Air Cargo",
      ctaSecondary: "Track Live Flights",
      bgGradient: "from-[#101828] via-[#1e293b] to-[#0f3460]",
      statNumber: "7-12 Days",
      statLabel: "Average Flight Arrival Time"
    },
    {
      badge: "Massive Bulk Sea Freight",
      badgeIcon: Ship,
      title: "Cost-Effective Sea Container Shipping",
      highlight: "Lowest ৳280/KG or CBM Rate",
      description: "Ideal for heavy machinery, bulk garments, shoes, hardware and raw materials. Ningbo & Guangzhou port direct to Chittagong Port.",
      ctaPrimary: "Book Sea Cargo Carton",
      ctaSecondary: "Get CBM Quote",
      bgGradient: "from-[#101828] via-[#1e293b] to-[#064e3b]",
      statNumber: "৳280/kg",
      statLabel: "Starting Sea Cargo Rate"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];

  return (
    <div className="relative w-full overflow-hidden bg-[#101828] text-white py-10 md:py-16">
      {/* Ambient background glows */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[500px] h-[500px] bg-[#de1849]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-[400px] h-[400px] bg-[#de1849]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Hero Copy */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col gap-3.5"
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-[#f4a9b7] w-fit">
                  <slide.badgeIcon className="w-3.5 h-3.5 text-[#de1849]" />
                  <span>{slide.badge}</span>
                </div>

                {/* Title */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading tracking-tight leading-[1.15]">
                  {slide.title} <br className="hidden sm:inline" />
                  <span className="text-[#de1849]">
                    {slide.highlight}
                  </span>
                </h1>

                {/* Description */}
                <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed">
                  {slide.description}
                </p>

                {/* Action CTA Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onOpenCalculator}
                    className="px-6 py-3 bg-[#de1849] hover:bg-[#bc2444] text-white font-bold text-xs sm:text-sm rounded-lg shadow-lg shadow-[#de1849]/25 flex items-center gap-2 transition-all"
                  >
                    <Zap className="w-4 h-4 fill-white" />
                    <span>{slide.ctaPrimary}</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onOpenBooking}
                    className="px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm rounded-lg backdrop-blur-md border border-white/20 transition-all flex items-center gap-2"
                  >
                    <span>{slide.ctaSecondary}</span>
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Dots */}
            <div className="flex items-center gap-2 pt-6">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentSlide === idx ? 'w-8 bg-[#de1849]' : 'w-2 bg-slate-700 hover:bg-slate-500'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right: Live Interactive Quick Widget */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-xl p-5 shadow-2xl flex flex-col gap-3.5"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#de1849] animate-ping" />
                  <span className="font-heading font-bold text-sm text-slate-200">
                    China Direct Sourcing
                  </span>
                </div>
                <span className="text-[10px] font-semibold text-[#de1849] bg-[#de1849]/10 px-2 py-0.5 rounded-full border border-[#de1849]/20">
                  Verified BD
                </span>
              </div>

              {/* Key Trust Stats */}
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800">
                  <span className="text-xl sm:text-2xl font-black font-heading text-[#de1849] block">
                    {siteConfig.exchangeRateRmbToBdt.toFixed(2)} ৳
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    1 RMB Exchange
                  </span>
                </div>
                <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800">
                  <span className="text-xl sm:text-2xl font-black font-heading text-emerald-400 block">
                    ৳750/kg
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    Air Freight All-in
                  </span>
                </div>
              </div>

              {/* Trust checklist */}
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Customs Duty & VAT Included</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Free China Warehouse Inspection & Repacking</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>bKash / Nagad / Bank Local Currency Payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Uttara Sector 4 Dhaka Central Collection Office</span>
                </div>
              </div>

              <button
                onClick={onOpenTracker}
                className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 active:scale-[0.99] text-slate-200 hover:text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 border border-slate-700 transition-all"
              >
                <Package className="w-3.5 h-3.5 text-[#de1849]" />
                <span>Track an Existing Order (e.g. COBD-98241)</span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
