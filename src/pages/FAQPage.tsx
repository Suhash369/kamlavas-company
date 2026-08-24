import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQPageProps {
  onNavigate?: (page: string, param?: string) => void;
}

export const FAQPage: React.FC<FAQPageProps> = () => {

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How fast is Kamlavas Express Delivery?',
      a: 'We deliver orders within 30 to 60 minutes in designated quick-commerce zones (like Chennai & Bengaluru). You can also schedule next-day morning delivery at checkout.',
    },
    {
      q: 'Are Kamlavas floor cleaners safe for pets and toddlers?',
      a: 'Yes! All Kamlavas floor and surface cleaners are formulated without harsh toxic residues. Once dried, floors are 100% safe for crawling toddlers and pets.',
    },
    {
      q: 'Does Kamlavas dish wash leave a white chalky film on stainless steel?',
      a: 'No. Our Active Lemon Gel formula contains anti-mineral dispersants that prevent white water scale marks on kadahis, pressure cookers, and glassware.',
    },
    {
      q: 'What is the return policy for Kamlavas products?',
      a: 'We offer a hassle-free 7-day return policy. If a bottle is damaged during transit or if you are unsatisfied with the product performance, we provide instant replacement or refund.',
    },
    {
      q: 'How does the Kamlavas Cleaning Planner work?',
      a: 'Our interactive Cleaning Planner calculates your household cleaning needs based on house size (1BHK-4BHK), family count, pets, and moping frequency. It recommends a custom monthly bundle with guaranteed savings.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="bg-gradient-to-r from-emerald-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl space-y-2 text-center">
        <h1 className="text-3xl font-black">Frequently Asked Questions</h1>
        <p className="text-xs sm:text-sm text-slate-300">Find answers to common questions about products, delivery, and payments.</p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs transition"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full p-4 text-left font-black text-sm text-slate-900 flex justify-between items-center gap-4 hover:bg-slate-50"
              >
                <span>{faq.q}</span>
                {isOpen ? <ChevronUp className="w-4 h-4 text-emerald-600 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
              </button>
              {isOpen && (
                <div className="p-4 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
