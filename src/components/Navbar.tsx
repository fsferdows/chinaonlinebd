'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Plane,
  Ship,
  Sparkles,
  Search,
  ShoppingCart,
  Heart,
  User,
  Camera,
  Layers,
  Calculator,
  Package,
  ShieldAlert,
  X,
  ChevronDown
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { categories } from '../data/categories';
import { CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onOpenCalculator: () => void;
  onOpenTracker: () => void;
  onOpenProhibited: () => void;
  onOpenBooking: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  currency: 'BDT' | 'RMB';
  setCurrency: (c: 'BDT' | 'RMB') => void;
  onImportLink: (url: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cart,
  onOpenCart,
  onOpenCalculator,
  onOpenTracker,
  onOpenProhibited,
  onOpenBooking,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  currency,
  setCurrency,
  onImportLink,
}) => {
  const [categoriesDrawerOpen, setCategoriesDrawerOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const cartTotalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = (searchQuery || searchInput).trim();
    if (!query) return;

    if (query.includes('1688.com') || query.includes('taobao.com') || query.includes('alibaba.com') || query.startsWith('http')) {
      onImportLink(query);
    } else {
      setSearchQuery(query);
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#101828] text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Left: Rates & Delivery */}
          <div className="flex items-center gap-4 flex-wrap text-[11px] sm:text-xs">
            <span className="flex items-center gap-1.5 font-bold text-amber-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>1 RMB = ৳{siteConfig.exchangeRateRmbToBdt.toFixed(2)} BDT</span>
            </span>
            <span className="hidden sm:inline-block text-slate-600">|</span>
            <span className="flex items-center gap-1 text-slate-300">
              <Plane className="w-3.5 h-3.5 text-[#de1849]" />
              <span>Air Cargo: ৳{siteConfig.shippingRates.air.standardPerKg}/kg ({siteConfig.shippingRates.air.deliveryDays})</span>
            </span>
            <span className="hidden md:inline-block text-slate-600">|</span>
            <span className="hidden md:flex items-center gap-1 text-slate-300">
              <Ship className="w-3.5 h-3.5 text-blue-400" />
              <span>Sea Freight: ৳{siteConfig.shippingRates.sea.standardPerKg}/kg ({siteConfig.shippingRates.sea.deliveryDays})</span>
            </span>
          </div>

          {/* Right: Quick Tools & Hotline */}
          <div className="flex items-center gap-3 text-[11px] sm:text-xs">
            <button
              onClick={onOpenTracker}
              className="hover:text-[#de1849] transition-colors flex items-center gap-1 text-slate-300 font-medium"
            >
              <Package className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Track Order</span>
            </button>
            <span className="text-slate-600">|</span>
            <button
              onClick={onOpenCalculator}
              className="hover:text-[#de1849] transition-colors flex items-center gap-1 text-slate-300 font-medium"
            >
              <Calculator className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Shipping Calculator</span>
            </button>
            <span className="text-slate-600">|</span>
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-1 text-[#de1849] hover:text-red-400 font-bold"
            >
              <Phone className="w-3 h-3" />
              <span>{siteConfig.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar (Identical to chinaonlinebd.com NAV 3) */}
      <nav className="bg-[#de1849]/10 sticky top-0 z-40 backdrop-blur-md border-b border-gray-200/80">
        {/* Desktop Header */}
        <div className="hidden md:flex max-w-7xl mx-auto items-center justify-between gap-8 px-4 py-2.5">
          {/* Logo */}
          <a href="/" className="shrink-0 flex items-center">
            <img
              src="/logo/logo-1.svg"
              alt="China Online BD"
              className="h-11 w-auto object-contain"
            />
          </a>

          {/* Search Form */}
          <div className="relative z-50 max-w-xl flex-1">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  autoComplete="off"
                  placeholder="Search Product by name or 1688 product url"
                  value={searchQuery || searchInput}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchInput(e.target.value);
                  }}
                  className="w-full cursor-text rounded-md border border-gray-200 bg-white px-5 py-2.5 pr-10 text-gray-800 placeholder-gray-400 shadow-sm focus:ring-2 focus:ring-[#de1849]/50 focus:outline-none text-sm font-medium"
                />
                <button
                  type="submit"
                  className="text-[#de1849] hover:text-[#bc2444] absolute top-1/2 right-3 h-5 w-5 -translate-y-1/2 transition-colors"
                  aria-label="Search"
                >
                  <Search className="h-5 w-5" />
                </button>
              </div>

              {/* Camera Visual Search Button */}
              <button
                type="button"
                onClick={() => {
                  const sampleUrl = "https://detail.1688.com/offer/804267695314.html";
                  onImportLink(sampleUrl);
                }}
                title="Search by image or 1688 link"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition hover:bg-gray-100 group"
              >
                <Camera className="h-5 w-5 text-gray-600 group-hover:text-[#de1849] transition-colors" />
              </button>
            </form>
          </div>

          {/* Currency Switcher & Right Icons */}
          <div className="flex items-center gap-5">
            {/* Currency selector */}
            <div className="flex items-center bg-white p-0.5 rounded-lg border border-gray-200 text-xs font-bold">
              <button
                onClick={() => setCurrency('BDT')}
                className={`px-2 py-1 rounded-md transition-all ${
                  currency === 'BDT'
                    ? 'bg-[#de1849] text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                ৳ BDT
              </button>
              <button
                onClick={() => setCurrency('RMB')}
                className={`px-2 py-1 rounded-md transition-all ${
                  currency === 'RMB'
                    ? 'bg-[#de1849] text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                ¥ RMB
              </button>
            </div>

            {/* Self Booking */}
            <button
              onClick={onOpenBooking}
              className="text-xs font-semibold text-gray-700 hover:text-[#de1849] transition-colors"
            >
              Self Shipping
            </button>

            {/* Prohibited items */}
            <button
              onClick={onOpenProhibited}
              className="text-xs font-semibold text-gray-600 hover:text-[#de1849] transition-colors"
            >
              Prohibited
            </button>

            {/* Cart Icon */}
            <button
              onClick={onOpenCart}
              className="relative hover:text-[#de1849] text-gray-700 transition"
              aria-label="View Cart"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartTotalCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#de1849] text-white font-bold text-[10px] min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1">
                  {cartTotalCount}
                </span>
              )}
            </button>

            {/* Wishlist */}
            <button
              onClick={() => setSelectedCategory('womens-jewelry')}
              className="hover:text-[#de1849] text-gray-700 transition"
              aria-label="Wishlist"
            >
              <Heart className="h-6 w-6" />
            </button>

            {/* Dashboard / Account */}
            <button
              onClick={onOpenTracker}
              className="hover:text-[#de1849] text-gray-700 transition"
              aria-label="Dashboard"
            >
              <User className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Mobile Header (Top row on small screens) */}
        <div className="relative z-50 mx-2 flex flex-col p-1.5 md:hidden">
          <div className="flex items-center gap-2">
            <a href="/" className="shrink-0">
              <img
                src="/logo/logo-1.svg"
                alt="China Online BD"
                className="h-8 w-auto object-contain"
              />
            </a>
            <form onSubmit={handleSearchSubmit} className="relative min-w-0 flex-1">
              <input
                type="text"
                autoComplete="off"
                placeholder="Search Product by name or 1688 url"
                value={searchQuery || searchInput}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchInput(e.target.value);
                }}
                className="w-full cursor-text rounded-md border border-gray-200 bg-white py-1.5 pr-8 pl-3 text-xs text-gray-800 placeholder-gray-400 focus:outline-none"
              />
              <button
                type="submit"
                className="text-[#de1849] absolute top-1/2 right-2 h-4 w-4 -translate-y-1/2"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>
            <button
              type="button"
              onClick={() => onImportLink("https://detail.1688.com/offer/804267695314.html")}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm"
            >
              <Camera className="h-4 w-4 text-gray-700 hover:text-[#de1849]" />
            </button>
          </div>
        </div>

        {/* Desktop Category Sub-bar */}
        <div className="hidden md:flex max-w-7xl mx-auto px-4 py-2 border-t border-gray-200/50 items-center justify-between text-xs font-medium">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCategoriesDrawerOpen(!categoriesDrawerOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#de1849] text-white font-bold rounded hover:bg-[#bc2444] transition-colors"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>All Categories ({categories.length})</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1 rounded transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-gray-900 text-white font-bold'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              All Items
            </button>

            {categories.slice(0, 7).map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`px-2.5 py-1 rounded transition-colors capitalize ${
                  selectedCategory === c.id
                    ? 'bg-[#de1849] text-white font-bold'
                    : 'text-gray-700 hover:text-[#de1849]'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-emerald-600 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>12h Live Support</span>
            </span>
          </div>
        </div>
      </nav>

      {/* Categories Dropdown / Drawer */}
      <AnimatePresence>
        {categoriesDrawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="fixed inset-x-0 top-[115px] z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xl max-w-7xl mx-auto p-4 rounded-b-2xl"
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-3">
              <h3 className="font-heading font-bold text-sm text-[#de1849] uppercase tracking-wider">
                Browse 1688 & Alibaba Wholesale Categories
              </h3>
              <button
                onClick={() => setCategoriesDrawerOpen(false)}
                className="text-gray-400 hover:text-gray-700 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setCategoriesDrawerOpen(false);
                  }}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedCategory === cat.id
                      ? 'border-[#de1849] bg-[#fdf2f4] text-[#de1849] font-bold'
                      : 'border-gray-100 hover:border-[#de1849]/40 hover:bg-gray-50 text-gray-800'
                  }`}
                >
                  <span className="block text-xs font-bold capitalize">{cat.name}</span>
                  <span className="block text-[10px] text-gray-400 mt-0.5">{cat.nameBn}</span>
                  <span className="block text-[10px] text-[#de1849] font-semibold mt-1">
                    {cat.itemCount} Products
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Fixed Bottom Navigation Bar (Identical to chinaonlinebd.com NAV 0) */}
      <nav className="bg-white/95 fixed right-0 bottom-0 left-0 z-40 border-t border-gray-200 shadow-xl backdrop-blur-sm md:hidden">
        <div className="flex h-15 items-center justify-between px-2 py-1">
          {/* 1. Categories */}
          <button
            onClick={() => setCategoriesDrawerOpen(!categoriesDrawerOpen)}
            className="flex flex-1 flex-col items-center justify-center gap-0.5 rounded-sm py-1 transition-colors text-gray-700 hover:text-[#de1849]"
          >
            <Layers className="h-5 w-5" />
            <span className="text-[11px] font-medium">Categories</span>
          </button>

          {/* 2. Cart */}
          <button
            onClick={onOpenCart}
            className="relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-sm py-1 transition-colors text-gray-700 hover:text-[#de1849]"
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="text-[11px] font-medium">Cart</span>
            {cartTotalCount > 0 && (
              <span className="absolute top-0 right-3 bg-[#de1849] text-white font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartTotalCount}
              </span>
            )}
          </button>

          {/* 3. Center Floating Circle Action with authentic icodmenue.png */}
          <div className="-mt-6 flex flex-1 justify-center">
            <button
              onClick={onOpenCalculator}
              className="rounded-full border-4 border-white bg-white p-1.5 shadow-xl hover:scale-105 active:scale-95 transition-transform"
              title="Shipping Calculator"
            >
              <img
                src="/icodmenue.png"
                alt="China Online BD Menu"
                className="h-10 w-10 rounded-full object-contain"
              />
            </button>
          </div>

          {/* 4. Wishlist */}
          <button
            onClick={() => setSelectedCategory('womens-jewelry')}
            className="relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-sm py-1 transition-colors text-gray-700 hover:text-[#de1849]"
          >
            <Heart className="h-5 w-5" />
            <span className="text-[11px] font-medium">Wishlist</span>
          </button>

          {/* 5. Dashboard */}
          <button
            onClick={onOpenTracker}
            className="relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-sm py-1 transition-colors text-gray-700 hover:text-[#de1849]"
          >
            <User className="h-5 w-5" />
            <span className="text-[11px] font-medium">Dashboard</span>
          </button>
        </div>
      </nav>
    </>
  );
};
