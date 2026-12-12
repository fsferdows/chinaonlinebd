'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Plane, Ship, MapPin, Phone, ShieldCheck, ChevronRight, CheckCircle2, Copy, AlertTriangle } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { siteConfig } from '../../data/siteConfig';
import { CartItem } from '../../types';
import { CartDrawer } from '../../components/CartDrawer';
import { ShippingCalculator } from '../../components/ShippingCalculator';
import { LiveTracker } from '../../components/LiveTracker';
import { ProhibitedItemsModal } from '../../components/ProhibitedItemsModal';
import { BookingService } from '../../components/BookingService';

export default function ShippingServicePage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currency, setCurrency] = useState<'BDT' | 'RMB'>('BDT');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isProhibitedOpen, setIsProhibitedOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Form states
  const [shippingType, setShippingType] = useState<'AIR' | 'SEA'>('AIR');
  const [shippingMark, setShippingMark] = useState('COBD-');
  const [cartons, setCartons] = useState(1);
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [isSpecialItem, setIsSpecialItem] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [submittedBookingId, setSubmittedBookingId] = useState<string | null>(null);

  const [copiedAddress, setCopiedAddress] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAddress(label);
    setTimeout(() => setCopiedAddress(null), 2000);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      alert('Please accept terms and conditions before placing booking.');
      return;
    }
    const id = 'BK-' + Math.floor(100000 + Math.random() * 900000);
    setSubmittedBookingId(id);
  };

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
          <span className="text-[#de1849] font-medium">China Cargo & Shipping Service</span>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-10 w-full flex-1">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#de1849] bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
            China to Dhaka Direct Logistics
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101828] mt-3">
            Looking for Shipping Service
          </h1>
          <p className="text-sm text-gray-600 mt-2 leading-relaxed">
            Send your own parcels from suppliers anywhere in China to our Guangzhou & Yiwu warehouses. We handle air flight, sea container, customs clearance, and local doorstep delivery in Bangladesh.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-6 rounded-xl bg-gradient-to-br from-rose-50 to-white border-2 border-rose-200 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-[#de1849] text-white flex items-center justify-center shadow-md">
                  <Plane className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-base text-gray-900">Air Cargo Express</h2>
                  <p className="text-xs text-[#de1849] font-semibold">7 - 12 Days Delivery</p>
                </div>
              </div>
              <span className="text-2xl font-black text-[#de1849]">৳750<span className="text-xs font-normal text-gray-500">/kg</span></span>
            </div>
            <ul className="text-xs text-gray-600 space-y-2 mb-4">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Daily flights from Guangzhou Baiyun Airport</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 100% Customs Duty & Tax Included</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Best for fashion apparel, shoes, lightweight electronics</li>
            </ul>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md">
                  <Ship className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-base text-gray-900">Sea Freight Container</h2>
                  <p className="text-xs text-blue-600 font-semibold">25 - 35 Days Delivery</p>
                </div>
              </div>
              <span className="text-2xl font-black text-blue-700">৳280<span className="text-xs font-normal text-gray-500">/kg</span></span>
            </div>
            <ul className="text-xs text-gray-600 space-y-2 mb-4">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Weekly vessels from Ningbo & Guangzhou ports</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Chittagong Port Customs Cleared All-In</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Ideal for heavy machinery, bulk hardware, bags</li>
            </ul>
          </div>
        </div>

        {/* Warehouse Addresses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-3 border-b pb-2">
              <h3 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                <Plane className="w-4 h-4 text-[#de1849]" />
                <span>WAREHOUSE ADDRESS (By Air)</span>
              </h3>
              <button
                onClick={() => copyToClipboard('广州市白云区北湖北街十社停车场A1仓（导航至联滘路与北湖北路交叉口） 电话17665759512', 'air')}
                className="text-xs font-semibold text-[#de1849] hover:underline flex items-center gap-1"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedAddress === 'air' ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
            <p className="text-xs text-gray-800 leading-relaxed font-mono bg-gray-50 p-3 rounded border border-gray-200 select-all">
              广州市白云区北湖北街十社停车场A1仓（导航至联滘路与北湖北路交叉口）<br />
              电话: 17665759512
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-3 border-b pb-2">
              <h3 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                <Ship className="w-4 h-4 text-blue-600" />
                <span>WAREHOUSE ADDRESS (By Sea)</span>
              </h3>
              <button
                onClick={() => copyToClipboard('广州市白云区北湖北街十社停车场A2仓（导航至联滘路与北湖北路交叉口） 电话17665759512', 'sea')}
                className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedAddress === 'sea' ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
            <p className="text-xs text-gray-800 leading-relaxed font-mono bg-gray-50 p-3 rounded border border-gray-200 select-all">
              广州市白云区北湖北街十社停车场A2仓（导航至联滘路与北湖北路交叉口）<br />
              电话: 17665759512
            </p>
          </div>
        </div>

        {/* Booking Form */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold text-[#101828] mb-1">Create Cargo Booking</h2>
          <p className="text-xs text-gray-500 mb-6">Generate your unique China Online BD Shipping Mark before your supplier dispatches the parcel.</p>

          {submittedBookingId ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
              <h3 className="text-lg font-bold text-emerald-900">Booking Created Successfully!</h3>
              <p className="text-sm text-emerald-800 font-mono font-bold mt-1">
                Your Shipping Mark: <span className="bg-white px-2 py-1 rounded border border-emerald-300 text-[#de1849]">{shippingMark} / {submittedBookingId}</span>
              </p>
              <p className="text-xs text-emerald-700 mt-2 max-w-md mx-auto">
                Please instruct your 1688/Taobao supplier to write this mark clearly on the outside of all {cartons} cartons before sending to our Guangzhou warehouse.
              </p>
              <button
                onClick={() => setSubmittedBookingId(null)}
                className="mt-4 px-4 py-2 bg-[#de1849] text-white text-xs font-bold rounded-md hover:bg-[#bc2444] transition-colors"
              >
                Create Another Booking
              </button>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Shipping Method *</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setShippingType('AIR')}
                      className={`py-2 px-3 text-xs font-bold rounded-md border flex items-center justify-center gap-1.5 ${
                        shippingType === 'AIR'
                          ? 'bg-[#de1849] text-white border-[#de1849]'
                          : 'bg-white text-gray-700 border-gray-300'
                      }`}
                    >
                      <Plane className="w-4 h-4" />
                      <span>By Air (৳750/kg)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShippingType('SEA')}
                      className={`py-2 px-3 text-xs font-bold rounded-md border flex items-center justify-center gap-1.5 ${
                        shippingType === 'SEA'
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-gray-700 border-gray-300'
                      }`}
                    >
                      <Ship className="w-4 h-4" />
                      <span>By Sea (৳280/kg)</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Your Custom Shipping Mark *</label>
                  <input
                    type="text"
                    required
                    value={shippingMark}
                    onChange={(e) => setShippingMark(e.target.value)}
                    placeholder="e.g. COBD-YOURNAME-DHAKA"
                    className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#de1849]/30 focus:border-[#de1849] font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Total Cartons in this tracking *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={cartons}
                    onChange={(e) => setCartons(parseInt(e.target.value) || 1)}
                    className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#de1849]/30 focus:border-[#de1849]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Item Description *</label>
                  <input
                    type="text"
                    required
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                    placeholder="e.g. Ladies Shoes / Watch"
                    className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#de1849]/30 focus:border-[#de1849]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Total Quantity (Pcs)</label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g. 50 pcs"
                    className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#de1849]/30 focus:border-[#de1849]"
                  />
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="special"
                  checked={isSpecialItem}
                  onChange={(e) => setIsSpecialItem(e.target.checked)}
                  className="h-4 w-4 text-[#de1849] rounded border-gray-300"
                />
                <label htmlFor="special" className="cursor-pointer">
                  এই পণ্য কি ব্যাটারি, লিকুইড, কসমেটিকস বা পাউডার ক্যাটাগরির অন্তর্ভুক্ত? (Sensitive Items Require Prior Notice)
                </label>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="agree"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="h-4 w-4 text-[#de1849] rounded border-gray-300"
                />
                <label htmlFor="agree" className="text-xs text-gray-700 cursor-pointer">
                  I have read and agree to the <Link href="/privacy-policy" className="text-[#de1849] underline">Terms & Conditions</Link> before dispatching goods to the China warehouse.
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-[#de1849] hover:bg-[#bc2444] text-white font-bold text-sm rounded-md transition-colors shadow-sm"
              >
                Place Cargo Booking
              </button>
            </form>
          )}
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
