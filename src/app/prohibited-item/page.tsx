'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldAlert, ChevronRight, Search, AlertOctagon, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { prohibitedItemsList } from '../../data/prohibitedItems';
import { CartItem } from '../../types';
import { CartDrawer } from '../../components/CartDrawer';
import { ShippingCalculator } from '../../components/ShippingCalculator';
import { LiveTracker } from '../../components/LiveTracker';
import { ProhibitedItemsModal } from '../../components/ProhibitedItemsModal';
import { BookingService } from '../../components/BookingService';

export default function ProhibitedItemsPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currency, setCurrency] = useState<'BDT' | 'RMB'>('BDT');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filterText, setFilterText] = useState('');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isProhibitedOpen, setIsProhibitedOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const filteredItems = prohibitedItemsList.filter((item) =>
    item.nameEn.toLowerCase().includes(filterText.toLowerCase()) ||
    item.nameBn.includes(filterText) ||
    item.reason.toLowerCase().includes(filterText.toLowerCase())
  );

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
          <span className="text-[#de1849] font-medium">Customs Prohibited Items</span>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-10 w-full flex-1">
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-6 mb-8 flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-rose-100 text-[#de1849] flex items-center justify-center shrink-0">
            <AlertOctagon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-rose-900">
              নিষিদ্ধ পণ্য তালিকা (Customs Prohibited Items)
            </h1>
            <p className="text-xs sm:text-sm text-rose-800 mt-1 leading-relaxed">
              বাংলাদেশ কাস্টমস আইন এবং বেসামরিক বিমান চলাচল নীতিমালা অনুযায়ী নিম্নোক্ত পণ্যসমূহ চীন থেকে আকাশপথ বা সমুদ্রপথে আমদানি সম্পূর্ণ নিষিদ্ধ। ওয়েবসাইট থেকে ভুলবশত অর্ডার করলে অর্ডারটি স্বয়ংক্রিয়ভাবে বাতিল করা হবে।
            </p>
          </div>
        </div>

        {/* Filter input */}
        <div className="mb-6 relative">
          <input
            type="text"
            placeholder="Search prohibited item by name in English or বাংলা..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            className="w-full px-4 py-3 pl-10 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#de1849]/30 focus:border-[#de1849] shadow-sm"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        {/* Prohibited Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-bold text-sm text-[#101828]">{item.nameEn}</h2>
                  <p className="text-xs font-semibold text-[#de1849] font-bengali mt-0.5">{item.nameBn}</p>
                </div>
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded shrink-0 ${
                  item.category === 'banned' ? 'bg-rose-100 text-[#de1849]' : 'bg-amber-100 text-amber-800'
                }`}>
                  {item.category}
                </span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed border-t pt-2">
                {item.reason}
              </p>
            </div>
          ))}
        </div>
      </main>

      <Footer
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onOpenProhibited={() => setIsProhibitedOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cart={cart} onUpdateQuantity={() => {}} onRemoveItem={() => {}} />
      <ShippingCalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />
      <LiveTracker isOpen={isTrackerOpen} onClose={() => setIsTrackerOpen(false)} />
      <ProhibitedItemsModal isOpen={isProhibitedOpen} onClose={() => setIsProhibitedOpen(false)} />
      <BookingService isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
