import React from 'react';
import { useApp } from '../../context/AppContext';
import { Home, Search, Grid, Heart, ShoppingBag } from 'lucide-react';

interface MobileNavbarProps {
  currentTab: string;
  onNavigate: (page: string) => void;
}

export const MobileNavbar: React.FC<MobileNavbarProps> = ({ currentTab, onNavigate }) => {
  const { cartCount, wishlistIds, setIsCartDrawerOpen } = useApp();

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'products', label: 'Categories', icon: Grid },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, badge: wishlistIds.length },
  ];

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 px-2 py-2 flex items-center justify-around shadow-2xl">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-xl transition ${
              isActive ? 'text-emerald-700 font-extrabold' : 'text-slate-500 hover:text-slate-900 font-medium'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
            <span className="text-[10px] mt-0.5">{item.label}</span>
            {item.badge && item.badge > 0 ? (
              <span className="absolute top-0 right-2 bg-rose-500 text-white font-extrabold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                {item.badge}
              </span>
            ) : null}
          </button>
        );
      })}

      {/* Cart Drawer Trigger */}
      <button
        onClick={() => setIsCartDrawerOpen(true)}
        className="relative flex flex-col items-center justify-center py-1 px-3 rounded-xl text-slate-500 hover:text-emerald-700 font-medium"
      >
        <ShoppingBag className="w-5 h-5" />
        <span className="text-[10px] mt-0.5">Cart</span>
        {cartCount > 0 && (
          <span className="absolute top-0 right-1 bg-amber-500 text-slate-950 font-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  );
};
