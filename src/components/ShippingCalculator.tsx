'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator,
  Plane,
  Ship,
  Scale,
  Box,
  AlertTriangle,
  ArrowRight,
  Info,
  CheckCircle2,
  X
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface ShippingCalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShippingCalculator: React.FC<ShippingCalculatorProps> = ({ isOpen, onClose }) => {
  const [shippingType, setShippingType] = useState<'air' | 'sea'>('air');
  const [weightKg, setWeightKg] = useState<number>(3.5);
  const [productCostRmb, setProductCostRmb] = useState<number>(150);
  const [isSensitive, setIsSensitive] = useState<boolean>(false);
  const [deliveryLocation, setDeliveryLocation] = useState<'inside_dhaka' | 'outside_dhaka'>('inside_dhaka');

  // Dimensional calculation
  const [lengthCm, setLengthCm] = useState<number>(30);
  const [widthCm, setWidthCm] = useState<number>(20);
  const [heightCm, setHeightCm] = useState<number>(15);

  // Volumetric weight: Air is (L * W * H) / 5000 or 6000
  const volumetricWeightKg = Math.round(((lengthCm * widthCm * heightCm) / 6000) * 10) / 10;
  const cbm = Math.round(((lengthCm * widthCm * heightCm) / 1000000) * 1000) / 1000;

  // Chargeable weight is the greater of actual vs volumetric
  const chargeableWeight = Math.max(weightKg, volumetricWeightKg);

  // Calculations
  const ratePerKg =
    shippingType === 'air'
      ? isSensitive
        ? siteConfig.shippingRates.air.sensitivePerKg
        : siteConfig.shippingRates.air.standardPerKg
      : siteConfig.shippingRates.sea.standardPerKg;

  const productCostBdt = Math.round(productCostRmb * siteConfig.exchangeRateRmbToBdt);
  const internationalShippingBdt = Math.round(chargeableWeight * ratePerKg);
  const localDeliveryBdt =
    deliveryLocation === 'inside_dhaka'
      ? siteConfig.shippingRates.localDelivery.insideDhaka
      : siteConfig.shippingRates.localDelivery.outsideDhaka;

  const totalLandedCostBdt = productCostBdt + internationalShippingBdt + localDeliveryBdt;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-2xl w-full p-6 relative overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 bg-brand-50 text-brand-600 rounded-xl">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-black text-xl text-slate-900">
                  China to Bangladesh Cost Calculator
                </h3>
                <p className="text-xs text-slate-500">
                  Accurate estimate including air/sea freight, customs duties & local courier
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

          <div className="space-y-5">
            {/* Shipping Mode Switcher */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                1. Select Shipping Method
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setShippingType('air')}
                  className={`p-3 rounded-xl border text-left transition-all flex items-start gap-3 ${
                    shippingType === 'air'
                      ? 'border-brand-500 bg-brand-50/50 shadow-sm ring-1 ring-brand-500'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <Plane className={`w-5 h-5 mt-0.5 ${shippingType === 'air' ? 'text-brand-600' : 'text-slate-400'}`} />
                  <div>
                    <span className="font-bold text-sm text-slate-900 block">Air Cargo Express</span>
                    <span className="text-xs text-brand-600 font-semibold block">৳{siteConfig.shippingRates.air.standardPerKg}/kg</span>
                    <span className="text-[11px] text-slate-500 block">7 - 12 days arrival via Dhaka Airport</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setShippingType('sea')}
                  className={`p-3 rounded-xl border text-left transition-all flex items-start gap-3 ${
                    shippingType === 'sea'
                      ? 'border-blue-500 bg-blue-50/50 shadow-sm ring-1 ring-blue-500'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <Ship className={`w-5 h-5 mt-0.5 ${shippingType === 'sea' ? 'text-blue-600' : 'text-slate-400'}`} />
                  <div>
                    <span className="font-bold text-sm text-slate-900 block">Sea Container Cargo</span>
                    <span className="text-xs text-blue-600 font-semibold block">৳{siteConfig.shippingRates.sea.standardPerKg}/kg</span>
                    <span className="text-[11px] text-slate-500 block">25 - 35 days arrival via Chittagong Port</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Product Value & Weight */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Product Value in RMB (¥)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">¥</span>
                  <input
                    type="number"
                    min="1"
                    value={productCostRmb}
                    onChange={(e) => setProductCostRmb(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full pl-8 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
                  />
                </div>
                <span className="text-[11px] text-slate-500 mt-1 block">
                  Converted: ৳{productCostBdt.toLocaleString()} BDT (Rate: {siteConfig.exchangeRateRmbToBdt})
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Actual Cargo Weight (KG)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <Scale className="w-4 h-4" />
                  </span>
                  <input
                    type="number"
                    step="0.1"
                    min="0.5"
                    value={weightKg}
                    onChange={(e) => setWeightKg(Math.max(0.1, parseFloat(e.target.value) || 0.1))}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
                  />
                </div>
                <span className="text-[11px] text-slate-500 mt-1 block">
                  Chargeable weight: <strong>{chargeableWeight} kg</strong>
                </span>
              </div>
            </div>

            {/* Optional Dimensions & Sensitive Category */}
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Box className="w-4 h-4 text-slate-500" />
                  Carton Dimensions (Optional for Volumetric Weight)
                </span>
                <span className="text-[11px] text-slate-500">
                  Volumetric: {volumetricWeightKg} kg | {cbm} CBM
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <input
                    type="number"
                    placeholder="Length"
                    value={lengthCm}
                    onChange={(e) => setLengthCm(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-center"
                  />
                  <span className="text-[10px] text-slate-400 block text-center mt-0.5">Length (cm)</span>
                </div>
                <div>
                  <input
                    type="number"
                    placeholder="Width"
                    value={widthCm}
                    onChange={(e) => setWidthCm(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-center"
                  />
                  <span className="text-[10px] text-slate-400 block text-center mt-0.5">Width (cm)</span>
                </div>
                <div>
                  <input
                    type="number"
                    placeholder="Height"
                    value={heightCm}
                    onChange={(e) => setHeightCm(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-center"
                  />
                  <span className="text-[10px] text-slate-400 block text-center mt-0.5">Height (cm)</span>
                </div>
              </div>

              {/* Sensitive Toggle */}
              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className={`w-4 h-4 ${isSensitive ? 'text-amber-500' : 'text-slate-400'}`} />
                  <div>
                    <span className="text-xs font-semibold text-slate-800 block">Battery / Liquid / Powder / Magnetic Goods?</span>
                    <span className="text-[10px] text-slate-500 block">Special aviation packaging surcharge (+৳100/kg)</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={isSensitive}
                  onChange={(e) => setIsSensitive(e.target.checked)}
                  className="w-4 h-4 text-brand-600 rounded border-slate-300 focus:ring-brand-500"
                />
              </div>
            </div>

            {/* Delivery Destination */}
            <div className="flex items-center gap-4 text-xs font-medium">
              <span className="text-slate-700 font-bold">Bangladesh Delivery:</span>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="destination"
                  checked={deliveryLocation === 'inside_dhaka'}
                  onChange={() => setDeliveryLocation('inside_dhaka')}
                  className="text-brand-600 focus:ring-brand-500"
                />
                <span>Inside Dhaka (৳80)</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="destination"
                  checked={deliveryLocation === 'outside_dhaka'}
                  onChange={() => setDeliveryLocation('outside_dhaka')}
                  className="text-brand-600 focus:ring-brand-500"
                />
                <span>Outside Dhaka (৳150)</span>
              </label>
            </div>

            {/* Breakdown Summary Box */}
            <div className="bg-slate-900 text-white p-4 rounded-xl space-y-2.5">
              <div className="flex justify-between text-xs text-slate-300">
                <span>1. Product Cost ({productCostRmb} RMB):</span>
                <span className="font-semibold text-white">৳{productCostBdt.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-300">
                <span>2. International Freight ({chargeableWeight}kg × ৳{ratePerKg}):</span>
                <span className="font-semibold text-white">৳{internationalShippingBdt.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-300">
                <span>3. Customs Duty & VAT (Included in Freight):</span>
                <span className="font-semibold text-emerald-400">৳0 (FREE 100% Cleared)</span>
              </div>
              <div className="flex justify-between text-xs text-slate-300">
                <span>4. Local Courier in Bangladesh:</span>
                <span className="font-semibold text-white">৳{localDeliveryBdt}</span>
              </div>

              <div className="h-px bg-slate-800 my-2" />

              <div className="flex justify-between items-center text-sm font-bold">
                <span className="text-slate-200">Total Landed Cost in Bangladesh:</span>
                <span className="text-xl font-heading font-black text-brand-400">
                  ৳{totalLandedCostBdt.toLocaleString()} BDT
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs rounded-xl transition-all shadow-md"
            >
              Done Calculating
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
