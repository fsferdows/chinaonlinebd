'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ShieldCheck,
  Plane,
  Ship,
  PhoneCall,
  Clock,
  Award,
  Users,
  ChevronRight,
  Sparkles,
  MapPin,
  Mail,
  Phone
} from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { siteConfig } from '../../data/siteConfig';
import { CartItem } from '../../types';
import { CartDrawer } from '../../components/CartDrawer';
import { ShippingCalculator } from '../../components/ShippingCalculator';
import { LiveTracker } from '../../components/LiveTracker';
import { ProhibitedItemsModal } from '../../components/ProhibitedItemsModal';
import { BookingService } from '../../components/BookingService';

export default function AboutUsPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currency, setCurrency] = useState<'BDT' | 'RMB'>('BDT');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isProhibitedOpen, setIsProhibitedOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#f9fafb]">
      <Navbar
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onOpenProhibited={() => setIsProhibitedOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        currency={currency}
        setCurrency={setCurrency}
        onImportLink={() => {}}
      />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-2.5 text-xs text-gray-500 flex items-center gap-1.5">
          <Link href="/" className="hover:text-[#de1849]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[#de1849] font-medium">About Us</span>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-10 w-full flex-1">
        {/* Hero Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#de1849] bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
            About China Online BD
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101828] mt-3">
            Wholesale Buy from China & Alibaba in BDT
          </h1>
          <p className="text-sm text-gray-600 mt-2 leading-relaxed">
            Your trusted gateway to 1688, Taobao, and Alibaba factories. Delivering directly to Bangladeshi entrepreneurs and wholesalers with 100% customs clearance.
          </p>
        </div>

        {/* Why ChinaOnlineBD.com Section */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 sm:p-8 shadow-sm mb-10">
          <h2 className="text-xl sm:text-2xl font-bold text-[#de1849] mb-6 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-[#de1849]" />
            <span>Why ChinaOnlineBD.com?</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: "Convenient Online Purchase",
                desc: "A seamless online purchase experience with zero language barrier. Paste any 1688 or Taobao link and buy in seconds."
              },
              {
                title: "Factory Wholesale Prices",
                desc: "The best direct manufacturer wholesale prices and an endless variety of goods across electronics, apparel, and hardware."
              },
              {
                title: "12 Hours Live Customer Support",
                desc: "12 hours super-friendly customer service via Phone, WhatsApp (+8801811677154), Live Chat, and Facebook Messenger."
              },
              {
                title: "1500+ Positive Reviews",
                desc: "Over 1,500 verified reviews across Facebook and our website from Daraz sellers, boutique owners, and retail wholesalers."
              },
              {
                title: "Local Currency in BDT",
                desc: "Local currency payments accepted through bKash, Nagad, Rocket, Upay, Debit/Credit Cards, and local Bank transfers."
              },
              {
                title: "Unbeatable International Cargo",
                desc: "Cheapest international freight rates in Bangladesh: Air Cargo at ৳750/kg (7-12 Days) & Sea Freight at ৳280/kg (25-35 Days)."
              },
              {
                title: "100% Customs Cleared",
                desc: "All customs duty, port clearance, and VAT are completely handled by our in-house licensed clearing team in Dhaka & Chittagong."
              },
              {
                title: "Guaranteed Compensation",
                desc: "Guaranteed compensation policy for lost or transit-damaged purchases so your investment is always 100% safeguarded."
              }
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3.5 rounded-lg bg-gray-50/70 border border-gray-100">
                <CheckCircle2 className="w-5 h-5 text-[#de1849] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-[#101828]">{item.title}</h3>
                  <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global Logistics Network */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-rose-50 text-[#de1849] flex items-center justify-center mb-3">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-gray-900 mb-1">Dhaka Head Office</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              {siteConfig.offices.dhakaHeadquarters.address}
            </p>
            <p className="text-xs text-[#de1849] font-semibold mt-2">{siteConfig.phone}</p>
          </div>

          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
              <Plane className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-gray-900 mb-1">Guangzhou Airport Hub</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              {siteConfig.offices.guangzhouWarehouse.addressEn}
            </p>
            <p className="text-xs text-gray-500 mt-2">Daily Air Dispatches</p>
          </div>

          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
              <Ship className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-gray-900 mb-1">Yiwu Port Logistics Hub</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              {siteConfig.offices.yiwuWarehouse.addressEn}
            </p>
            <p className="text-xs text-gray-500 mt-2">Weekly Full Container Cargo</p>
          </div>
        </div>
      </main>

      {/* Floating Messenger Chat */}
      <div className="fixed right-6 bottom-20 z-50 md:bottom-8">
        <a
          href={siteConfig.messengerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-[#de1849] to-[#ff4757] text-white shadow-2xl hover:scale-105 active:scale-95 transition-all"
        >
          <span className="absolute inset-0 rounded-full bg-[#de1849] opacity-75 pulse-ring" />
          <svg className="h-6 w-6 relative z-10 fill-current" viewBox="0 0 24 24">
            <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.91 1.453 5.518 3.731 7.197V22l3.418-1.876c.904.251 1.86.387 2.851.387 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.042 12.443l-2.617-2.793-5.109 2.793 5.617-5.962 2.684 2.793 5.042-2.793-5.617 5.962z"/>
          </svg>
        </a>
      </div>

      <Footer
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onOpenProhibited={() => setIsProhibitedOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={() => {}}
        onRemoveItem={() => {}}
        onCheckout={() => {}}
      />
      <ShippingCalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />
      <LiveTracker isOpen={isTrackerOpen} onClose={() => setIsTrackerOpen(false)} />
      <ProhibitedItemsModal isOpen={isProhibitedOpen} onClose={() => setIsProhibitedOpen(false)} />
      <BookingService isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
