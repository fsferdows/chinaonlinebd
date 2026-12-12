'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  User,
  Package,
  Plane,
  Ship,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  ChevronRight,
  TrendingUp,
  CreditCard,
  MapPin,
  ExternalLink
} from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { mockTrackingOrders } from '../../data/trackingData';
import { CartItem } from '../../types';
import { CartDrawer } from '../../components/CartDrawer';
import { ShippingCalculator } from '../../components/ShippingCalculator';
import { LiveTracker } from '../../components/LiveTracker';
import { ProhibitedItemsModal } from '../../components/ProhibitedItemsModal';
import { BookingService } from '../../components/BookingService';

export default function DashboardPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currency, setCurrency] = useState<'BDT' | 'RMB'>('BDT');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isProhibitedOpen, setIsProhibitedOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const [activeTab, setActiveTab] = useState<'orders' | 'shipments' | 'wallet'>('orders');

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
          <span className="text-[#de1849] font-medium">Customer Dashboard</span>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8 w-full flex-1">
        {/* User Profile Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#de1849] text-white flex items-center justify-center font-bold text-2xl shadow-md">
              CO
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#101828]">Wholesale Merchant Account</h1>
              <p className="text-xs text-gray-500 mt-0.5">Member ID: COBD-USR-4921 | Verified Buyer</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>Customs KYC Verified</span>
                </span>
                <span className="text-[10px] bg-rose-100 text-[#de1849] font-bold px-2 py-0.5 rounded">
                  Uttara Hub Pickup Active
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsTrackerOpen(true)}
              className="px-4 py-2 bg-slate-900 text-white rounded-md text-xs font-bold hover:bg-slate-800 transition-colors"
            >
              Live Cargo Tracker
            </button>
            <button
              onClick={() => setIsBookingOpen(true)}
              className="px-4 py-2 bg-[#de1849] text-white rounded-md text-xs font-bold hover:bg-[#bc2444] transition-colors"
            >
              Self-Shipping Booking
            </button>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <div className="flex items-center gap-4 border-b border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'orders'
                ? 'border-[#de1849] text-[#de1849]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            Active Orders (2)
          </button>
          <button
            onClick={() => setActiveTab('shipments')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'shipments'
                ? 'border-[#de1849] text-[#de1849]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            Air & Sea Shipments (3)
          </button>
          <button
            onClick={() => setActiveTab('wallet')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'wallet'
                ? 'border-[#de1849] text-[#de1849]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            BDT Wallet & Invoices
          </button>
        </div>

        {/* TAB 1: Active Orders */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b pb-3 text-xs">
                <div>
                  <span className="font-bold text-gray-900">Order #COBD-98241</span>
                  <span className="text-gray-400 ml-2">Placed on 21 Nov 2026</span>
                </div>
                <span className="bg-blue-100 text-blue-800 font-bold px-2.5 py-0.5 rounded text-[11px]">
                  Flight Departed Guangzhou
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs text-gray-600">
                <div>
                  <span className="text-gray-400 block">Total Goods Value:</span>
                  <span className="font-bold text-[#de1849] text-sm">৳ 14,800 BDT</span>
                </div>
                <div>
                  <span className="text-gray-400 block">Advance 1st Payment:</span>
                  <span className="font-bold text-emerald-600">Paid via bKash (TrxID: 9X7A12)</span>
                </div>
                <div>
                  <span className="text-gray-400 block">Shipment Mode:</span>
                  <span className="font-bold text-gray-800 flex items-center gap-1">
                    <Plane className="w-3.5 h-3.5 text-[#de1849]" />
                    Air Express (4.2 kg)
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block">Est. Delivery to Uttara:</span>
                  <span className="font-bold text-gray-900">24-25 Nov 2026</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b pb-3 text-xs">
                <div>
                  <span className="font-bold text-gray-900">Order #COBD-88319</span>
                  <span className="text-gray-400 ml-2">Placed on 18 Nov 2026</span>
                </div>
                <span className="bg-amber-100 text-amber-800 font-bold px-2.5 py-0.5 rounded text-[11px]">
                  China Warehouse QC Repacked
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs text-gray-600">
                <div>
                  <span className="text-gray-400 block">Total Goods Value:</span>
                  <span className="font-bold text-[#de1849] text-sm">৳ 28,500 BDT</span>
                </div>
                <div>
                  <span className="text-gray-400 block">Advance 1st Payment:</span>
                  <span className="font-bold text-emerald-600">Paid via SSLCommerz / Card</span>
                </div>
                <div>
                  <span className="text-gray-400 block">Shipment Mode:</span>
                  <span className="font-bold text-gray-800 flex items-center gap-1">
                    <Ship className="w-3.5 h-3.5 text-blue-600" />
                    Sea Container (18.5 kg)
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block">Est. Delivery to Uttara:</span>
                  <span className="font-bold text-gray-900">10-15 Dec 2026</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Shipments Timeline */}
        {activeTab === 'shipments' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(mockTrackingOrders).map(([id, info]) => (
              <div key={id} className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between border-b pb-2">
                  <span className="font-mono font-bold text-xs text-gray-800">{info.trackingId}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    info.shippingType === 'air' ? 'bg-rose-100 text-[#de1849]' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {info.shippingType.toUpperCase()} Cargo ({info.totalWeightKg} kg)
                  </span>
                </div>
                <p className="text-xs text-gray-700 font-semibold">{info.customerName} - {info.itemsCount} items</p>
                <div className="text-[11px] text-gray-500 space-y-1">
                  <div>Status: <span className="font-bold text-gray-800 capitalize">{info.status.replace('_', ' ')}</span></div>
                  <div>Last Update: <span className="text-gray-800">{info.steps[info.steps.length - 1]?.title}</span></div>
                  <div>Est. Delivery: <span className="text-[#de1849] font-bold">{info.estimatedDelivery}</span></div>
                </div>
                <button
                  onClick={() => setIsTrackerOpen(true)}
                  className="w-full py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold rounded transition-colors"
                >
                  View Live Timeline
                </button>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: Wallet & Invoices */}
        {activeTab === 'wallet' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-3">
              <span className="text-xs text-gray-500 uppercase font-bold">BDT Account Balance</span>
              <p className="text-3xl font-extrabold text-[#de1849]">৳ 4,500.00</p>
              <p className="text-xs text-gray-400">Available for 1688 product advance payments.</p>
              <button
                onClick={() => alert('Top-up via bKash/Nagad available at checkout.')}
                className="w-full py-2 bg-[#de1849] text-white text-xs font-bold rounded hover:bg-[#bc2444]"
              >
                Top Up via bKash / Nagad
              </button>
            </div>

            <div className="md:col-span-2 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
              <h3 className="font-bold text-sm text-[#101828] mb-4">Official Tax Invoices</h3>
              <div className="space-y-3">
                {[
                  { id: 'INV-2026-1049', date: '21 Nov 2026', amount: '৳ 14,800', status: 'Settled' },
                  { id: 'INV-2026-1021', date: '18 Nov 2026', amount: '৳ 28,500', status: 'Settled' },
                  { id: 'INV-2026-0988', date: '10 Nov 2026', amount: '৳ 8,250', status: 'Settled' }
                ].map((inv) => (
                  <div key={inv.id} className="flex items-center justify-between p-3 rounded bg-gray-50 text-xs">
                    <div>
                      <span className="font-bold text-gray-900 block">{inv.id}</span>
                      <span className="text-gray-400">{inv.date}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-gray-800 block">{inv.amount}</span>
                      <span className="text-emerald-600 font-semibold">{inv.status}</span>
                    </div>
                    <button
                      onClick={() => alert(`Downloading official PDF Invoice ${inv.id}...`)}
                      className="px-3 py-1 bg-white border border-gray-300 rounded text-gray-700 hover:bg-gray-100 flex items-center gap-1 font-semibold"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#de1849]" />
                      <span>PDF</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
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
