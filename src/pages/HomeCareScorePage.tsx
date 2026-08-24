import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface HomeCareScorePageProps {
  onNavigate: (page: string, param?: string) => void;
}

export const HomeCareScorePage: React.FC<HomeCareScorePageProps> = ({ onNavigate }) => {

  const [q1, setQ1] = useState<number>(3); // floor mop frequency
  const [q2, setQ2] = useState<number>(2); // bathroom deep clean
  const [q3, setQ3] = useState<number>(3); // kitchen surface sanitizing

  const overallScore = Math.min(98, Math.round(((q1 + q2 + q3) / 9) * 100));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl space-y-3">
        <span className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-xs rounded-full inline-flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> PLAYFUL HYGIENE ASSESSOR
        </span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">Your Home Care Score</h1>
        <p className="text-xs sm:text-sm text-slate-200 max-w-xl">
          Answer 3 quick questions about your home cleaning habits to generate your personalized hygiene score and recommendations!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Quiz Questions */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
          <h2 className="text-lg font-black text-slate-900">How do you manage your home?</h2>

          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700">1. Floor Moping Frequency</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Weekly', val: 1 },
                { label: 'Alternate Days', val: 2 },
                { label: 'Daily', val: 3 },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setQ1(opt.val)}
                  className={`py-2.5 rounded-xl text-xs font-extrabold border transition ${
                    q1 === opt.val ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700">2. Bathroom Limescale & Tile Scrubbing</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Monthly', val: 1 },
                { label: 'Bi-Weekly', val: 2 },
                { label: 'Weekly', val: 3 },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setQ2(opt.val)}
                  className={`py-2.5 rounded-xl text-xs font-extrabold border transition ${
                    q2 === opt.val ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700">3. Kitchen Stove & Counter Degreasing</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'When Dirty', val: 1 },
                { label: 'Twice a week', val: 2 },
                { label: 'After Cooking', val: 3 },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setQ3(opt.val)}
                  className={`py-2.5 rounded-xl text-xs font-extrabold border transition ${
                    q3 === opt.val ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Score Display Card */}
        <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Hygiene Assessment</span>
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-300 text-slate-950 flex items-center justify-center font-black text-3xl shadow-lg border-4 border-slate-800">
                {overallScore}%
              </div>
              <div>
                <h3 className="text-2xl font-black">
                  {overallScore >= 80 ? 'Sparkling Champion! ✨' : overallScore >= 60 ? 'Good Home Hygiene 👍' : 'Needs Fresh Upgrade 🧹'}
                </h3>
                <p className="text-xs text-slate-400 mt-1">Playful recommendation score based on household habits.</p>
              </div>
            </div>

            <div className="space-y-2 pt-2 text-xs">
              <div className="flex justify-between p-2.5 bg-slate-800 rounded-xl">
                <span>🧼 Cleaning Consistency</span>
                <span className="font-extrabold text-emerald-400">{Math.round((q1 / 3) * 100)}%</span>
              </div>
              <div className="flex justify-between p-2.5 bg-slate-800 rounded-xl">
                <span>✨ Surface Care & Limescale</span>
                <span className="font-extrabold text-amber-400">{Math.round((q2 / 3) * 100)}%</span>
              </div>
              <div className="flex justify-between p-2.5 bg-slate-800 rounded-xl">
                <span>🌿 Kitchen Freshness</span>
                <span className="font-extrabold text-sky-400">{Math.round((q3 / 3) * 100)}%</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('products')}
            className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm rounded-2xl shadow-xl transition flex items-center justify-center gap-2"
          >
            <span>Explore Suggested Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
