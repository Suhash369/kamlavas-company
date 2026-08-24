import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, ArrowRight, X, Sparkles } from 'lucide-react';

import { motion, AnimatePresence } from 'framer-motion';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, loginAsDemo, showToast } = useApp();
  const [step, setStep] = useState<'input' | 'otp'>('input');
  const [phone, setPhone] = useState('9876543210');
  const [otp, setOtp] = useState('1234');

  if (!isAuthModalOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) {
      showToast('Please enter a valid 10-digit mobile number', 'warning');
      return;
    }
    setStep('otp');
    showToast('OTP sent to +91 ' + phone + '! (Demo OTP is 1234)', 'info');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsDemo();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden"
        >
          {/* Close */}
          <button
            onClick={() => {
              setIsAuthModalOpen(false);
              setStep('input');
            }}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Logo Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Fast & Secure Login</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Welcome to KAMLAVAS</h2>
            <p className="text-xs text-slate-500 font-medium mt-1">
              {step === 'input'
                ? 'Enter mobile number for instant OTP sign-in'
                : `Enter 4-digit OTP sent to +91 ${phone}`}
            </p>
          </div>

          {step === 'input' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Mobile Number
                </label>
                <div className="flex rounded-xl border border-slate-200 bg-slate-50 overflow-hidden focus-within:ring-2 focus-within:ring-emerald-500">
                  <span className="px-3.5 py-3 bg-slate-100 border-r border-slate-200 text-sm font-bold text-slate-700 flex items-center">
                    +91
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98765 43210"
                    className="w-full px-3 py-3 bg-transparent text-sm font-bold text-slate-900 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl transition shadow-md flex items-center justify-center gap-2"
              >
                <span>Continue with OTP</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="relative my-4 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <span className="relative px-3 bg-white text-xs font-semibold text-slate-400">
                  OR QUICK ACCESS
                </span>
              </div>

              {/* Demo Sign In Button */}
              <button
                type="button"
                onClick={loginAsDemo}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl transition shadow-md flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Instant Demo Login (Suhasini)</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Enter OTP (Demo: 1234)
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full text-center tracking-widest text-2xl font-black py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-xl transition shadow-md"
              >
                Verify & Continue
              </button>

              <button
                type="button"
                onClick={() => setStep('input')}
                className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-800 transition text-center"
              >
                ← Change Mobile Number
              </button>
            </form>
          )}

          {/* Footer note */}
          <p className="text-[11px] text-slate-400 text-center mt-6">
            By continuing, you agree to Kamlavas&apos;s <span className="underline">Terms</span> & <span className="underline">Privacy Policy</span>.
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
