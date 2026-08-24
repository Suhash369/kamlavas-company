import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/common/ProductCard';
import {
  Sparkles,
  ArrowRight,
  Clock,
  ShieldCheck,
  Zap,
  TrendingUp,
  Award,
  Heart,
  Calendar,
  CheckCircle,
  Leaf,
  ChevronRight,
  Flame,
} from 'lucide-react';
import { motion } from 'framer-motion';

interface HomePageProps {
  onNavigate: (page: string, param?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { products, categories, comboKits } = useApp();

  // Flash Sale Countdown Clock
  const [timeLeft, setTimeLeft] = useState({ hours: 1, minutes: 42, seconds: 18 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 2, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const trendingProducts = products.filter((p) => p.isTrending).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const dealsOfDay = products.filter((p) => p.isDealOfDay || p.discountPercent >= 28).slice(0, 4);
  const under199Products = products.filter((p) => p.isUnder199).slice(0, 4);


  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-slate-900 to-teal-950 text-white pt-12 pb-16 sm:py-24 rounded-b-3xl sm:rounded-3xl shadow-2xl mx-auto max-w-7xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          {/* Left Content */}
          <div className="space-y-6 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-emerald-300 font-bold text-xs backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>India&apos;s Preferred Express Home-Care Brand</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight"
            >
              Everything your home needs.{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200 bg-clip-text text-transparent">
                Delivered effortlessly.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-xl leading-relaxed font-medium"
            >
              Discover everyday home-care essentials designed to keep your home fresh, clean and comfortable. Express 30–60 minute doorstep delivery.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4 pt-2"
            >
              <button
                onClick={() => onNavigate('products')}
                className="px-7 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm sm:text-base rounded-2xl shadow-xl shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
              >
                <span>Shop Home Care</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => onNavigate('offers')}
                className="px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-extrabold text-sm sm:text-base rounded-2xl backdrop-blur-md border border-white/20 transition hover:scale-105"
              >
                Explore Offers 🔥
              </button>
            </motion.div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800 text-center md:text-left">
              <div>
                <span className="text-xl sm:text-2xl font-black text-emerald-400">30 Mins</span>
                <p className="text-[11px] text-slate-400 font-medium">Express Delivery</p>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black text-amber-400">4.9 ★</span>
                <p className="text-[11px] text-slate-400 font-medium">10,000+ Reviews</p>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black text-teal-300">100%</span>
                <p className="text-[11px] text-slate-400 font-medium">Clean Guarantee</p>
              </div>
            </div>
          </div>

          {/* Right Micro-Floating Product Graphic */}
          <div className="relative flex items-center justify-center">
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-full max-w-md bg-gradient-to-tr from-slate-800/90 to-slate-900/90 backdrop-blur-xl p-4 sm:p-6 rounded-3xl border border-slate-700/80 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-emerald-500 text-slate-950 font-black text-xs rounded-full">
                  ⚡ TOP SELLER
                </span>
                <span className="text-xs text-amber-300 font-bold flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Delivered in 28 mins
                </span>
              </div>

              <div className="flex gap-4 items-center">
                <img
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80"
                  alt="Citrus Floor Cleaner"
                  className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-2xl bg-slate-700"
                  fetchPriority="high"
                  decoding="async"
                />

                <div className="space-y-1">
                  <h3 className="font-extrabold text-white text-base">Kamlavas Citrus Floor Cleaner</h3>
                  <p className="text-xs text-slate-400">1 Liter • Marble & Tile Polish</p>
                  <div className="flex items-baseline gap-2 pt-1">
                    <span className="text-xl font-black text-emerald-400">₹149</span>
                    <span className="text-xs text-slate-500 line-through">₹199</span>
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-400/20 px-1.5 py-0.5 rounded">25% OFF</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onNavigate('product-detail', 'kamlavas-citrus-fresh-floor-cleaner')}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm rounded-xl transition text-center"
              >
                Quick View Product →
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Shop by Category</h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">Explore targeted home care formulations</p>
          </div>
          <button
            onClick={() => onNavigate('products')}
            className="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 hover:underline"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Categories Horizontal Scroll / Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {categories.map((cat) => (
            <motion.div
              key={cat.id}
              whileHover={{ scale: 1.03, y: -4 }}
              onClick={() => onNavigate('products', cat.id)}
              className="cursor-pointer group relative bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-emerald-300 transition-all flex flex-col justify-between"
            >
              <div className="aspect-square w-full rounded-xl overflow-hidden bg-slate-100 mb-3 relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {cat.badge && (
                  <span className="absolute top-2 left-2 bg-slate-900 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                    {cat.badge}
                  </span>
                )}
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base group-hover:text-emerald-700 transition">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">{cat.count} Items</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. UNIQUE FEATURE PROMO BANNER - CLEANING PLANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left max-w-xl">
            <span className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-xs rounded-full inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> KAMLAVAS EXCLUSIVE
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">Kamlavas Cleaning Planner</h2>
            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed font-medium">
              Not sure how much floor cleaner or dish wash your home needs every month? Tell us your house size & family habits to calculate your personalized monthly bundle!
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('planner')}
                className="px-6 py-3 bg-white text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl shadow-lg hover:bg-emerald-50 transition active:scale-95 flex items-center gap-2 mx-auto md:mx-0"
              >
                <Calendar className="w-4 h-4 text-emerald-700" />
                <span>Calculate My Monthly Kit</span>
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl text-center max-w-xs w-full space-y-2">
            <span className="text-xs text-emerald-200 font-bold uppercase">Estimated Monthly Savings</span>
            <p className="text-3xl font-black text-amber-300">Up to 30% OFF</p>
            <p className="text-xs text-slate-200">Zero hassle. 1-Click Kit Reordering.</p>
          </div>
        </div>
      </section>

      {/* 4. DEALS OF THE DAY WITH TIMER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500 text-slate-950 rounded-2xl">
              <Flame className="w-6 h-6 fill-current animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">Deals of the Day</h2>
                <span className="bg-rose-500 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-full animate-pulse">
                  LIMITED TIME
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium">Extra discounts on high-demand essentials</p>
            </div>
          </div>

          {/* Clock */}
          <div className="flex items-center gap-2 text-slate-900 font-black text-sm sm:text-base">
            <span className="text-xs text-slate-500 font-bold uppercase mr-1">Ends in:</span>
            <span className="px-2.5 py-1 bg-slate-900 text-amber-400 rounded-lg">{String(timeLeft.hours).padStart(2, '0')}</span> :
            <span className="px-2.5 py-1 bg-slate-900 text-amber-400 rounded-lg">{String(timeLeft.minutes).padStart(2, '0')}</span> :
            <span className="px-2.5 py-1 bg-slate-900 text-amber-400 rounded-lg">{String(timeLeft.seconds).padStart(2, '0')}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {dealsOfDay.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(p) => onNavigate('product-detail', p.slug)}
            />
          ))}
        </div>
      </section>

      {/* 5. TRENDING NOW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-2xl">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">Trending Now</h2>
              <p className="text-xs text-slate-500 font-medium">Most ordered products this week</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('products')}
            className="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 hover:underline"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trendingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(p) => onNavigate('product-detail', p.slug)}
            />
          ))}
        </div>
      </section>

      {/* 6. BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-100 text-amber-700 rounded-2xl">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">Best Sellers</h2>
              <p className="text-xs text-slate-500 font-medium">Highest rated formulations loved by households</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('products')}
            className="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 hover:underline"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(p) => onNavigate('product-detail', p.slug)}
            />
          ))}
        </div>
      </section>

      {/* 7. UNDER ₹199 BUDGET DISCOVERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-emerald-900 text-white rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="px-3 py-1 bg-emerald-400 text-slate-950 font-black text-xs rounded-full uppercase">
                BUDGET CORNER
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-2">Everyday Essentials Under ₹199</h2>
              <p className="text-xs sm:text-sm text-emerald-200">High performance home care without stretching your wallet</p>
            </div>
            <button
              onClick={() => onNavigate('offers')}
              className="px-5 py-2.5 bg-white text-emerald-950 font-extrabold text-xs sm:text-sm rounded-xl hover:bg-emerald-50 transition"
            >
              Explore Budget Offers →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {under199Products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(p) => onNavigate('product-detail', p.slug)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. COMBO KITS HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Complete Cleaning Combos</h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">Curated bundles with extra savings</p>
          </div>
          <button
            onClick={() => onNavigate('combos')}
            className="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 hover:underline"
          >
            <span>View All Combos</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {comboKits.slice(0, 2).map((kit) => (
            <div
              key={kit.id}
              className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-md hover:shadow-xl transition-all flex flex-col sm:flex-row gap-5 items-center"
            >
              <img
                src={kit.image}
                alt={kit.name}
                className="w-full sm:w-40 h-40 object-cover rounded-2xl bg-slate-100 shrink-0"
              />
              <div className="space-y-3 flex-1">
                <span className="px-2.5 py-1 bg-amber-100 text-amber-900 font-extrabold text-[10px] rounded-md uppercase">
                  {kit.badge}
                </span>
                <h3 className="text-lg font-black text-slate-900">{kit.name}</h3>
                <p className="text-xs text-slate-500 line-clamp-2">{kit.description}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-black text-emerald-700">₹{kit.price}</span>
                  <span className="text-xs text-slate-400 line-through">₹{kit.mrp}</span>
                  <span className="text-xs font-bold text-emerald-600">Save ₹{kit.savings}</span>
                </div>
                <button
                  onClick={() => onNavigate('combos')}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition"
                >
                  View Bundle Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. WHY KAMLAVAS STORYTELLING */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">Why Kamlavas?</h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">Thoughtfully engineered for modern Indian households</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center font-bold">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Powerful Cleaning</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Designed specifically to tackle everyday tough Indian household messes like oil splatter, tadka residue, and hard water salt build-up.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 bg-sky-100 text-sky-700 rounded-2xl flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Gentle Where It Matters</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Formulated without harsh corrosive fumes. Safe for kids, pets, delicate skin, and modern home fittings after drying.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center font-bold">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Everyday Value</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Premium quality home-care formulations delivered at sensible prices with direct-to-consumer savings.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 bg-purple-100 text-purple-700 rounded-2xl flex items-center justify-center font-bold">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Made for Indian Homes</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Products designed around real daily cleaning routines — from morning moping to post-dinner dish scrubbing.
            </p>
          </div>
        </div>
      </section>

      {/* 10. ECO SUSTAINABILITY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-800">
          <div className="space-y-4 max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 text-emerald-300 font-bold text-xs rounded-full border border-emerald-500/30">
              <Leaf className="w-4 h-4 text-emerald-400" />
              <span>Eco-Conscious Promise</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Better for your home. Better for tomorrow.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We use 100% recyclable bottles, plant-derived biodegradable surfactants, concentrated refill pods, and zero-plastic shipping boxes.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-bold text-emerald-400">
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4" /> Recyclable Packaging</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4" /> Biodegradable Formulas</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4" /> Cruelty Free</span>
            </div>
          </div>

          <div className="bg-emerald-950 border border-emerald-800 p-6 rounded-2xl text-center max-w-xs w-full">
            <span className="text-4xl">🌱</span>
            <h3 className="font-extrabold text-white text-base mt-2">Kamlavas Green Circle</h3>
            <p className="text-xs text-emerald-300 mt-1">Return 5 empty Kamlavas bottles for 100 reward points!</p>
          </div>
        </div>
      </section>
    </div>
  );
};
