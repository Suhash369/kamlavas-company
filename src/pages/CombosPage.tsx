import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Check, ShoppingBag } from 'lucide-react';

interface CombosPageProps {
  onNavigate?: (page: string, param?: string) => void;
}

export const CombosPage: React.FC<CombosPageProps> = () => {

  const { comboKits, products, addToCart, setIsCartDrawerOpen, showToast } = useApp();

  const handleAddCombo = (kit: typeof comboKits[0]) => {
    kit.productsIncluded.forEach((inc) => {
      const match = products.find((p) => p.id === inc.productId);
      if (match) {
        addToCart(match, inc.quantity, inc.size);
      }
    });
    showToast(`Added entire "${kit.name}" to cart! 🛍️`, 'success');
    setIsCartDrawerOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl space-y-3">
        <span className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-xs rounded-full inline-flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> SMART SAVINGS BUNDLES
        </span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">Kamlavas Cleaning Kits</h1>
        <p className="text-xs sm:text-sm text-slate-200 max-w-xl">
          Curated home care bundles for your kitchen, bathroom, floor, and monthly house needs. Save up to ₹400 per bundle!
        </p>
      </div>

      {/* Combo List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {comboKits.map((kit) => (
          <div
            key={kit.id}
            className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-md hover:shadow-xl transition-all space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className="px-2.5 py-1 bg-amber-100 text-amber-900 font-extrabold text-xs rounded-lg uppercase">
                    {kit.badge}
                  </span>
                  <h2 className="text-xl font-black text-slate-900 mt-2">{kit.name}</h2>
                  <p className="text-xs font-semibold text-emerald-700">{kit.tagline}</p>
                </div>
                <img
                  src={kit.image}
                  alt={kit.name}
                  className="w-24 h-24 object-cover rounded-2xl bg-slate-100 shrink-0"
                />
              </div>

              <p className="text-xs text-slate-500">{kit.description}</p>

              {/* Items included list */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Products Included in Kit:</h4>
                <ul className="space-y-1.5 text-xs text-slate-800">
                  {kit.productsIncluded.map((inc, i) => (
                    <li key={i} className="flex items-center gap-2 font-medium">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{inc.productName} ({inc.size}) × {inc.quantity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Price & Add */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-slate-900">₹{kit.price}</span>
                  <span className="text-xs text-slate-400 line-through">₹{kit.mrp}</span>
                </div>
                <span className="text-xs font-bold text-emerald-600">Save ₹{kit.savings} instantly</span>
              </div>

              <button
                onClick={() => handleAddCombo(kit)}
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-lg transition flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>ADD COMBO KIT</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
