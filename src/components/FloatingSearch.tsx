'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Link as LinkIcon, Camera, Sparkles, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface FloatingSearchProps {
  onSearch: (query: string) => void;
  onImportLink: (url: string) => void;
}

export const FloatingSearch: React.FC<FloatingSearchProps> = ({ onSearch, onImportLink }) => {
  const [inputValue, setInputValue] = useState('');
  const [showHelper, setShowHelper] = useState(false);

  const popularKeywords = [
    'Fishing Fish Finder',
    'Sports Running Shoes',
    'Korean Style Dress',
    'Rechargeable Oxygen Pump',
    'Titanium Luxury Ring',
    'Baby Cotton Romper',
    'Seamless Yoga Pants'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Check if user entered a URL (1688, taobao, alibaba, aliexpress)
    if (inputValue.includes('1688.com') || inputValue.includes('taobao.com') || inputValue.includes('alibaba.com') || inputValue.startsWith('http')) {
      onImportLink(inputValue.trim());
    } else {
      onSearch(inputValue.trim());
    }
  };

  const handleQuickKeyword = (kw: string) => {
    setInputValue(kw);
    onSearch(kw);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 -mt-8 relative z-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 p-4 sm:p-5"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {/* Main Input Row */}
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <div className="relative flex-1 w-full">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-500">
                <LinkIcon className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Paste 1688 / Taobao / Alibaba product URL, or search keywords..."
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-all placeholder:text-slate-400 font-medium"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-brand-500 to-china-red hover:from-brand-600 hover:to-red-700 text-white font-bold text-sm sm:text-base rounded-xl shadow-md shadow-brand-500/25 flex items-center justify-center gap-2 whitespace-nowrap transition-all"
            >
              <Search className="w-4 h-4" />
              <span>Import & Buy</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Quick Keywords & Guidance */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-500">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-semibold text-slate-700 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Popular:
              </span>
              {popularKeywords.map((kw) => (
                <button
                  type="button"
                  key={kw}
                  onClick={() => handleQuickKeyword(kw)}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-brand-50 hover:text-brand-600 rounded-md transition-colors text-slate-600 font-medium"
                >
                  {kw}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowHelper(!showHelper)}
              className="flex items-center gap-1 text-brand-600 hover:text-brand-700 font-medium"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>How link paste works?</span>
            </button>
          </div>

          {/* Helper Dropdown */}
          <AnimatePresence>
            {showHelper && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-brand-50/70 border border-brand-100 rounded-xl p-3 text-xs text-slate-700 mt-1"
              >
                <p className="font-semibold text-brand-900 mb-1">
                  💡 How to purchase any item from China in 3 simple steps:
                </p>
                <ol className="list-decimal pl-4 space-y-1 text-slate-600">
                  <li>Find any product on <strong>1688.com</strong>, <strong>Taobao.com</strong>, or <strong>Alibaba.com</strong>.</li>
                  <li>Copy the product link from your browser or app and paste it into the box above.</li>
                  <li>Our smart scraper calculates exact BDT landed cost, Air/Sea cargo charges, and customs fees with zero hidden costs.</li>
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </motion.div>
    </div>
  );
};
