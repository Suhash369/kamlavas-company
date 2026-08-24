import React from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/common/ProductCard';
import { RefreshCw } from 'lucide-react';


interface BuyAgainPageProps {
  onNavigate: (page: string, param?: string) => void;
}

export const BuyAgainPage: React.FC<BuyAgainPageProps> = ({ onNavigate }) => {
  const { products, orders, addToCart, setIsCartDrawerOpen, showToast } = useApp();

  // Extract products bought in past orders or top essentials
  const pastProductIds = new Set<string>();
  orders.forEach((o) => {
    o.items.forEach((item) => pastProductIds.add(item.productId));
  });

  const boughtProducts = products.filter((p) => pastProductIds.has(p.id));
  const displayProducts = boughtProducts.length > 0 ? boughtProducts : products.slice(0, 6);

  const handleReorderAll = () => {
    displayProducts.forEach((p) => addToCart(p));
    showToast(`Added ${displayProducts.length} essentials to cart for fast reorder! 🛍️`, 'success');
    setIsCartDrawerOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 text-emerald-300 font-bold text-xs rounded-full border border-emerald-500/30">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Fast Household Restock</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Buy Again / Fast Reorder</h1>
          <p className="text-xs sm:text-sm text-slate-300">Running low on floor cleaner or dish wash? Restock your staples in 1 tap.</p>
        </div>

        <button
          onClick={handleReorderAll}
          className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm rounded-2xl shadow-xl transition active:scale-95 shrink-0"
        >
          Reorder All Previously Purchased Items
        </button>
      </div>

      {/* Previously Purchased Items */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-black text-slate-900">Your Home Staples</h2>
          <span className="text-xs text-slate-500 font-medium">Delivered to your door in 30–60 mins</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {displayProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(p) => onNavigate('product-detail', p.slug)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
