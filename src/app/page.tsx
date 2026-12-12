'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plane,
  Ship,
  ShieldCheck,
  Package,
  Layers,
  ArrowRight,
  TrendingUp,
  Award,
  Users,
  Repeat,
  Sparkles,
  PhoneCall,
  CheckCircle2,
  Zap,
  ShoppingBag,
  ChevronRight
} from 'lucide-react';
import productsData from '../data/products.json';
import { Product, CartItem } from '../types';
import { siteConfig } from '../data/siteConfig';
import { categories } from '../data/categories';

// Components
import { Navbar } from '../components/Navbar';
import { HeroBanner } from '../components/HeroBanner';
import { FloatingSearch } from '../components/FloatingSearch';
import { ProductGrid } from '../components/ProductGrid';
import { ShippingCalculator } from '../components/ShippingCalculator';
import { LiveTracker } from '../components/LiveTracker';
import { BookingService } from '../components/BookingService';
import { LinkImporterModal } from '../components/LinkImporterModal';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { CartDrawer } from '../components/CartDrawer';
import { CheckoutModal } from '../components/CheckoutModal';
import { ProhibitedItemsModal } from '../components/ProhibitedItemsModal';
import { Footer } from '../components/Footer';

export default function HomePage() {
  const [products] = useState<Product[]>(productsData as Product[]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currency, setCurrency] = useState<'BDT' | 'RMB'>('BDT');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals & Drawers state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isProhibitedOpen, setIsProhibitedOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [importedUrl, setImportedUrl] = useState<string | null>(null);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('cobd_cart');
      if (saved) {
        setCart(JSON.parse(saved));
      }
    } catch (e) {}
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('cobd_cart', JSON.stringify(cart));
    } catch (e) {}
  }, [cart]);

  // Cart Handlers
  const handleAddToCart = (
    product: Product,
    quantity: number = product.minOrderQuantity || 1,
    selectedColor?: string,
    selectedSize?: string
  ) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, selectedColor, selectedSize }];
      }
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = (
    product: Product,
    quantity: number = product.minOrderQuantity || 1,
    selectedColor?: string,
    selectedSize?: string
  ) => {
    handleAddToCart(product, quantity, selectedColor, selectedSize);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleOrderComplete = (orderNumber: string) => {
    setCart([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f9fafb]">
      {/* 1. Header & Navigation (Identical to chinaonlinebd.com) */}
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
        onImportLink={(url) => setImportedUrl(url)}
      />

      {/* 2. Framer Motion Hero Banner */}
      <HeroBanner
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      {/* 3. Floating Smart 1688 Link Search */}
      <FloatingSearch
        onSearch={(q) => setSearchQuery(q)}
        onImportLink={(url) => setImportedUrl(url)}
      />

      {/* 4. Animated "Looking for Shipping Service" Banner (Reverse Engineered from chinaonlinebd.com) */}
      <div className="px-4 max-w-7xl mx-auto w-full my-4">
        <div className="relative w-full overflow-hidden rounded-md border border-rose-200/80 shadow-xs bg-gradient-to-r from-pink-100 via-rose-50 to-pink-50">
          <svg className="absolute inset-0 h-full w-full pointer-events-none" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 120" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="gradient1" x1="0%" x2="100%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="#FFB6D9" />
                <stop offset="50%" stopColor="#FFD4E5" />
                <stop offset="100%" stopColor="#FFF0F5" />
              </linearGradient>
              <linearGradient id="gradient2" x1="100%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="#FF8FB1" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#FFB6D9" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="waveGradient" x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stopColor="#FFD4E5" stopOpacity="0.5">
                  <animate attributeName="stopOpacity" dur="3s" repeatCount="indefinite" values="0.5;0.8;0.5" />
                </stop>
                <stop offset="100%" stopColor="#FFF0F5" stopOpacity="0.3">
                  <animate attributeName="stopOpacity" dur="3s" repeatCount="indefinite" values="0.3;0.6;0.3" />
                </stop>
              </linearGradient>
            </defs>
            <rect fill="url(#gradient1)" height="120" width="400" />
            <path d="M-50,80 Q100,40 250,60 T550,80 L550,150 L-50,150 Z" fill="url(#gradient2)">
              <animate attributeName="d" dur="8s" repeatCount="indefinite" values="M-50,80 Q100,40 250,60 T550,80 L550,150 L-50,150 Z; M-50,70 Q100,50 250,50 T550,90 L550,150 L-50,150 Z; M-50,80 Q100,40 250,60 T550,80 L550,150 L-50,150 Z" />
            </path>
            <circle cx="320" cy="30" fill="#FFD4E5" opacity="0.4" r="25">
              <animate attributeName="cy" dur="4s" repeatCount="indefinite" values="30;25;30" />
            </circle>
            <circle cx="380" cy="70" fill="#FFB6D9" opacity="0.3" r="15">
              <animate attributeName="cy" dur="3s" repeatCount="indefinite" values="70;65;70" />
            </circle>
          </svg>

          <div className="relative z-10 flex items-center justify-between px-5 py-3.5">
            <div className="flex-1 pr-3">
              <h2 className="text-sm sm:text-base leading-tight font-bold tracking-tight text-gray-900">
                Looking for Shipping Service
              </h2>
              <p className="text-xs text-gray-600 hidden sm:block mt-0.5">
                Air Cargo: ৳750/kg (7-12 Days) | Sea Freight: ৳280/kg (25-35 Days) - Customs Duty & Tax 100% Cleared
              </p>
            </div>
            <Link
              href="/shipping-service"
              className="bg-[#013a40] hover:bg-slate-900 text-white flex h-8 items-center gap-1.5 rounded-full px-4 text-xs font-semibold whitespace-nowrap shadow-sm transition-all shrink-0"
            >
              <span>Click Here</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* 5. Main 1688 Products Catalog Grid (10 Authentic Categories) */}
      <div id="catalog">
        <ProductGrid
          products={products}
          currency={currency}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onQuickView={(p) => setQuickViewProduct(p)}
          onAddToCart={(p) => handleAddToCart(p)}
        />
      </div>

      {/* 6. Bangladesh F-Commerce & Wholesaler Testimonials */}
      <section className="bg-slate-900 text-white py-14 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-400 bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/20">
              Trusted by 20,000+ Entrepreneurs
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-black text-white mt-2">
              Why Wholesalers Choose China Online BD
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Serving Daraz sellers, Facebook shops, New Market wholesalers & gadget importers across Bangladesh.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: "China Online BD has completely streamlined my ladies footwear shop in Elephant Road. We import 200+ pairs monthly via Air Cargo in 8-10 days with zero customs hassle.",
                author: "Md. Tanzilur Rahman",
                role: "Shoe Wholesaler & Importer (Dhaka)",
                rating: 5
              },
              {
                quote: "The ability to paste 1688 product links and pay directly with bKash saved my business. We no longer worry about dollar exchange limits or supplier disputes.",
                author: "Sharmin Sultana",
                role: "Top Rated F-Commerce Fashion Boutique (Chittagong)",
                rating: 5
              },
              {
                quote: "Their sea cargo rate of ৳280/kg is unbeatable for our fishing tools and electronics hardware. Uttara warehouse pickup is super smooth and reliable.",
                author: "Kamrul Hasan",
                role: "Outdoor Gear Distributor (Bogra)",
                rating: 5
              }
            ].map((t, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="p-6 bg-slate-950/70 border border-slate-800 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-amber-400 mb-3 text-sm">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-800/80 mt-4">
                  <h4 className="font-heading font-bold text-sm text-white">{t.author}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Floating Messenger Chat Button (Authentic from chinaonlinebd.com) */}
      <div className="fixed right-6 bottom-20 z-50 flex flex-col items-center gap-4 md:bottom-8">
        <div className="group relative">
          <span className="absolute inset-0 rounded-full bg-[#de1849] opacity-75 pulse-ring" />
          <a
            href={siteConfig.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-[#de1849] to-[#ff4757] text-white shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
            title="Chat on Messenger"
          >
            <svg className="h-6 w-6 fill-current drop-shadow-md" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.91 1.453 5.518 3.731 7.197V22l3.418-1.876c.904.251 1.86.387 2.851.387 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.042 12.443l-2.617-2.793-5.109 2.793 5.617-5.962 2.684 2.793 5.042-2.793-5.617 5.962z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* 8. Footer (Authentic with SSLCommerz / MFS Banner) */}
      <Footer
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onOpenProhibited={() => setIsProhibitedOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      {/* 9. Interactive Modals & Drawers */}
      <ProductDetailModal
        product={quickViewProduct}
        currency={currency}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p, qty, color, size) => handleAddToCart(p, qty, color, size)}
        onBuyNow={(p, qty, color, size) => handleBuyNow(p, qty, color, size)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onOrderComplete={handleOrderComplete}
      />

      <ShippingCalculator
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
      />

      <LiveTracker
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
      />

      <BookingService
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

      <ProhibitedItemsModal
        isOpen={isProhibitedOpen}
        onClose={() => setIsProhibitedOpen(false)}
      />

      <LinkImporterModal
        url={importedUrl}
        onClose={() => setImportedUrl(null)}
        onAddToCart={(item, qty) => {
          handleAddToCart(item, qty);
        }}
      />
    </div>
  );
}
