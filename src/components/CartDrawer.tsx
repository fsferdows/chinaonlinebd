'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShoppingCart,
  Trash2,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  currency?: 'BDT' | 'RMB';
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout?: () => void;
  onCheckout?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  currency = 'BDT',
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onCheckout,
}) => {
  const handleProceed = onProceedToCheckout || onCheckout || onClose;
  const subtotalBdt = cart.reduce(
    (sum, item) => sum + item.product.priceBdt * item.quantity,
    0
  );
  const subtotalRmb = cart.reduce(
    (sum, item) => sum + item.product.priceRmb * item.quantity,
    0
  );
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-md bg-white h-full shadow-2xl z-10 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-[#fdf2f4] text-[#de1849] rounded-xl">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-base text-gray-900">
                    China Online BD Cart
                  </h3>
                  <span className="text-xs text-gray-500">
                    {totalItemsCount} wholesale items selected
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-200/60 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="py-20 text-center flex flex-col items-center justify-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                    <ShoppingCart className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-700">Your cart is empty</h4>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Explore wholesale 1688 products to add items.
                    </p>
                  </div>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex gap-3 relative"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-200 shrink-0">
                      <img
                        src={item.product.picture}
                        alt={item.product.title}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80';
                        }}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-xs font-semibold text-gray-900 line-clamp-1 pr-6">
                          {item.product.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-0.5 text-[11px] text-gray-500">
                          {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                          <span>MOQ: {item.product.minOrderQuantity}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-baseline gap-1">
                          <span className="font-heading font-black text-sm text-[#de1849]">
                            ৳{(item.product.priceBdt * item.quantity).toLocaleString()}
                          </span>
                          <span className="text-[10px] text-gray-400">
                            (৳{item.product.priceBdt}/pc)
                          </span>
                        </div>

                        {/* Quantity Stepper */}
                        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded p-0.5">
                          <button
                            onClick={() =>
                              onUpdateQuantity(
                                item.product.id,
                                Math.max(item.product.minOrderQuantity || 1, item.quantity - 1)
                              )
                            }
                            className="w-5 h-5 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded text-xs font-bold"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold text-gray-800 min-w-[16px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="w-5 h-5 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded text-xs font-bold"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="absolute top-2.5 right-2.5 text-gray-400 hover:text-[#de1849] transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-4 border-t border-gray-200 bg-gray-50 space-y-3">
                <div className="p-2.5 bg-[#fdf2f4] rounded-xl border border-[#de1849]/20 text-[11px] text-[#de1849] flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#de1849] shrink-0 mt-0.5" />
                  <div>
                    <strong>2-Step Advance System:</strong>
                    <p className="text-gray-600 leading-tight mt-0.5">
                      1st Advance: Product cost. 2nd Payment: Air/Sea freight based on exact weight upon arrival in Uttara Dhaka.
                    </p>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Wholesale Total (RMB):</span>
                    <span className="font-mono">¥{subtotalRmb.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-base font-bold text-gray-900">
                    <span>1st Payment (BDT):</span>
                    <span className="text-xl font-heading font-black text-[#de1849]">
                      ৳{subtotalBdt.toLocaleString()}
                    </span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleProceed}
                  className="w-full py-3.5 bg-[#de1849] hover:bg-[#bc2444] text-white font-bold text-sm rounded-xl shadow-lg shadow-[#de1849]/25 flex items-center justify-center gap-2 transition-all"
                >
                  <span>Proceed to Payment Gateway</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
