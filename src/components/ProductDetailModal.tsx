'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShoppingCart,
  Sparkles,
  Repeat,
  Flame,
  MessageCircle,
  ExternalLink
} from 'lucide-react';
import { Product } from '../types';
import { siteConfig } from '../data/siteConfig';

interface ProductDetailModalProps {
  product: Product | null;
  currency: 'BDT' | 'RMB';
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, color?: string, size?: string) => void;
  onBuyNow: (product: Product, quantity: number, color?: string, size?: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  currency,
  onClose,
  onAddToCart,
  onBuyNow,
}) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(product.minOrderQuantity || 1);
  const [selectedColor, setSelectedColor] = useState('Standard / Original');
  const sampleColors = ['Black', 'White', 'Navy Blue', 'Silver Gray'];

  const getTierPriceBdt = (qty: number) => {
    if (qty >= 50) return Math.round(product.priceBdt * 0.90);
    if (qty >= 10) return Math.round(product.priceBdt * 0.95);
    return product.priceBdt;
  };

  const currentUnitPriceBdt = getTierPriceBdt(quantity);
  const totalProductCostBdt = currentUnitPriceBdt * quantity;

  const unitWeightKg = product.estimatedWeightKg || 0.45;
  const totalWeightKg = Math.round(quantity * unitWeightKg * 10) / 10;
  const estimatedAirFreight = Math.round(totalWeightKg * siteConfig.shippingRates.air.standardPerKg);
  const estimatedSeaFreight = Math.round(totalWeightKg * siteConfig.shippingRates.sea.standardPerKg);

  const whatsappText = encodeURIComponent(
    `Hello China Online BD! I want to order this wholesale item from 1688:\n\n*Product:* ${product.title}\n*Quantity:* ${quantity} pcs\n*Price:* ৳${currentUnitPriceBdt} each (Total: ৳${totalProductCostBdt})\n*Product ID:* ${product.id}\n*Link:* https://www.chinaonlinebd.com/product/${product.id}`
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl border border-gray-200 max-w-3xl w-full p-6 relative overflow-hidden my-6"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Image & Specs */}
            <div className="flex flex-col gap-3">
              <div className="aspect-square w-full rounded-xl overflow-hidden bg-gray-50 border border-gray-200 relative">
                <img
                  src={product.picture}
                  alt={product.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80';
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  <span className="bg-[#de1849] text-white text-xs font-bold px-2.5 py-0.5 rounded shadow-sm">
                    1688 Factory Direct
                  </span>
                  {product.isOnePsale && (
                    <span className="bg-emerald-600 text-white text-xs font-bold px-2.5 py-0.5 rounded shadow-sm">
                      1 Piece Supported
                    </span>
                  )}
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Supplier Rating:</span>
                  <span className="font-bold text-amber-600 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    ★ {product.seller.rating} / 5.0
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">30-Day Repurchase:</span>
                  <span className="font-bold text-[#de1849]">{product.repurchaseRate}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Monthly Sold:</span>
                  <span className="font-bold text-gray-800">{product.monthSold.toLocaleString()} units</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Vendor ID:</span>
                  <span className="font-mono text-[11px] text-gray-600">{product.vendorId}</span>
                </div>
              </div>
            </div>

            {/* Right Details */}
            <div className="flex flex-col justify-between gap-4">
              <div>
                <h2 className="font-heading font-black text-lg sm:text-xl text-gray-900 leading-snug">
                  {product.title}
                </h2>

                <div className="mt-3 p-3 bg-[#fdf2f4] rounded-xl border border-[#de1849]/20 flex items-baseline justify-between">
                  <div>
                    <span className="text-2xl sm:text-3xl font-heading font-black text-[#de1849]">
                      ৳{currentUnitPriceBdt}
                    </span>
                    <span className="text-xs text-gray-500 ml-1.5">
                      / piece (¥{product.priceRmb.toFixed(2)} RMB)
                    </span>
                  </div>
                  <span className="text-xs font-bold text-gray-600">
                    MOQ: {product.minOrderQuantity} pcs
                  </span>
                </div>

                {/* Wholesale Volume Tiers */}
                <div className="mt-3">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                    Wholesale Bulk Tiers
                  </span>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className={`p-2 rounded-lg border ${quantity < 10 ? 'border-[#de1849] bg-[#fdf2f4] font-bold' : 'border-gray-200'}`}>
                      <span className="block text-[11px] text-gray-500">1 - 9 pcs</span>
                      <span className="font-heading font-bold text-gray-900">৳{product.priceBdt}</span>
                    </div>
                    <div className={`p-2 rounded-lg border ${quantity >= 10 && quantity < 50 ? 'border-[#de1849] bg-[#fdf2f4] font-bold' : 'border-gray-200'}`}>
                      <span className="block text-[11px] text-[#de1849] font-semibold">10 - 49 (5% off)</span>
                      <span className="font-heading font-bold text-gray-900">৳{Math.round(product.priceBdt * 0.95)}</span>
                    </div>
                    <div className={`p-2 rounded-lg border ${quantity >= 50 ? 'border-[#de1849] bg-[#fdf2f4] font-bold' : 'border-gray-200'}`}>
                      <span className="block text-[11px] text-emerald-600 font-semibold">50+ (10% off)</span>
                      <span className="font-heading font-bold text-gray-900">৳{Math.round(product.priceBdt * 0.90)}</span>
                    </div>
                  </div>
                </div>

                {/* Color Selector */}
                <div className="mt-3">
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    Select Color / Specification:
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {sampleColors.map((col) => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setSelectedColor(col)}
                        className={`px-2.5 py-1 rounded text-xs font-semibold border transition-all ${
                          selectedColor === col
                            ? 'bg-[#101828] text-white border-[#101828]'
                            : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        {col}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity Stepper */}
                <div className="mt-4 flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-xs font-bold text-gray-800">
                    Order Quantity:
                  </span>
                  <div className="flex items-center gap-3 bg-white border border-gray-200 rounded p-1">
                    <button
                      onClick={() => setQuantity(Math.max(product.minOrderQuantity || 1, quantity - 1))}
                      className="w-7 h-7 flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded text-sm font-bold"
                    >
                      -
                    </button>
                    <span className="text-sm font-bold text-gray-900 min-w-[28px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-7 h-7 flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded text-sm font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Estimated Freight Box */}
                <div className="mt-3 p-3 bg-gray-100/70 rounded-xl text-xs space-y-1">
                  <div className="flex justify-between text-gray-600">
                    <span>Est. Cargo Weight ({quantity} pcs):</span>
                    <span className="font-semibold text-gray-900">~{totalWeightKg} kg</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Air Cargo ({siteConfig.shippingRates.air.deliveryDays}):</span>
                    <span className="font-semibold text-gray-900">~৳{estimatedAirFreight.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Sea Cargo ({siteConfig.shippingRates.sea.deliveryDays}):</span>
                    <span className="font-semibold text-gray-900">~৳{estimatedSeaFreight.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 pt-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      onAddToCart(product, quantity, selectedColor);
                      onClose();
                    }}
                    className="py-3 bg-white border-2 border-[#de1849] hover:bg-[#fdf2f4] text-[#de1849] font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-sm"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>

                  <button
                    onClick={() => {
                      onBuyNow(product, quantity, selectedColor);
                      onClose();
                    }}
                    className="py-3 bg-[#de1849] hover:bg-[#bc2444] active:scale-98 text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#de1849]/25"
                  >
                    <span>Direct Buy (৳{totalProductCostBdt.toLocaleString()})</span>
                  </button>
                </div>

                <a
                  href={`https://wa.me/8801811677154?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire on WhatsApp (+8801811677154)</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
