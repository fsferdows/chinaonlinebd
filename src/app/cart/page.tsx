'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, ChevronRight, ShoppingBag, Plane, Ship } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { CheckoutModal } from '../../components/CheckoutModal';
import { CartItem } from '../../types';
import { siteConfig } from '../../data/siteConfig';
import { ShippingCalculator } from '../../components/ShippingCalculator';
import { LiveTracker } from '../../components/LiveTracker';
import { ProhibitedItemsModal } from '../../components/ProhibitedItemsModal';
import { BookingService } from '../../components/BookingService';

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currency, setCurrency] = useState<'BDT' | 'RMB'>('BDT');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isProhibitedOpen, setIsProhibitedOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('cobd_cart');
      if (saved) {
        setCart(JSON.parse(saved));
      }
    } catch (e) {}
  }, []);

  const saveCart = (items: CartItem[]) => {
    setCart(items);
    try {
      localStorage.setItem('cobd_cart', JSON.stringify(items));
    } catch (e) {}
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    const updated = cart.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    saveCart(updated);
  };

  const handleRemoveItem = (productId: string) => {
    const updated = cart.filter((item) => item.product.id !== productId);
    saveCart(updated);
  };

  const subtotalBDT = cart.reduce(
    (sum, item) => sum + item.product.priceBdt * item.quantity,
    0
  );
  const subtotalRMB = cart.reduce(
    (sum, item) => sum + item.product.priceRmb * item.quantity,
    0
  );
  const totalWeightKg = (
    cart.reduce((sum, item) => sum + (item.product.weightKg || 0.4) * item.quantity, 0)
  ).toFixed(2);

  const estimatedAirFreight = Math.round(parseFloat(totalWeightKg) * 750);
  const estimatedSeaFreight = Math.round(parseFloat(totalWeightKg) * 280);

  return (
    <div className="min-h-screen flex flex-col bg-[#f9fafb]">
      <Navbar
        cart={cart}
        onOpenCart={() => {}}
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
          <span className="text-[#de1849] font-medium">Shopping Cart</span>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8 w-full flex-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#101828] mb-6 flex items-center gap-2">
          <ShoppingBag className="w-7 h-7 text-[#de1849]" />
          <span>Shopping Cart ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center shadow-sm">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-gray-800">Your cart is empty</h2>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              Explore 230+ hot wholesale products directly sourced from China 1688 factories in Bangladeshi Taka.
            </p>
            <Link
              href="/#catalog"
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-[#de1849] text-white text-xs font-bold rounded-md hover:bg-[#bc2444] transition-colors shadow-sm"
            >
              <span>Explore 1688 Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Items Table */}
            <div className="lg:col-span-8 bg-white rounded-lg border border-gray-200 shadow-sm p-4 sm:p-6 divide-y divide-gray-100">
              {cart.map((item) => (
                <div key={item.product.id} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                  <img
                    src={item.product.picture.includes('.jpg') ? item.product.picture.replace('.jpg', '.310x310.jpg') : item.product.picture}
                    alt={item.product.title}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80';
                    }}
                    className="w-20 h-20 object-cover rounded-md border border-gray-200 shrink-0 bg-gray-50"
                  />

                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm text-gray-900 truncate" title={item.product.title}>
                      {item.product.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Item ID: {item.product.id} | MOQ: {item.product.minOrderQuantity}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-xs">
                      <span className="font-bold text-[#de1849] text-sm">
                        ৳ {item.product.priceBdt.toLocaleString()}
                      </span>
                      <span className="text-gray-400">¥{item.product.priceRmb.toFixed(2)}</span>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-gray-200 rounded-md">
                        <button
                          onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1.5 text-gray-500 hover:text-gray-800"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-gray-800">{item.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1.5 text-gray-500 hover:text-gray-800"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => handleRemoveItem(item.product.id)}
                        className="text-xs text-rose-600 hover:text-rose-800 flex items-center gap-1 font-semibold"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Summary Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 space-y-4">
                <h2 className="text-base font-bold text-[#101828] border-b pb-3">Order Cost Summary</h2>

                <div className="space-y-2.5 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>1st Payment (Goods Total in BDT)</span>
                    <span className="font-bold text-gray-900 text-sm">৳ {subtotalBDT.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>RMB Equivalent (1 RMB = ৳18.50)</span>
                    <span className="font-medium text-gray-500">¥ {subtotalRMB.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Estimated Weight</span>
                    <span className="font-semibold text-gray-800">~{totalWeightKg} kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Air Freight (৳750/kg)</span>
                    <span className="text-gray-500">~৳ {estimatedAirFreight.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Customs Duty & Clearance</span>
                    <span className="text-emerald-600 font-bold">100% Free / Included</span>
                  </div>
                </div>

                <div className="border-t pt-3 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-gray-900">Advance Due Now:</span>
                  <span className="text-xl font-extrabold text-[#de1849]">৳ {subtotalBDT.toLocaleString()}</span>
                </div>

                <div className="p-3 bg-amber-50 rounded text-[11px] text-amber-900 leading-snug">
                  <strong>2-Step Payment Notice:</strong> Product price is paid in advance. Shipping weight charge is payable when cargo arrives at our Uttara Dhaka hub.
                </div>

                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full py-3 bg-[#de1849] hover:bg-[#bc2444] text-white font-bold text-sm rounded-md transition-colors shadow-sm flex items-center justify-center gap-2"
                >
                  <span>Proceed to SSLCommerz Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Verified Payment Partners */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                <span className="text-[10px] uppercase font-bold text-gray-400 block mb-2">Supported Payment Methods</span>
                <img src="/ssl.webp" alt="bKash, Nagad, Cards" className="w-full h-auto object-contain" />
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

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onOrderComplete={() => saveCart([])}
      />

      <ShippingCalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />
      <LiveTracker isOpen={isTrackerOpen} onClose={() => setIsTrackerOpen(false)} />
      <ProhibitedItemsModal isOpen={isProhibitedOpen} onClose={() => setIsProhibitedOpen(false)} />
      <BookingService isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
