'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Eye, ShoppingCart, Flame } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  currency: 'BDT' | 'RMB';
  onQuickView: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  onQuickView,
  onAddToCart,
}) => {
  // Use Alibaba 310x310 thumbnail if available for fast and crisp load
  const imageUrl = product.picture?.includes('cbu01.alicdn.com') && product.picture.includes('.jpg')
    ? product.picture.replace('.jpg', '.310x310.jpg')
    : product.picture;

  const ratingValue = parseFloat(product.seller?.rating || '4.8');
  const ratingPct = Math.min(Math.max((ratingValue / 5) * 100, 0), 100);
  const soldCount = product.monthSold || (product.seller?.sale ? parseInt(product.seller.sale) : 120);

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      onClick={() => onQuickView(product)}
      className="bg-white group cursor-pointer overflow-hidden rounded-sm border border-gray-200 hover:border-[#de1849]/60 hover:shadow-md transition-all flex flex-col justify-between"
    >
      {/* 1. Square Image Container */}
      <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-white p-2">
        <img
          src={imageUrl}
          alt={product.title}
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80';
          }}
          className="w-full h-full object-contain rounded-sm transition-transform duration-300 group-hover:scale-105"
        />

        {/* Offer / MOQ Badge */}
        {product.minOrderQuantity > 1 ? (
          <div className="absolute top-2 left-2 flex h-6 px-1.5 items-center justify-center rounded bg-[#de1849] text-white shadow-sm">
            <p className="text-[10px] font-bold">MOQ: {product.minOrderQuantity}</p>
          </div>
        ) : (
          <div className="absolute top-2 left-2 flex h-6 px-1.5 items-center justify-center rounded bg-emerald-600 text-white shadow-sm">
            <p className="text-[10px] font-bold">1 Pc Sale</p>
          </div>
        )}

        {/* Hover Quick View Button */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="px-3 py-1.5 bg-white text-gray-900 font-bold text-xs rounded shadow-md flex items-center gap-1 hover:bg-[#de1849] hover:text-white transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
          {onAddToCart && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="p-1.5 bg-[#de1849] text-white rounded shadow-md hover:bg-[#bc2444] transition-colors"
              title="Add to Cart"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Content Section matching chinaonlinebd.com */}
      <div className="px-2 pb-2.5 pt-1 flex flex-col justify-between flex-1">
        {/* Price Row */}
        <div className="flex items-baseline justify-between gap-1.5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[#de1849] text-base font-semibold">
              ৳ {currency === 'BDT' ? product.priceBdt.toLocaleString() : (product.priceRmb * 18.5).toFixed(0)}
            </span>
            {currency === 'RMB' ? (
              <span className="text-gray-400 text-xs font-medium">
                ¥{product.priceRmb.toFixed(2)}
              </span>
            ) : (
              <span className="text-gray-400 text-[11px] line-through">
                ৳ {Math.round(product.priceBdt * 1.15).toLocaleString()}
              </span>
            )}
          </div>
          <span className="text-[10px] text-gray-500 font-medium">
            ¥{product.priceRmb.toFixed(1)}
          </span>
        </div>

        {/* Product Title */}
        <h3
          className="text-gray-800 hover:text-[#de1849] truncate text-sm font-medium transition-colors mt-0.5"
          title={product.title}
        >
          {product.title}
        </h3>

        {/* Rating Progress & Sold Row */}
        <div className="mt-2 grid grid-cols-3 items-center justify-between gap-2">
          <div className="bg-[#de1849]/20 col-span-1 h-1.5 flex-1 overflow-hidden rounded-full">
            <div
              className="bg-[#de1849] h-full rounded-full transition-all duration-300"
              style={{ width: `${ratingPct}%` }}
            />
          </div>
          <div className="col-span-2 flex justify-end">
            <p className="text-[#de1849] text-xs font-semibold">
              {soldCount.toLocaleString()} Sold
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
