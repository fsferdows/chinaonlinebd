'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpDown, Check, ChevronRight, Sparkles, Flame, Layers, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { categories } from '../data/categories';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  currency: 'BDT' | 'RMB';
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  searchQuery: string;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  currency,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  onQuickView,
  onAddToCart,
}) => {
  const [sortBy, setSortBy] = useState<'popular' | 'price_low' | 'price_high' | 'repurchase'>('popular');
  const [onePieceOnly, setOnePieceOnly] = useState(false);

  // Filter & Sort logic for custom filtered views
  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q) ||
          p.vendorId.toLowerCase().includes(q)
      );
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
  }, [products, selectedCategory, searchQuery, onePieceOnly, sortBy]);

  // If user is searching or has clicked a specific category, show the filtered grid
  const isFilteredView = selectedCategory !== 'all' || searchQuery.trim().length > 0;

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-6">
      {/* Category Pills Header Bar */}
      <div className="flex items-center justify-between gap-3 mb-6 pb-2 border-b border-gray-200">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none flex-1">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all shadow-sm ${
              selectedCategory === 'all'
                ? 'bg-[#de1849] text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            All Categories ({products.length})
          </button>

          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all capitalize shadow-sm ${
                selectedCategory === c.id
                  ? 'bg-[#de1849] text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <span>{c.name}</span>
              <span className={`text-[10px] ml-1.5 px-1.5 py-0.2 rounded-full ${
                selectedCategory === c.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
              }`}>
                {c.itemCount}
              </span>
            </button>
          ))}
        </div>

        {/* 1 Piece & Sort Controls */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <button
            onClick={() => setOnePieceOnly(!onePieceOnly)}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 border transition-all ${
              onePieceOnly
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Check className={`w-3 h-3 ${onePieceOnly ? 'text-emerald-600' : 'text-gray-400'}`} />
            <span>1-Pc Sale</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-white border border-gray-200 rounded-md px-2 py-1 text-xs text-gray-700 font-semibold focus:outline-none"
          >
            <option value="popular">Most Popular</option>
            <option value="repurchase">Highest Repurchase %</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* VIEW 1: Filtered Grid (Specific Category or Search Query) */}
      {isFilteredView ? (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#de1849] capitalize">
              {searchQuery ? `Search Results for "${searchQuery}"` : categories.find((c) => c.id === selectedCategory)?.name}
              <span className="text-xs text-gray-500 font-normal ml-2">
                ({filteredProducts.length} items found)
              </span>
            </h2>

            <button
              onClick={() => setSelectedCategory('all')}
              className="text-xs font-semibold text-gray-500 hover:text-[#de1849] underline"
            >
              View All Categories
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currency={currency}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      ) : (
        /* VIEW 2: Authentic China Online BD Category-by-Category Sections */
        <div className="space-y-6">
          {categories.map((cat) => {
            const catProducts = products.filter((p) => p.category === cat.id);
            if (catProducts.length === 0) return null;

            return (
              <section key={cat.id} className="grid grid-cols-1 gap-4 rounded-sm">
                <div className="rounded-sm bg-white p-3 sm:p-4 border border-gray-200/80 shadow-sm">
                  {/* Category Header with Circular Icon and viw-more.svg Image */}
                  <div className="flex items-center justify-between mb-3 border-b border-gray-100 pb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#de1849]">
                        <ShoppingBag className="h-3.5 w-3.5 text-white" />
                      </div>
                      <h2 className="text-base sm:text-lg font-semibold text-[#de1849] capitalize">
                        {cat.name}
                      </h2>
                    </div>

                    <Link
                      href={`/shop/${cat.id}`}
                      className="rounded-sm hover:opacity-85 transition-opacity"
                    >
                      <img src="/viw-more.svg" alt="view more" className="h-5 sm:h-6 w-auto" />
                    </Link>
                  </div>

                  {/* Products Grid for this Category */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5 sm:gap-3">
                    {catProducts.slice(0, 6).map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        currency={currency}
                        onQuickView={onQuickView}
                        onAddToCart={onAddToCart}
                      />
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </section>
  );
};
