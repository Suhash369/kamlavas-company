import React from 'react';
import type { Product } from '../../types';
import { useApp } from '../../context/AppContext';

import { Star, Heart, Plus, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  onSelect?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  const { cart, addToCart, updateQuantity, toggleWishlist, isInWishlist } = useApp();

  const cartItem = cart.find((item) => item.product.id === product.id);
  const isSaved = isInWishlist(product.id);
  const savings = Math.max(0, product.mrp - product.price);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative bg-white rounded-2xl p-3 sm:p-4 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-emerald-200/80 transition-all flex flex-col justify-between"
    >
      <div>
        {/* Top Badges & Wishlist */}
        <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-100 mb-3 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80';
            }}
          />

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1 items-start z-10">
            {product.badge && (
              <span className="px-2 py-0.5 text-[10px] sm:text-xs font-bold text-white bg-slate-900/90 backdrop-blur-md rounded-full tracking-wide shadow-sm">
                {product.badge}
              </span>
            )}
            {product.discountPercent > 0 && (
              <span className="px-2 py-0.5 text-[10px] sm:text-xs font-bold text-emerald-950 bg-emerald-300 rounded-full shadow-sm">
                {product.discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`absolute top-2 right-2 p-2 rounded-full backdrop-blur-md transition-all z-10 ${
              isSaved
                ? 'bg-rose-50 text-rose-500 shadow-md'
                : 'bg-white/80 text-slate-400 hover:text-rose-500 hover:bg-white'
            }`}
            title={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Content clickable */}
        <div
          onClick={() => onSelect && onSelect(product)}
          className="cursor-pointer space-y-1.5"
        >
          {/* Size & Rating */}
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span className="bg-slate-100 px-2 py-0.5 rounded-md text-slate-700">{product.size}</span>
            <div className="flex items-center gap-1 text-amber-500 font-semibold">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{product.rating}</span>
              <span className="text-slate-400 font-normal">({product.reviewCount})</span>
            </div>
          </div>

          {/* Name */}
          <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-emerald-700 transition">
            {product.name}
          </h3>

          {/* Description snippet */}
          <p className="text-xs text-slate-500 line-clamp-1">{product.shortDescription}</p>
        </div>
      </div>

      {/* Footer Price & Add Button */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        {/* Pricing */}
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-base sm:text-lg font-extrabold text-slate-900">₹{product.price}</span>
            {product.mrp > product.price && (
              <span className="text-xs text-slate-400 line-through font-medium">₹{product.mrp}</span>
            )}
          </div>
          {savings > 0 && (
            <p className="text-[10px] text-emerald-600 font-bold">Save ₹{savings}</p>
          )}
        </div>

        {/* Dynamic ADD vs Quantity Counter */}
        <div>
          {cartItem ? (
            <div className="flex items-center bg-emerald-600 text-white rounded-xl overflow-hidden shadow-md font-bold text-xs sm:text-sm">
              <button
                onClick={() => updateQuantity(product.id, cartItem.quantity - 1)}
                className="px-2.5 py-1.5 hover:bg-emerald-700 active:bg-emerald-800 transition"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 font-extrabold">{cartItem.quantity}</span>
              <button
                onClick={() => updateQuantity(product.id, cartItem.quantity + 1)}
                className="px-2.5 py-1.5 hover:bg-emerald-700 active:bg-emerald-800 transition"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => addToCart(product)}
              className="px-4 py-1.5 sm:px-5 sm:py-2 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 hover:border-emerald-600 font-extrabold text-xs sm:text-sm rounded-xl transition-all shadow-sm hover:shadow-md active:scale-95 flex items-center gap-1.5"
            >
              <span>ADD</span>
              <Plus className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
