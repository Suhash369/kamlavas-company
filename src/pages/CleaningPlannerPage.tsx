import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, CheckCircle2, ShoppingBag } from 'lucide-react';

interface CleaningPlannerPageProps {
  onNavigate?: (page: string, param?: string) => void;
}

export const CleaningPlannerPage: React.FC<CleaningPlannerPageProps> = () => {
  const { products, addToCart, setIsCartDrawerOpen, showToast } = useApp();

  const [homeSize, setHomeSize] = useState<'1BHK' | '2BHK' | '3BHK' | '4BHK+'>('2BHK');
  const [occupants, setOccupants] = useState<number>(3);
  const [bathrooms, setBathrooms] = useState<number>(2);
  const [kitchenUsage, setKitchenUsage] = useState<'Light' | 'Moderate' | 'Heavy'>('Heavy');
  const [hasPets, setHasPets] = useState<boolean>(false);


  // Calculation Logic
  const getQuantityMultiplier = () => {
    let factor = 1;
    if (homeSize === '2BHK') factor = 1.2;
    if (homeSize === '3BHK') factor = 1.5;
    if (homeSize === '4BHK+') factor = 2.0;
    if (hasPets) factor += 0.3;
    if (kitchenUsage === 'Heavy') factor += 0.2;
    return factor;
  };

  const factor = getQuantityMultiplier();

  const floorQty = Math.ceil(1 * factor);
  const dishQty = Math.ceil(1 * factor);
  const bathroomQty = Math.max(1, Math.ceil((bathrooms / 2) * factor));
  const kitchenQty = kitchenUsage === 'Heavy' ? 2 : 1;

  const recommendedItems = [
    { product: products[0], quantity: floorQty }, // Floor Cleaner
    { product: products[4], quantity: bathroomQty }, // Bathroom Cleaner
    { product: products[6], quantity: kitchenQty }, // Kitchen Degreaser
    { product: products[7], quantity: dishQty }, // Dish Wash Gel
    { product: products[11], quantity: 1 }, // Microfiber Cloth
  ];

  const monthlyTotal = recommendedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const mrpTotal = recommendedItems.reduce(
    (sum, item) => sum + item.product.mrp * item.quantity,
    0
  );
  const totalSavings = mrpTotal - monthlyTotal;

  const handleAddMonthlyKit = () => {
    recommendedItems.forEach((item) => {
      addToCart(item.product, item.quantity);
    });
    showToast(`Added custom monthly kit (${recommendedItems.length} items) to cart!`, 'success');
    setIsCartDrawerOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl space-y-3">
        <span className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-xs rounded-full inline-flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> SMART HOME ASSISTANT
        </span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">Kamlavas Cleaning Planner</h1>
        <p className="text-xs sm:text-sm text-slate-200 max-w-xl">
          Customize your home parameters to generate a perfectly calculated monthly cleaning kit with guaranteed savings!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Wizard Questionnaire */}
        <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
          <h2 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-3">
            1. Tell Us About Your House
          </h2>

          {/* Home Size */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Home Size</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['1BHK', '2BHK', '3BHK', '4BHK+'] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setHomeSize(size)}
                  className={`py-3 rounded-2xl text-xs font-extrabold border transition ${
                    homeSize === size
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Occupants & Bathrooms */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Number of Occupants</label>
              <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-2xl border border-slate-200">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setOccupants(num)}
                    className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition ${
                      occupants === num ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {num}{num === 5 ? '+' : ''}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Bathrooms</label>
              <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-2xl border border-slate-200">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setBathrooms(num)}
                    className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition ${
                      bathrooms === num ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Kitchen Usage & Pets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Indian Cooking Style</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Light', 'Moderate', 'Heavy'] as const).map((use) => (
                  <button
                    key={use}
                    type="button"
                    onClick={() => setKitchenUsage(use)}
                    className={`py-2.5 rounded-xl text-xs font-extrabold border transition ${
                      kitchenUsage === use
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {use}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Pets at Home?</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setHasPets(false)}
                  className={`py-2.5 rounded-xl text-xs font-extrabold border transition ${
                    !hasPets ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  No Pets 🐶
                </button>
                <button
                  type="button"
                  onClick={() => setHasPets(true)}
                  className={`py-2.5 rounded-xl text-xs font-extrabold border transition ${
                    hasPets ? 'bg-emerald-600 text-white' : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  Yes, Pets 🐱
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Resulting Monthly Kit Summary */}
        <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-emerald-400 uppercase">Recommended Kit</span>
              <span className="text-xs text-amber-300 font-extrabold">Auto-Calculated</span>
            </div>

            <h3 className="text-xl font-black">Your Monthly Home Care Kit</h3>

            {/* List */}
            <div className="space-y-2.5">
              {recommendedItems.map((item, i) => (
                <div key={i} className="flex justify-between items-center bg-slate-800/80 p-2.5 rounded-xl text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-bold text-slate-200">{item.product.name}</span>
                  </div>
                  <span className="font-extrabold bg-slate-700 px-2 py-0.5 rounded text-white">
                    × {item.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing & CTA */}
          <div className="space-y-3 pt-4 border-t border-slate-800">
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Estimated Monthly Cost</span>
                <span className="line-through text-slate-500">₹{mrpTotal}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-2xl font-black text-emerald-400">₹{monthlyTotal}</span>
                <span className="text-xs font-bold text-amber-300">Save ₹{totalSavings} every month</span>
              </div>
            </div>

            <button
              onClick={handleAddMonthlyKit}
              className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm rounded-2xl shadow-xl transition flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add Complete Kit to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
