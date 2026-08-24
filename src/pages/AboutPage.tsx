import React from 'react';
import { Sparkles, ShieldCheck, Leaf, Award } from 'lucide-react';

interface AboutPageProps {
  onNavigate?: (page: string, param?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = () => {

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white rounded-3xl p-8 sm:p-14 shadow-xl text-center space-y-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-500/20 text-emerald-300 font-bold text-xs rounded-full border border-emerald-500/30">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>OUR STORY & MISSION</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          A cleaner home, made effortless.
        </h1>
        <p className="text-slate-300 text-xs sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
          KAMLAVAS was born with a single mission: to revolutionize household cleaning for modern Indian families by creating high-performance, eco-conscious, and affordable home care formulations.
        </p>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-black text-slate-900">Formulated for Indian Homes</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            From oil splatter during morning tadka to tough hard water minerals on bath tiles, our chemistry is tailored around real daily Indian household challenges.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center font-bold">
            <Leaf className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-black text-slate-900">Eco-Conscious Chemistry</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            We use biodegradable surfactants, essential botanical oils, zero harsh corrosive fumes, and 100% recyclable bottles.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="w-12 h-12 bg-sky-100 text-sky-700 rounded-2xl flex items-center justify-center font-bold">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-black text-slate-900">Direct-to-Consumer Value</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            By eliminating traditional middleman markups, we pass down maximum savings directly to Indian families.
          </p>
        </div>
      </div>
    </div>
  );
};
