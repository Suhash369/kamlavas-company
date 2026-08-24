import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search,
  MapPin,
  User as UserIcon,
  Heart,
  ShoppingBag,
  Sparkles,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  PackageCheck,
  X,
} from 'lucide-react';

import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  currentTab: string;
  onNavigate: (page: string, param?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, onNavigate }) => {
  const {
    cartCount,
    wishlistIds,
    selectedLocation,
    pincode,
    setIsLocationModalOpen,
    setIsCartDrawerOpen,
    setIsAuthModalOpen,
    user,
    logout,
    products,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Search filtering
  const filteredSuggestions = searchQuery.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.categoryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate('search', searchQuery.trim());
      setIsSearchFocused(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-effect border-b border-slate-200/80 transition-all">
      {/* Top Banner for Offers */}
      <div className="bg-emerald-900 text-emerald-100 text-[11px] sm:text-xs py-1.5 px-4 font-bold text-center flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
        <span>Use Code <strong className="text-amber-300 underline">KAMLAVAS10</strong> for 10% Instant OFF | Express 30-Min Delivery</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: Brand Logo & Location */}
        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-left group"
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 bg-gradient-to-tr from-emerald-700 via-emerald-600 to-teal-500 rounded-2xl flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 fill-current text-teal-200" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 group-hover:text-emerald-700 transition">
                KAMLAVAS
              </span>
              <span className="block text-[10px] text-emerald-700 font-bold uppercase tracking-wider -mt-1">
                Home Care Express
              </span>
            </div>
          </button>

          {/* Location Trigger */}
          <button
            onClick={() => setIsLocationModalOpen(true)}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-900 rounded-xl transition text-xs font-bold border border-slate-200/80"
          >
            <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
            <div className="text-left line-clamp-1 max-w-[140px]">
              <span className="block text-[10px] text-slate-400 uppercase font-medium">Delivering to</span>
              <span className="block text-slate-900 font-extrabold line-clamp-1">
                {selectedLocation ? selectedLocation.city : 'Chennai'} ({pincode})
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>

        {/* Center: Search Bar with Autocomplete */}
        <div ref={searchRef} className="relative flex-1 max-w-xl hidden sm:block">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              placeholder="Search floor cleaner, kitchen degreaser, dish wash..."
              className="w-full pl-10 pr-10 py-2.5 sm:py-3 bg-slate-100/90 focus:bg-white border border-slate-200 focus:border-emerald-500 rounded-2xl text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition shadow-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          {/* Autocomplete Dropdown */}
          <AnimatePresence>
            {isSearchFocused && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 p-3"
              >
                {searchQuery.trim() ? (
                  <div>
                    <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">
                      Matching Products
                    </h4>
                    {filteredSuggestions.length > 0 ? (
                      <div className="space-y-1">
                        {filteredSuggestions.map((item) => (
                          <div
                            key={item.id}
                            onClick={() => {
                              onNavigate('product-detail', item.slug);
                              setIsSearchFocused(false);
                            }}
                            className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-xl cursor-pointer transition"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-10 h-10 object-cover rounded-lg bg-slate-100"
                            />
                            <div className="flex-1">
                              <p className="text-xs font-bold text-slate-900 line-clamp-1">{item.name}</p>
                              <span className="text-[10px] text-emerald-700 font-semibold">{item.categoryName}</span>
                            </div>
                            <span className="text-xs font-extrabold text-slate-900">₹{item.price}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 px-2 py-3">No matching products found.</p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3 p-1">
                    <div>
                      <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                        Popular Searches
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {['Floor Cleaner', 'Kitchen Degreaser', 'Dish Wash', 'Fabric Softener', 'Disinfectant Spray'].map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => {
                              setSearchQuery(term);
                              onNavigate('search', term);
                              setIsSearchFocused(false);
                            }}
                            className="px-2.5 py-1 bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-900 font-semibold text-xs rounded-xl transition"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Admin Dashboard Quick Link */}
          <button
            onClick={() => onNavigate('admin')}
            className={`hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition border ${
              currentTab === 'admin'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 text-emerald-500" />
            <span>Admin Portal</span>
          </button>

          {/* Wishlist */}
          <button
            onClick={() => onNavigate('wishlist')}
            className="relative p-2.5 text-slate-700 hover:text-emerald-700 hover:bg-slate-100 rounded-xl transition"
            title="Wishlist"
          >
            <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
            {wishlistIds.length > 0 && (
              <span className="absolute top-1.5 right-1.5 bg-rose-500 text-white font-extrabold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistIds.length}
              </span>
            )}
          </button>

          {/* Cart Trigger */}
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="relative p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md transition flex items-center gap-2 font-bold text-xs sm:text-sm px-3.5"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden md:inline">Cart</span>
            {cartCount > 0 && (
              <span className="bg-amber-400 text-slate-950 font-black text-xs px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          {/* Account Menu */}
          <div className="relative">
            {user ? (
              <button
                onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                className="flex items-center gap-2 p-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 transition"
              >
                <img
                  src={user.avatarUrl || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80'}
                  alt={user.name}
                  className="w-8 h-8 rounded-lg object-cover"
                />
                <span className="hidden xl:inline text-xs font-bold text-slate-900">{user.name.split(' ')[0]}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold rounded-xl transition shadow-sm flex items-center gap-1.5"
              >
                <UserIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Sign In</span>
              </button>
            )}

            {/* User Dropdown */}
            <AnimatePresence>
              {isAccountMenuOpen && user && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 p-2"
                >
                  <div className="p-3 border-b border-slate-100 bg-slate-50 rounded-xl mb-1">
                    <p className="text-xs font-bold text-slate-900">{user.name}</p>
                    <p className="text-[10px] text-slate-500 font-medium">{user.phone}</p>
                  </div>

                  <button
                    onClick={() => {
                      onNavigate('account');
                      setIsAccountMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition"
                  >
                    <UserIcon className="w-4 h-4 text-emerald-600" />
                    <span>My Profile</span>
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('account', 'orders');
                      setIsAccountMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition"
                  >
                    <PackageCheck className="w-4 h-4 text-sky-600" />
                    <span>My Orders</span>
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('admin');
                      setIsAccountMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition"
                  >
                    <LayoutDashboard className="w-4 h-4 text-purple-600" />
                    <span>Admin Dashboard</span>
                  </button>

                  <button
                    onClick={() => {
                      logout();
                      setIsAccountMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition mt-1"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};
