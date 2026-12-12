'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package,
  Search,
  CheckCircle2,
  Clock,
  Plane,
  Ship,
  MapPin,
  X,
  Phone,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { mockTrackingOrders } from '../data/trackingData';
import { TrackingOrder } from '../types';

interface LiveTrackerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LiveTracker: React.FC<LiveTrackerProps> = ({ isOpen, onClose }) => {
  const [searchId, setSearchId] = useState('COBD-98241');
  const [activeOrder, setActiveOrder] = useState<TrackingOrder | null>(
    mockTrackingOrders['COBD-98241'] || null
  );
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const id = searchId.trim().toUpperCase();

    if (mockTrackingOrders[id]) {
      setActiveOrder(mockTrackingOrders[id]);
    } else {
      setErrorMsg(`No active parcel found for "${id}". Try sample ID "COBD-98241" or "COBD-77154".`);
      setActiveOrder(null);
    }
  };

  if (!isOpen) return null;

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
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-black text-lg text-slate-900">
                  Live China Cargo & Flight Tracker
                </h3>
                <p className="text-xs text-slate-500">
                  Real-time GPS status from Guangzhou/Yiwu warehouses to Dhaka Uttara hub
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

          {/* Search Form */}
          <form onSubmit={handleSearch} className="flex gap-2 mb-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="Enter Tracking ID (e.g. COBD-98241 or COBD-77154)"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500/30"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm rounded-xl transition-all"
            >
              Track Now
            </button>
          </form>

          {/* Quick sample chips */}
          <div className="flex items-center gap-2 mb-4 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">Quick Samples:</span>
            <button
              type="button"
              onClick={() => {
                setSearchId('COBD-98241');
                setActiveOrder(mockTrackingOrders['COBD-98241']);
                setErrorMsg('');
              }}
              className="px-2 py-0.5 bg-slate-100 hover:bg-slate-200 rounded text-[11px] font-mono text-slate-700"
            >
              COBD-98241 (Air to Dhaka)
            </button>
            <button
              type="button"
              onClick={() => {
                setSearchId('COBD-77154');
                setActiveOrder(mockTrackingOrders['COBD-77154']);
                setErrorMsg('');
              }}
              className="px-2 py-0.5 bg-slate-100 hover:bg-slate-200 rounded text-[11px] font-mono text-slate-700"
            >
              COBD-77154 (Sea Cargo)
            </button>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs font-semibold mb-4">
              {errorMsg}
            </div>
          )}

          {activeOrder && (
            <div className="space-y-4">
              {/* Summary Card */}
              <div className="p-4 bg-slate-900 text-white rounded-2xl flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs text-brand-400 font-bold">
                      {activeOrder.trackingId}
                    </span>
                    <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full text-slate-300">
                      {activeOrder.shippingType === 'air' ? '✈ Air Cargo Express' : '🚢 Sea Freight'}
                    </span>
                  </div>
                  <h4 className="font-heading font-black text-base sm:text-lg">
                    {activeOrder.customerName}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {activeOrder.itemsCount} Items • Weight: {activeOrder.totalWeightKg} kg
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                    Estimated Delivery
                  </span>
                  <span className="text-sm font-bold text-emerald-400 font-heading block">
                    {activeOrder.estimatedDelivery}
                  </span>
                </div>
              </div>

              {/* Stepper Timeline */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-4">
                  Logistics Milestones & Checkpoints
                </span>

                <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                  {activeOrder.steps.map((step, idx) => (
                    <div key={idx} className="relative">
                      {/* Step Circle Indicator */}
                      <div
                        className={`absolute -left-6 top-0 w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] ${
                          step.completed
                            ? step.current
                              ? 'bg-brand-500 ring-4 ring-brand-100 animate-pulse'
                              : 'bg-emerald-600'
                            : 'bg-slate-300'
                        }`}
                      >
                        {step.completed ? <CheckCircle2 className="w-3.5 h-3.5" /> : idx + 1}
                      </div>

                      <div className="flex flex-col">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-xs font-bold ${
                              step.current
                                ? 'text-brand-600 font-heading text-sm'
                                : step.completed
                                ? 'text-slate-900'
                                : 'text-slate-400'
                            }`}
                          >
                            {step.title}
                          </span>
                          <span className="text-[10px] text-slate-400 whitespace-nowrap">
                            {step.date}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-500 font-medium mt-0.5 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          {step.location}
                        </span>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
