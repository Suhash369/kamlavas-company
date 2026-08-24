import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/common/ProductCard';
import { Flame, Tag, Copy, Check } from 'lucide-react';


interface OffersPageProps {
  onNavigate: (page: string, param?: string) => void;
}

export const OffersPage: React.FC<OffersPageProps> = ({ onNavigate }) => {
  const { products, coupons, showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'all' | 'under99' | 'under199' | 'flash'>('all');
  const [copiedCode, setCopiedCode] = useState('');

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    showToast(`Copied coupon code ${code}!`, 'success');
    setTimeout(() => setCopiedCode(''), 2500);
  };

  const filtered = products.filter((p) => {
    if (activeTab === 'under99') return p.price <= 99;
    if (activeTab === 'under199') return p.price <= 199;
    if (activeTab === 'flash') return p.isDealOfDay || p.badge === 'FLASH DEAL';
    return p.discountPercent > 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Banner */}
      <div className="bg-gradient-to-r from-rose-900 via-amber-900 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl space-y-4">
        <div className="flex items-center gap-2 px-3 py-1 bg-amber-400 text-slate-950 font-black text-xs rounded-full w-fit">
          <Flame className="w-4 h-4 fill-current" />
          <span>MAX SAVINGS CORNER</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">Flash Deals & Coupons</h1>
        <p className="text-xs sm:text-sm text-slate-200 max-w-xl">
          Get maximum value on everyday household essentials with limited-time price drops and active discount codes.
        </p>
      </div>

      {/* Active Coupon Cards */}
      <div className="space-y-4">
        <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
          <Tag className="w-5 h-5 text-emerald-600" />
          <span>Active Coupon Codes</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {coupons.map((coupon) => (
            <div
              key={coupon.code}
              className="bg-white p-4 rounded-2xl border-2 border-dashed border-emerald-300 shadow-sm flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-black text-emerald-700 text-base">{coupon.code}</span>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-md">
                    {coupon.discountType === 'percentage' ? `${coupon.discountValue}% OFF` : `₹${coupon.discountValue} OFF`}
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium">{coupon.description}</p>
              </div>

              <button
                onClick={() => handleCopy(coupon.code)}
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5"
              >
                {copiedCode === coupon.code ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-3 overflow-x-auto">
        {[
          { id: 'all', label: 'All Discounted Items' },
          { id: 'flash', label: 'Flash Deals 🔥' },
          { id: 'under99', label: 'Under ₹99' },
          { id: 'under199', label: 'Under ₹199' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={(p) => onNavigate('product-detail', p.slug)}
          />
        ))}
      </div>
    </div>
  );
};
