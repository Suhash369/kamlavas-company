import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingCartBar: React.FC = () => {
  const { cartCount, grandTotal, totalSavings, setIsCartDrawerOpen, cart } = useApp();

  if (cartCount === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-16 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-lg px-2 pointer-events-auto"
      >
        <div
          onClick={() => setIsCartDrawerOpen(true)}
          className="cursor-pointer bg-slate-900/95 text-white p-3.5 sm:p-4 rounded-2xl shadow-2xl backdrop-blur-xl border border-slate-700/60 flex items-center justify-between gap-4 hover:bg-slate-900 transition group"
        >
          {/* Left Info */}
          <div className="flex items-center gap-3">
            <div className="relative p-2.5 bg-emerald-500 text-slate-950 rounded-xl font-bold shadow-md">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-slate-950 font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-900">
                {cartCount}
              </span>
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-base sm:text-lg font-black text-white">₹{grandTotal}</span>
                {totalSavings > 0 && (
                  <span className="text-xs text-emerald-400 font-medium flex items-center gap-0.5">
                    <Sparkles className="w-3 h-3" /> Save ₹{totalSavings}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 font-medium">
                {cart.length} product{cart.length > 1 ? 's' : ''} in cart
              </p>
            </div>
          </div>

          {/* Right CTA */}
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 group-hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl transition shadow-md">
            <span>View Cart</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
