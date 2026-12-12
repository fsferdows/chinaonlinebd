'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { XCircle, ChevronRight, AlertCircle } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { CartItem } from '../../types';
import { CartDrawer } from '../../components/CartDrawer';
import { ShippingCalculator } from '../../components/ShippingCalculator';
import { LiveTracker } from '../../components/LiveTracker';
import { ProhibitedItemsModal } from '../../components/ProhibitedItemsModal';
import { BookingService } from '../../components/BookingService';

export default function CancellationPolicyPage() {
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
          <span className="text-[#de1849] font-medium">Cancellation Policy</span>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-10 w-full flex-1">
        <div className="bg-white rounded-lg border border-gray-200 p-6 sm:p-10 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <XCircle className="w-5 h-5 text-[#de1849]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#de1849]">Order Terms</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#101828]">Cancellation Policy</h1>
          <p className="text-xs text-gray-400 mt-1 mb-8">China Online BD Order Cancellation Rules</p>

          <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
            <p>
              আপনাদের অর্ডারকৃত পণ্যগুলোর রেডিস্টক আমাদের কাছে থাকে না। আপনারা অর্ডার করার পর সরাসরি চায়নার সেলারের সাথে যোগাযোগ করে আমরা পণ্যগুলো ক্রয় করি। তাই অর্ডার করার পূর্বে ক্যান্সলেশন পলিসি জেনে নেওয়া অত্যন্ত জরুরি।
            </p>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <h3 className="font-bold text-sm text-gray-900 mb-1">১। সরকার কর্তৃক নিষিদ্ধ পণ্য সংক্রান্ত বাতিলকরণ</h3>
                <p className="text-xs text-gray-600">
                  বাংলাদেশ সরকার বা কাস্টমস কর্তৃপক্ষ কর্তৃক নিষিদ্ধ এমন পণ্য অর্ডারের ক্ষেত্রে আমাদের সীমাবদ্ধতা রয়েছে। এক্ষেত্রে China Online BD গ্রাহকের অর্ডারটি সরাসরি বাতিল করার পূর্ণ অধিকার সংরক্ষণ করে।
                </p>
              </div>

              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <h3 className="font-bold text-sm text-gray-900 mb-1">২। ৬ ঘণ্টার সময়সীমা</h3>
                <p className="text-xs text-gray-600">
                  পণ্য অর্ডারের <strong>৬ ঘণ্টা পর</strong> কোনো গ্রাহক তার অর্ডারটি বাতিল করতে পারবেন না, কারণ উক্ত সময়ের মধ্যে চায়না ফ্যাক্টরিতে অর্ডার প্লেসমেন্ট ও ফান্ড ট্রান্সফার সম্পন্ন হয়ে যায়।
                </p>
              </div>

              <div className="p-4 rounded-lg bg-rose-50/50 border border-rose-200">
                <h3 className="font-bold text-sm text-[#de1849] mb-1">৩। ২.৫% গেটওয়ে ও প্রসেসিং ফি কর্তন</h3>
                <p className="text-xs text-gray-700 mb-2">
                  নিচের কারণগুলির কারণে যদি অর্ডার বাতিল করা হয়, তবে মোট অগ্রিম পেমেন্টের ২.৫% (পেমেন্ট গেটওয়ে ও প্রশাসনিক চার্জ) কেটে অবশিষ্ট অর্থ রিফান্ড করা হবেঃ
                </p>
                <ul className="text-xs text-gray-600 list-disc pl-5 space-y-1">
                  <li>গ্রাহক কর্তৃক ভুল প্রোডাক্ট, ভুল সাইজ বা ভুল কালার সিলেক্ট করে অর্ডার করলে।</li>
                  <li>অর্ডার কনফার্ম করার পর চায়না লোকাল কুরিয়ার চার্জ বা অন্য কোনো গ্রাহকপক্ষের কারণে অর্ডার বাতিল করতে চাইলে।</li>
                  <li>নিষিদ্ধ বা অনুমোদনহীন পণ্য অর্ডার করার কারণে বাতিল হলে।</li>
                </ul>
              </div>
            </div>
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
