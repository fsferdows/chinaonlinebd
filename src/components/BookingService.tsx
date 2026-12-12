'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Ship,
  Plane,
  Building,
  Copy,
  Check,
  Package,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  X
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface BookingServiceProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingService: React.FC<BookingServiceProps> = ({ isOpen, onClose }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [selectedHub, setSelectedHub] = useState<'guangzhou' | 'yiwu'>('guangzhou');
  const [shippingRoute, setShippingRoute] = useState<'air' | 'sea'>('air');
  const [clientName, setClientName] = useState('');
  const [cartonCount, setCartonCount] = useState<number>(1);
  const [trackingNumber, setTrackingNumber] = useState('');
  const [itemCategory, setItemCategory] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Generate unique shipping mark
  const generatedMark = `COBD-${shippingRoute.toUpperCase()}-${clientName ? clientName.replace(/\s+/g, '').toUpperCase().slice(0, 8) : 'GUEST'}-${Math.floor(100 + Math.random() * 900)}`;

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
  };

  if (!isOpen) return null;

  const currentHub =
    selectedHub === 'guangzhou'
      ? siteConfig.offices.guangzhouWarehouse
      : siteConfig.offices.yiwuWarehouse;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-2xl w-full p-6 relative overflow-hidden my-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                <Ship className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-black text-lg text-slate-900">
                  China Warehouse Self-Shipping Booking
                </h3>
                <p className="text-xs text-slate-500">
                  Deliver your supplier cartons directly to Guangzhou or Yiwu hubs with custom shipping mark
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Warehouse Hub Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                1. Select Destination Warehouse in China
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedHub('guangzhou')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedHub === 'guangzhou'
                      ? 'border-brand-500 bg-brand-50/60 ring-1 ring-brand-500'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className="font-bold text-xs text-slate-900 block">Guangzhou Logistics Hub (广州仓)</span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Best for Air Cargo (Daily flights) & South China factories
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedHub('yiwu')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedHub === 'yiwu'
                      ? 'border-blue-500 bg-blue-50/60 ring-1 ring-blue-500'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className="font-bold text-xs text-slate-900 block">Yiwu Logistics Hub (义乌仓)</span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Best for Sea Container bulk & Zhejiang/Yiwu market items
                  </span>
                </button>
              </div>
            </div>

            {/* Warehouse Address Copy Box */}
            <div className="p-3.5 bg-slate-900 text-white rounded-xl space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-brand-400 uppercase tracking-wider text-[11px]">
                  Provide This Address to Your Chinese Supplier:
                </span>
                <button
                  onClick={() => handleCopy(`${currentHub.addressZh}\nRecipient: ${currentHub.recipient}\nPhone: ${currentHub.phone}\nMark: ${generatedMark}`, 'full_addr')}
                  className="px-2 py-1 bg-white/10 hover:bg-white/20 text-slate-200 rounded text-[11px] flex items-center gap-1"
                >
                  {copiedKey === 'full_addr' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedKey === 'full_addr' ? 'Copied All' : 'Copy All'}</span>
                </button>
              </div>

              {/* Chinese Address */}
              <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 font-mono text-[11px]">
                <p className="text-slate-300 select-all leading-relaxed">
                  <strong>收货地址:</strong> {currentHub.addressZh}
                </p>
                <p className="text-slate-400 select-all mt-1">
                  <strong>收件人:</strong> {currentHub.recipient} | <strong>电话:</strong> {currentHub.phone}
                </p>
                <p className="text-brand-400 select-all mt-1">
                  <strong>唛头 (Shipping Mark):</strong> {generatedMark}
                </p>
              </div>
            </div>

            {/* Booking Form */}
            {!bookingSuccess ? (
              <form onSubmit={handleBookingSubmit} className="space-y-3 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Your Name / Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tanzilur Rahman"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/30"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Shipping Route *
                    </label>
                    <select
                      value={shippingRoute}
                      onChange={(e) => setShippingRoute(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500/30"
                    >
                      <option value="air">Air Cargo Express (7 - 12 Days | ৳750/kg)</option>
                      <option value="sea">Sea Container Freight (25 - 35 Days | ৳280/kg)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Total Cartons in Parcel *
                    </label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={cartonCount}
                      onChange={(e) => setCartonCount(parseInt(e.target.value) || 1)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/30"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      China Domestic Tracking (SF / ZTO / YTO)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. SF1824982123"
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono focus:outline-none focus:ring-2 focus:ring-brand-500/30"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!clientName}
                  className="w-full py-3 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-all mt-2"
                >
                  <Package className="w-4 h-4" />
                  <span>Register Shipping Booking & Generate Mark</span>
                </button>
              </form>
            ) : (
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-center space-y-2">
                <Check className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="font-heading font-bold text-sm text-emerald-900">
                  Booking Registered!
                </h4>
                <p className="text-xs text-slate-600">
                  Shipping Mark: <strong>{generatedMark}</strong> has been logged in our Guangzhou system. Once your supplier parcel arrives, we will weigh and notify you.
                </p>
                <button
                  onClick={() => setBookingSuccess(false)}
                  className="mt-2 text-xs font-bold text-emerald-700 underline"
                >
                  Book another parcel
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
