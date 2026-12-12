'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  ShoppingCart,
  Zap,
  PhoneCall,
  ShieldCheck,
  Plane,
  Ship,
  Sparkles,
  Repeat,
  Flame,
  Award,
  Clock,
  CheckCircle2,
  Share2
} from 'lucide-react';
import { Navbar } from '../../../components/Navbar';
import { Footer } from '../../../components/Footer';
import { CartDrawer } from '../../../components/CartDrawer';
import { CheckoutModal } from '../../../components/CheckoutModal';
import { ShippingCalculator } from '../../../components/ShippingCalculator';
import { LiveTracker } from '../../../components/LiveTracker';
import { ProhibitedItemsModal } from '../../../components/ProhibitedItemsModal';
import { BookingService } from '../../../components/BookingService';
import productsData from '../../../data/products.json';
import { categories } from '../../../data/categories';
import { ProductCard } from '../../../components/ProductCard';
import { Product, CartItem } from '../../../types';
import { siteConfig } from '../../../data/siteConfig';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  const allProducts = productsData as Product[];
  const product = allProducts.find((p) => p.id === id) || allProducts[0];
  const category = categories.find((c) => c.id === product.category);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [currency, setCurrency] = useState<'BDT' | 'RMB'>('BDT');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const [quantity, setQuantity] = useState<number>(product.minOrderQuantity || 1);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors?.[0] || 'Default');
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes?.[0] || 'Standard');

  // Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isProhibitedOpen, setIsProhibitedOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Bulk Tier Pricing Calculation
  let tierDiscount = 0;
  if (quantity >= 50) tierDiscount = 0.10;
  else if (quantity >= 10) tierDiscount = 0.05;

  const unitPriceBDT = Math.round(product.priceBdt * (1 - tierDiscount));
  const totalGoodsBDT = unitPriceBDT * quantity;
  const totalGoodsRMB = (product.priceRmb * (1 - tierDiscount) * quantity).toFixed(1);

  const totalWeight = ((product.weightKg || 0.4) * quantity).toFixed(2);
  const estAirFreight = Math.round(parseFloat(totalWeight) * 750);
  const estSeaFreight = Math.round(parseFloat(totalWeight) * 280);

  const handleAddToCart = () => {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.product.id === product.id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity, selectedColor, selectedSize }];
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello China Online BD, I want to order:\nProduct: ${product.title}\nID: ${product.id}\nQuantity: ${quantity} pcs\nPrice: ৳${totalGoodsBDT} BDT\nLink: https://detail.1688.com/offer/${product.id}.html`
  );

  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 6);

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

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-2.5 text-xs text-gray-500 flex items-center gap-1.5 flex-wrap">
          <Link href="/" className="hover:text-[#de1849]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <Link href={`/shop/${product.category}`} className="hover:text-[#de1849] capitalize">
            {category?.name || product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-gray-800 font-medium truncate max-w-xs">{product.title}</span>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8 w-full flex-1">
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5 sm:p-8 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* 1. Left Gallery */}
            <div className="lg:col-span-5 space-y-3">
              <div className="relative aspect-square w-full rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                <img
                  src={product.picture}
                  alt={product.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80';
                  }}
                  className="w-full h-full object-contain"
                />
                <div className="absolute top-3 left-3 bg-[#de1849] text-white text-xs font-bold px-2 py-0.5 rounded shadow-sm">
                  1688 Verified Factory
                </div>
              </div>

              {/* Sub Gallery Thumbnails */}
              <div className="grid grid-cols-4 gap-2">
                {[product.picture, ...(product.gallery || [])].slice(0, 4).map((pic, idx) => (
                  <div key={idx} className="aspect-square rounded border border-gray-200 overflow-hidden bg-gray-50 p-1">
                    <img src={pic} alt="" className="w-full h-full object-cover rounded" />
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Right Product Info */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs bg-rose-50 text-[#de1849] font-bold px-2 py-0.5 rounded border border-rose-200">
                    Product ID: {product.id}
                  </span>
                  <span className="text-xs text-gray-500">
                    Seller: <strong className="text-gray-800">{product.seller.name || product.vendorId || '1688 Verified Supplier'}</strong>
                  </span>
                  <span className="text-xs text-amber-500 font-bold flex items-center gap-0.5">
                    ★ {product.seller.rating}
                  </span>
                </div>

                <h1 className="text-lg sm:text-2xl font-bold text-[#101828] leading-snug">
                  {product.title}
                </h1>

                {/* Price Display */}
                <div className="mt-4 p-4 rounded-lg bg-gray-50/80 border border-gray-100 flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-gray-500 block">Unit Price (Wholesale):</span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-2xl sm:text-3xl font-black text-[#de1849]">
                        ৳ {unitPriceBDT.toLocaleString()}
                      </span>
                      <span className="text-xs text-gray-400 font-medium">
                        (¥{product.priceRmb.toFixed(2)} RMB)
                      </span>
                      {tierDiscount > 0 && (
                        <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                          {(tierDiscount * 100).toFixed(0)}% Off Bulk Tier
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-500 block">Minimum Order:</span>
                    <span className="font-bold text-gray-900 text-sm">{product.minOrderQuantity} Pcs</span>
                  </div>
                </div>

                {/* Bulk Tier Discounts */}
                <div className="grid grid-cols-3 gap-2 mt-3 text-center text-xs">
                  <div className={`p-2 rounded border ${quantity < 10 ? 'bg-rose-50 border-[#de1849] text-[#de1849] font-bold' : 'bg-gray-50 border-gray-200'}`}>
                    <span>1 - 9 Pcs</span>
                    <span className="block text-[11px] font-semibold">৳ {product.priceBdt}</span>
                  </div>
                  <div className={`p-2 rounded border ${quantity >= 10 && quantity < 50 ? 'bg-rose-50 border-[#de1849] text-[#de1849] font-bold' : 'bg-gray-50 border-gray-200'}`}>
                    <span>10 - 49 Pcs (5% Off)</span>
                    <span className="block text-[11px] font-semibold">৳ {Math.round(product.priceBdt * 0.95)}</span>
                  </div>
                  <div className={`p-2 rounded border ${quantity >= 50 ? 'bg-rose-50 border-[#de1849] text-[#de1849] font-bold' : 'bg-gray-50 border-gray-200'}`}>
                    <span>50+ Pcs (10% Off)</span>
                    <span className="block text-[11px] font-semibold">৳ {Math.round(product.priceBdt * 0.90)}</span>
                  </div>
                </div>

                {/* Color and Size Selectors */}
                {product.colors && product.colors.length > 0 && (
                  <div className="mt-5">
                    <label className="text-xs font-bold text-gray-700 block mb-1.5">Color / Variant:</label>
                    <div className="flex flex-wrap gap-2">
                      {product.colors.map((c) => (
                        <button
                          key={c}
                          onClick={() => setSelectedColor(c)}
                          className={`px-3 py-1 text-xs rounded-md border font-semibold transition-all ${
                            selectedColor === c
                              ? 'bg-[#de1849] text-white border-[#de1849]'
                              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {product.sizes && product.sizes.length > 0 && (
                  <div className="mt-4">
                    <label className="text-xs font-bold text-gray-700 block mb-1.5">Size / Spec:</label>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSelectedSize(s)}
                          className={`px-3 py-1 text-xs rounded-md border font-semibold transition-all ${
                            selectedSize === s
                              ? 'bg-[#de1849] text-white border-[#de1849]'
                              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity Counter */}
                <div className="mt-5 flex items-center gap-4">
                  <label className="text-xs font-bold text-gray-700">Order Quantity:</label>
                  <div className="flex items-center border border-gray-300 rounded-md bg-white">
                    <button
                      onClick={() => setQuantity(Math.max(product.minOrderQuantity || 1, quantity - 1))}
                      className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="px-4 py-1 text-xs font-bold text-gray-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs text-gray-500">
                    Est. Total: <strong className="text-gray-900">৳ {totalGoodsBDT.toLocaleString()}</strong> (~{totalWeight} kg)
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleAddToCart}
                    className="py-3 px-4 bg-white border-2 border-[#de1849] text-[#de1849] hover:bg-rose-50 font-bold text-sm rounded-md transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="py-3 px-4 bg-[#de1849] hover:bg-[#bc2444] text-white font-bold text-sm rounded-md transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Buy Now (bKash/SSL)</span>
                  </button>
                </div>

                <a
                  href={`https://wa.me/8801811677154?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-md transition-colors flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Order via WhatsApp (+8801811677154)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 2-Step Payment Notice */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-lg p-5 mb-10 flex items-start gap-4">
          <ShieldCheck className="w-7 h-7 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 leading-relaxed space-y-1">
            <h3 className="font-bold text-sm text-amber-950">China Online BD 2-Step Payment Policy</h3>
            <p>
              <strong>১ম ধাপ (পণ্য মূল্য):</strong> পণ্য কেনার সময় শুধুমাত্র পণ্যের মূল্য bKash, Nagad, কার্ড অথবা ব্যাংকের মাধ্যমে অগ্রিম পরিশোধ করতে হবে।
            </p>
            <p>
              <strong>২য় ধাপ (ওজন চার্জ):</strong> পণ্য আকাশপথে (Air Cargo ৳750/kg) অথবা সমুদ্রপথে (Sea Freight ৳280/kg) বাংলাদেশে আমাদের উত্তরা অফিসে পৌঁছানোর পর সঠিক ওজন মেপে ডেলিভারির সময় কুরিয়ার ফি পরিশোধ করতে হবে। কাস্টমস ও শুল্ক ১০০% ক্লিয়ার থাকবে।
            </p>
          </div>
        </div>

        {/* Related Category Products */}
        {relatedProducts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4 border-b pb-2">
              <h2 className="text-lg font-bold text-[#de1849] capitalize">
                Related {category?.name || product.category}
              </h2>
              <Link href={`/shop/${product.category}`} className="text-xs font-semibold text-[#de1849] hover:underline">
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  currency={currency}
                  onQuickView={() => {}}
                  onAddToCart={() => {}}
                />
              ))}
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

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={() => {}}
        onRemoveItem={() => {}}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onOrderComplete={() => setCart([])}
      />

      <ShippingCalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />
      <LiveTracker isOpen={isTrackerOpen} onClose={() => setIsTrackerOpen(false)} />
      <ProhibitedItemsModal isOpen={isProhibitedOpen} onClose={() => setIsProhibitedOpen(false)} />
      <BookingService isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
