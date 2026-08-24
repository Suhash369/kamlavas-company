import React from 'react';
import { Sparkles, ShieldCheck, Truck, RefreshCw, Leaf, Globe, MessageSquare, Share2 } from 'lucide-react';


interface FooterProps {
  onNavigate: (page: string, param?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-24 sm:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Trust Value Pillars */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-slate-800">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-emerald-950 text-emerald-400 rounded-2xl border border-emerald-800/50">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">30-60 Min Delivery</h4>
              <p className="text-xs text-slate-400 mt-0.5">Express delivery to your doorstep</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-emerald-950 text-emerald-400 rounded-2xl border border-emerald-800/50">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">100% Guaranteed Quality</h4>
              <p className="text-xs text-slate-400 mt-0.5">Tested for Indian household needs</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-emerald-950 text-emerald-400 rounded-2xl border border-emerald-800/50">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Frictionless Returns</h4>
              <p className="text-xs text-slate-400 mt-0.5">Easy returns within 7 days</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-emerald-950 text-emerald-400 rounded-2xl border border-emerald-800/50">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Eco-Conscious Formula</h4>
              <p className="text-xs text-slate-400 mt-0.5">Recyclable packaging & gentle care</p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Intro Column */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-2xl flex items-center justify-center text-slate-950 shadow-md">
                <Sparkles className="w-6 h-6 fill-current" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">KAMLAVAS</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              KAMLAVAS delivers everyday home-care essentials designed to keep Indian homes fresh, clean, and comfortable without high effort. A cleaner home, made effortless.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white rounded-xl transition" title="Global">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white rounded-xl transition" title="Community">
                <MessageSquare className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white rounded-xl transition" title="Social">
                <Share2 className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Shop & Tools</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-emerald-400 transition">
                  All Products
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('offers')} className="hover:text-emerald-400 transition">
                  Deals & Offers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('combos')} className="hover:text-emerald-400 transition">
                  Combo Kits
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('planner')} className="text-emerald-400 font-bold hover:underline flex items-center gap-1">
                  <span>Cleaning Planner</span> ⭐
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('score')} className="hover:text-emerald-400 transition">
                  Home Care Score
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('buy-again')} className="hover:text-emerald-400 transition">
                  Buy Again / Fast Reorder
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Top Categories</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('products', 'floor-care')} className="hover:text-emerald-400 transition">
                  Floor Care
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products', 'kitchen-care')} className="hover:text-emerald-400 transition">
                  Kitchen Degreasers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products', 'bathroom-care')} className="hover:text-emerald-400 transition">
                  Bathroom Tile Cleaners
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products', 'laundry-care')} className="hover:text-emerald-400 transition">
                  Liquid Detergents
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products', 'disinfectants')} className="hover:text-emerald-400 transition">
                  Disinfectants
                </button>
              </li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Company & Help</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-emerald-400 transition">
                  About Kamlavas
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-emerald-400 transition">
                  Contact Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('faq')} className="hover:text-emerald-400 transition">
                  FAQs & Support
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('privacy')} className="hover:text-emerald-400 transition">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('terms')} className="hover:text-emerald-400 transition">
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admin')} className="text-amber-400 font-bold hover:underline">
                  Admin Dashboard Portal
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} KAMLAVAS Home Care Pvt Ltd. All rights reserved. Crafted for Indian Homes.</p>
          <div className="flex items-center gap-4 text-xs font-medium">
            <span>UPI / Razorpay Verified</span>
            <span>•</span>
            <span>ISO 9001:2025 Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
