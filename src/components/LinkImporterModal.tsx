'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Link as LinkIcon,
  CheckCircle2,
  AlertCircle,
  X,
  ExternalLink,
  ShoppingCart,
  Plane,
  Scale,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Product } from '../types';
import { siteConfig } from '../data/siteConfig';

interface LinkImporterModalProps {
  url: string | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const LinkImporterModal: React.FC<LinkImporterModalProps> = ({
  url,
  onClose,
  onAddToCart,
}) => {
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(2);
  const [importedProduct, setImportedProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!url) return;
    setLoading(true);

    // Simulate smart 1688/Taobao scraper response
    const timer = setTimeout(() => {
      // Mock generated product from URL
      const mockRmbPrice = 28.5;
      const bdtPrice = Math.round(mockRmbPrice * siteConfig.exchangeRateRmbToBdt);

      setImportedProduct({
        id: `imported-${Date.now()}`,
        title: "2026 Factory Direct Wholesale Customized Item from 1688 Supplier",
        vendorId: "abb-b2b-verified-partner",
        picture: "https://cbu01.alicdn.com/img/ibank/O1CN013Y7bX328TpLhi04pD_!!2217779977934-0-cib.jpg",
        priceRmb: mockRmbPrice,
        priceBdt: bdtPrice,
        seller: {
          sale: "8420",
          rating: "4.9"
        },
        currency: "rmb",
        minOrderQuantity: 2,
        repurchaseRate: "34.5%",
        monthSold: 3200,
        isOnePsale: false,
        sellerIdentities: ["powerful_merchants", "tp_member"],
        estimatedWeightKg: 0.65
      });
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [url]);

  if (!url) return null;

  const estimatedAirShipping = importedProduct
    ? Math.round(quantity * (importedProduct.estimatedWeightKg || 0.5) * siteConfig.shippingRates.air.standardPerKg)
    : 0;

  const totalProductCost = importedProduct ? importedProduct.priceBdt * quantity : 0;
  const totalEstimatedCost = totalProductCost + estimatedAirShipping;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-lg w-full p-6 relative overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-brand-50 text-brand-600 rounded-xl">
                <LinkIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-black text-lg text-slate-900">
                  1688 / Taobao Link Importer
                </h3>
                <p className="text-xs text-slate-500 truncate max-w-xs">{url}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-3 text-center">
              <div className="w-10 h-10 border-3 border-brand-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm font-semibold text-slate-700">
                Fetching Live Product Specs & Factory Price...
              </p>
              <p className="text-xs text-slate-400">
                Querying 1688 catalog, seller trust score & weight...
              </p>
            </div>
          ) : importedProduct ? (
            <div className="space-y-4">
              {/* Product preview card */}
              <div className="flex gap-4 p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-slate-200 shrink-0">
                  <img
                    src={importedProduct.picture}
                    alt={importedProduct.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-[10px] font-bold bg-brand-500 text-white px-1.5 py-0.5 rounded">
                        1688 Verified
                      </span>
                      <span className="text-[10px] text-emerald-600 font-semibold">
                        ★ {importedProduct.seller.rating} Rating
                      </span>
                    </div>
                    <h4 className="text-xs font-semibold text-slate-900 line-clamp-2">
                      {importedProduct.title}
                    </h4>
                  </div>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-lg font-heading font-black text-brand-600">
                      ৳{importedProduct.priceBdt}
                    </span>
                    <span className="text-xs text-slate-400">
                      (¥{importedProduct.priceRmb} RMB)
                    </span>
                  </div>
                </div>
              </div>

              {/* Quantity selector */}
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div>
                  <span className="text-xs font-bold text-slate-700 block">Select Order Quantity</span>
                  <span className="text-[11px] text-slate-400">
                    MOQ: {importedProduct.minOrderQuantity} pcs
                  </span>
                </div>
                <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg p-1">
                  <button
                    onClick={() => setQuantity(Math.max(importedProduct.minOrderQuantity, quantity - 1))}
                    className="w-7 h-7 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded text-sm font-bold"
                  >
                    -
                  </button>
                  <span className="text-sm font-bold text-slate-900 min-w-[20px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-7 h-7 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded text-sm font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Cost breakdown */}
              <div className="bg-slate-900 text-slate-200 p-3.5 rounded-xl space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span>Product Subtotal ({quantity} pcs):</span>
                  <span className="font-semibold text-white">৳{totalProductCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Est. Air Freight ({quantity * 0.65}kg @ ৳750/kg):</span>
                  <span className="font-semibold text-white">৳{estimatedAirShipping.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-emerald-400">
                  <span>Customs Duty & Clearance:</span>
                  <span>৳0 (100% Included)</span>
                </div>
                <div className="h-px bg-slate-800 my-1" />
                <div className="flex justify-between text-sm font-bold text-white">
                  <span>Est. Total Landed in BD:</span>
                  <span className="text-brand-400 font-heading">
                    ৳{totalEstimatedCost.toLocaleString()} BDT
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2.5 pt-1">
                <button
                  onClick={() => {
                    onAddToCart(importedProduct, quantity);
                    onClose();
                  }}
                  className="flex-1 py-3 bg-brand-500 hover:bg-brand-600 active:scale-98 text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-3 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1"
                >
                  <span>Open 1688</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ) : null}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
