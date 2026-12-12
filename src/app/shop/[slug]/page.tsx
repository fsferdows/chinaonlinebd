'use client';

import React, { useState, useMemo, use } from 'react';
import Link from 'next/link';
import { ChevronRight, Filter, ArrowUpDown, Check, ShoppingBag, Sparkles } from 'lucide-react';
import { Navbar } from '../../../components/Navbar';
import { Footer } from '../../../components/Footer';
import { ProductCard } from '../../../components/ProductCard';
import { ProductDetailModal } from '../../../components/ProductDetailModal';
import { CartDrawer } from '../../../components/CartDrawer';
import { CheckoutModal } from '../../../components/CheckoutModal';
import { ShippingCalculator } from '../../../components/ShippingCalculator';
import { LiveTracker } from '../../../components/LiveTracker';
import { ProhibitedItemsModal } from '../../../components/ProhibitedItemsModal';
import { BookingService } from '../../../components/BookingService';
import productsData from '../../../data/products.json';
import { categories } from '../../../data/categories';
import { Product, CartItem } from '../../../types';

export default function ShopCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const category = categories.find((c) => c.id === slug) || {
    id: slug,
    name: slug.replace(/-/g, ' '),
    nameBn: 'পাইকারি ক্যাটাগরি',
    description: 'China 1688 wholesale catalog',
    itemCount: 0
  };

  const [cart, setCart] = useState<CartItem[]>([]);
  const [currency, setCurrency] = useState<'BDT' | 'RMB'>('BDT');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'price_low' | 'price_high' | 'repurchase'>('popular');
  const [onePieceOnly, setOnePieceOnly] = useState(false);

  // Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isProhibitedOpen, setIsProhibitedOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const categoryProducts = useMemo(() => {
    let list = (productsData as Product[]).filter((p) => p.category === slug || slug === 'all');

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((p) => p.title.toLowerCase().includes(q) || p.id.includes(q));
    }

    if (onePieceOnly) {
      list = list.filter((p) => p.isOnePsale || p.minOrderQuantity === 1);
    }

    if (sortBy === 'popular') {
      list.sort((a, b) => b.monthSold - a.monthSold);
    } else if (sortBy === 'price_low') {
      list.sort((a, b) => a.priceBdt - b.priceBdt);
    } else if (sortBy === 'price_high') {
      list.sort((a, b) => b.priceBdt - a.priceBdt);
    } else if (sortBy === 'repurchase') {
      list.sort((a, b) => parseFloat(b.repurchaseRate) - parseFloat(a.repurchaseRate));
    }

    return list;
  }, [slug, searchQuery, onePieceOnly, sortBy]);

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.product.id === product.id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity }];
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = (product: Product, quantity = 1) => {
    handleAddToCart(product, quantity);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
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
        selectedCategory={slug}
        setSelectedCategory={() => {}}
        currency={currency}
        setCurrency={setCurrency}
        onImportLink={() => {}}
      />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-2.5 text-xs text-gray-500 flex items-center gap-1.5">
          <Link href="/" className="hover:text-[#de1849]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <Link href="/#catalog" className="hover:text-[#de1849]">Shop</Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[#de1849] font-medium capitalize">{category.name}</span>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8 w-full flex-1">
        {/* Category Header Banner */}
        <div className="bg-white rounded-lg border border-gray-200 p-5 sm:p-6 mb-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-full bg-[#de1849] text-white flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#de1849] capitalize">
                {category.name}
              </h1>
              <span className="text-xs text-gray-400 font-medium font-bengali">({category.nameBn})</span>
            </div>
            <p className="text-xs text-gray-500">
              Showing {categoryProducts.length} authentic 1688 / Alibaba wholesale products with real-time BDT pricing.
            </p>
          </div>

          {/* Quick Filters */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setOnePieceOnly(!onePieceOnly)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                onePieceOnly
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Check className={`w-3.5 h-3.5 ${onePieceOnly ? 'text-emerald-600' : 'text-gray-400'}`} />
              <span>1-Pc Minimum Order</span>
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white border border-gray-300 rounded-md px-3 py-1.5 text-xs text-gray-700 font-semibold focus:outline-none"
            >
              <option value="popular">Most Popular</option>
              <option value="repurchase">Highest Repurchase %</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Other Categories Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          <Link
            href="/"
            className="px-3 py-1 rounded-full text-xs font-bold bg-white text-gray-700 border border-gray-200 whitespace-nowrap hover:bg-gray-100"
          >
            All Categories
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/shop/${c.id}`}
              className={`px-3 py-1 rounded-full text-xs font-bold capitalize whitespace-nowrap border ${
                c.id === slug
                  ? 'bg-[#de1849] text-white border-[#de1849]'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>

        {/* Products Grid */}
        {categoryProducts.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-2" />
            <h3 className="text-base font-bold text-gray-700">No products match your filter</h3>
            <p className="text-xs text-gray-500 mt-1">Try resetting filters or search query.</p>
            <button
              onClick={() => { setOnePieceOnly(false); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 bg-[#de1849] text-white text-xs font-bold rounded-md hover:bg-[#bc2444]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
            {categoryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currency={currency}
                onQuickView={(p) => setQuickViewProduct(p)}
                onAddToCart={(p) => handleAddToCart(p)}
              />
            ))}
          </div>
        )}
      </main>

      <Footer
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onOpenProhibited={() => setIsProhibitedOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      <ProductDetailModal
        product={quickViewProduct}
        currency={currency}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p, qty) => handleAddToCart(p, qty)}
        onBuyNow={(p, qty) => handleBuyNow(p, qty)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={(id, qty) => {
          setCart(prev => prev.map(item => item.product.id === id ? { ...item, quantity: qty } : item));
        }}
        onRemoveItem={(id) => {
          setCart(prev => prev.filter(item => item.product.id !== id));
        }}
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
