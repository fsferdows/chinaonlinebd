'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, ChevronRight, Lock, FileText } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { siteConfig } from '../../data/siteConfig';
import { CartItem } from '../../types';
import { CartDrawer } from '../../components/CartDrawer';
import { ShippingCalculator } from '../../components/ShippingCalculator';
import { LiveTracker } from '../../components/LiveTracker';
import { ProhibitedItemsModal } from '../../components/ProhibitedItemsModal';
import { BookingService } from '../../components/BookingService';

export default function PrivacyPolicyPage() {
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

      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-2.5 text-xs text-gray-500 flex items-center gap-1.5">
          <Link href="/" className="hover:text-[#de1849]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[#de1849] font-medium">Privacy Policy</span>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-10 w-full flex-1">
        <div className="bg-white rounded-lg border border-gray-200 p-6 sm:p-10 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Lock className="w-5 h-5 text-[#de1849]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#de1849]">Legal & Data Protection</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#101828]">Privacy Policy | China Online BD</h1>
          <p className="text-xs text-gray-400 mt-1 mb-8">Updated on 27 January, 2026</p>

          <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base font-bold text-[#101828]">১. ব্যক্তিগত তথ্য (Personal Information)</h2>
              <p>
                ChinaOnlineBD.com এ রেজিস্ট্রেশন, অ্যাকাউন্ট তৈরি অথবা অর্ডার করার সময় আমরা আপনার নাম, ফোন নম্বর, ইমেইল অ্যাড্রেস এবং ডেলিভারি ঠিকানা সংগ্রহ করি। এই তথ্য শুধুমাত্র আপনার অর্ডার প্রসেসিং, কাস্টমস হ্যান্ডলিং এবং পণ্য নিরাপদে আপনার ঠিকানায় পৌঁছে দেওয়ার জন্য ব্যবহৃত হয়।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-[#101828]">২. লেনদেন সংক্রান্ত তথ্য ও নিরাপত্তা (Transaction & Payment Security)</h2>
              <p>
                আমাদের ওয়েবসাইটে সকল লেনদেন SSLCommerz পেমেন্ট গেটওয়ের মাধ্যমে সম্পূর্ণ এনক্রিপ্টেড (128-bit SSL) অবস্থায় সম্পন্ন হয়। আপনার bKash, Nagad, Rocket পিন, ক্রেডিট/ডেবিট কার্ড নম্বর অথবা ব্যাংক অ্যাকাউন্ট সম্পর্কিত কোনো সংবেদনশীল তথ্য আমাদের সার্ভারে সংরক্ষিত থাকে না।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-[#101828]">৩. তথ্য সরবরাহ ও তৃতীয় পক্ষ (Data Disclosure)</h2>
              <p>
                আমরা আপনার ব্যক্তিগত তথ্য অন্য কোনো ব্যক্তি বা বাণিজ্যিক প্রতিষ্ঠানের কাছে বিক্রয় অথবা হস্তান্তর করি না। শুধুমাত্র পণ্য ডেলিভারির জন্য অনুমোদিত কুরিয়ার সার্ভিস (যেমন: Pathao, Steadfast, eCourier) কে প্রয়োজনীয় নাম, ঠিকানা এবং ফোন নম্বর সরবরাহ করা হয়। এছাড়া রাষ্ট্রীয় আইন প্রয়োগকারী সংস্থা প্রয়োজনে তথ্য চাইলে আমরা প্রচলিত আইন অনুযায়ী তা দিতে বাধ্য থাকবো।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-[#101828]">৪. কুকিজ ও ট্র্যাকিং (Cookies & Analytics)</h2>
              <p>
                কুকিস হলো ছোট ফাইল যা আপনার সম্মতির মাধ্যমে আপনার ডিভাইসে সংরক্ষণ করা হয়। এর মাধ্যমে আমরা ব্রাউজার চিনতে পারি এবং ভবিষ্যতে আরও ভালো শপিং অভিজ্ঞতা দিতে পারি। ওয়েবসাইট ব্যবহারের পরিসংখ্যান বিশ্লেষণে আমরা গুগল অ্যানালিটিক্স ব্যবহার করি।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-[#101828]">৫. গোপনীয়তা নীতিমালা পরিবর্তন ও আপনার সম্মতি</h2>
              <p>
                ChinaOnlineBD.com যেকোনো সময় এই গোপনীয়তা নীতিমালা সংশোধন বা পরিবর্তনের অধিকার সংরক্ষণ করে। আমাদের ওয়েবসাইট ব্যবহার করার মাধ্যমে আপনি এই গোপনীয়তা নীতিমালায় সম্মতি প্রদান করছেন। কোনো জিজ্ঞাসা থাকলে আমাদের সাথে <strong>+8801811677154</strong> নম্বরে যোগাযোগ করুন।
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onOpenProhibited={() => setIsProhibitedOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cart={cart} onUpdateQuantity={() => {}} onRemoveItem={() => {}} onCheckout={() => {}} />
      <ShippingCalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />
      <LiveTracker isOpen={isTrackerOpen} onClose={() => setIsTrackerOpen(false)} />
      <ProhibitedItemsModal isOpen={isProhibitedOpen} onClose={() => setIsProhibitedOpen(false)} />
      <BookingService isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
