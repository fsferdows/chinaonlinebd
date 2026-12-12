'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { RotateCcw, ChevronRight, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { CartItem } from '../../types';
import { CartDrawer } from '../../components/CartDrawer';
import { ShippingCalculator } from '../../components/ShippingCalculator';
import { LiveTracker } from '../../components/LiveTracker';
import { ProhibitedItemsModal } from '../../components/ProhibitedItemsModal';
import { BookingService } from '../../components/BookingService';

export default function ReturnRefundPage() {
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
          <span className="text-[#de1849] font-medium">Return & Refund Policy</span>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-10 w-full flex-1">
        <div className="bg-white rounded-lg border border-gray-200 p-6 sm:p-10 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <RotateCcw className="w-5 h-5 text-[#de1849]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#de1849]">Terms of Service</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#101828]">Return & Refund Policy</h1>
          <p className="text-xs text-gray-400 mt-1 mb-6">Updated on 17 October, 2022</p>

          <div className="p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-md text-xs sm:text-sm text-amber-900 mb-8 leading-relaxed">
            <strong>গুরুত্বপূর্ণ তথ্যঃ</strong> আপনাদের অর্ডারকৃত পণ্যগুলোর রেডিস্টক আমাদের কাছে থাকে না। আপনারা অর্ডার করার পর সরাসরি চায়নার ১৬৮৮/আলিবাবা সেলার থেকে পণ্যগুলো ক্রয় করে আপনাদের দরজায় আমরা পৌঁছে দেই। আর তাই খুব সীমিত কিছু সুনির্দিষ্ট পরিস্থিতি ছাড়া আমাদের পক্ষে রিফান্ড অথবা রিটার্ন দেয়া সম্ভব হয় না।
          </div>

          <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base font-bold text-[#de1849]">কোন কোন ক্ষেত্রে রিফান্ড প্রযোজ্য হবেঃ</h2>
              <ul className="space-y-3 list-disc pl-5">
                <li>
                  <strong>পণ্যে ত্রুটি বা ক্ষতিগ্রস্থ থাকলে (২৪ ঘণ্টার নীতি):</strong> অর্ডার করা পণ্য আমাদের কাছ থেকে ডেলিভারি পাওয়ার পর পণ্যে যদি কোনো ত্রুটি থাকে, ড্যামেজ থাকে অথবা আপনাকে যদি ভুল বা অসম্পূর্ণ পণ্য পাঠানো হয়, শুধুমাত্র সেই ক্ষেত্রে ডেলিভারি পাওয়ার <strong>২৪ ঘণ্টার মধ্যে</strong> উপযুক্ত আনবক্সিং ভিডিও ও ছবির প্রমাণ সহ আমাদের রিফান্ড অপশনে আবেদন করতে হবে। ২৪ ঘণ্টা পার হয়ে গেলে কোনো আবেদন গ্রহণযোগ্য হবে না।
                </li>
                <li>
                  <strong>সেলারের কাছে স্টক না থাকলে:</strong> পেমেন্ট করার পর যদি দেখা যায় চায়না সেলারের কাছে স্টক নেই বা সেলার পণ্য পাঠাতে অপারগতা প্রকাশ করে, তবে আপনার সম্পূর্ণ টাকা তাৎক্ষণিকভাবে ওয়ালেটে বা মূল পেমেন্ট মেথডে ফেরত দেওয়া হবে।
                </li>
                <li>
                  <strong>অংশবিশেষ ডেলিভারি:</strong> অনেকগুলো পণ্য একসাথে অর্ডার করলে সেলার ভিন্ন ভিন্ন প্যাকেজে পাঠাতে পারে। যে পণ্যগুলো আগে আসবে তা ডেলিভারি দেওয়া হবে। বাকি পণ্যের জন্য অপেক্ষা করতে অপারগ হলে স্ট্যাটাস যাচাই সাপেক্ষে আনডেলিভার্ড পণ্যের মূল্য রিফান্ড প্রযোজ্য হবে।
                </li>
                <li>
                  <strong>কার্গো নিখোঁজ হলে:</strong> আকাশ বা সমুদ্র পথে কুরিয়ারে কোনো পার্সেল হারিয়ে গেলে আমাদের গ্যারান্টিড ক্ষতিপূরণ পলিসির আওতায় সম্পূর্ণ পণ্যের মূল্য প্রদান করা হবে।
                </li>
              </ul>
            </section>

            <section className="space-y-2 pt-4 border-t">
              <h2 className="text-base font-bold text-gray-900">যেসব ক্ষেত্রে রিফান্ড প্রযোজ্য নয়ঃ</h2>
              <ul className="space-y-2 list-disc pl-5 text-gray-600">
                <li>মন পরিবর্তনের কারণে পণ্য ফেরত নেওয়া হয় না।</li>
                <li>চায়না সেলার দ্বারা প্রেরিত পণ্যের সাইজ বা কালারের সূক্ষ্ম শেড তারতম্যের ক্ষেত্রে।</li>
                <li>পণ্য অর্ডার করার ৬ ঘণ্টা অতিবাহিত হওয়ার পর সেলার যদি অর্ডার প্রসেস করে ফেলে।</li>
              </ul>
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
