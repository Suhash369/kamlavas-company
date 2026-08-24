import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MapPin, Search, Check, Navigation, X, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const LocationModal: React.FC = () => {
  const {
    isLocationModalOpen,
    setIsLocationModalOpen,
    selectedLocation,
    setSelectedLocation,
    pincode,
    setPincode,
    user,
    showToast,
  } = useApp();

  const [inputPincode, setInputPincode] = useState(pincode);

  if (!isLocationModalOpen) return null;

  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputPincode.length !== 6 || isNaN(Number(inputPincode))) {
      showToast('Please enter a valid 6-digit Indian pincode.', 'warning');
      return;
    }
    setPincode(inputPincode);
    showToast(`Location updated to Pincode ${inputPincode}! Express 30 min delivery available.`, 'success');
    setIsLocationModalOpen(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative overflow-hidden"
        >
          {/* Close */}
          <button
            onClick={() => setIsLocationModalOpen(false)}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-5">
            <div className="p-3 bg-emerald-100 text-emerald-700 rounded-2xl">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Select Delivery Location</h2>
              <p className="text-xs text-slate-500 font-medium">Get live 30-60 min express home care delivery</p>
            </div>
          </div>

          {/* Pincode Search */}
          <form onSubmit={handlePincodeSubmit} className="mb-6">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Enter Indian Pincode
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  maxLength={6}
                  value={inputPincode}
                  onChange={(e) => setInputPincode(e.target.value)}
                  placeholder="e.g. 600017"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition shadow-sm"
              >
                Apply
              </button>
            </div>
          </form>

          {/* Auto Location */}
          <button
            type="button"
            onClick={() => {
              setPincode('600017');
              setInputPincode('600017');
              showToast('Located Chennai 600017! Express delivery active.', 'success');
              setIsLocationModalOpen(false);
            }}
            className="w-full mb-6 p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-emerald-800 hover:bg-emerald-100 transition text-sm font-bold"
          >
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-emerald-600 fill-current" />
              <span>Use Current GPS Location</span>
            </div>
            <span className="text-xs bg-emerald-200/80 px-2 py-0.5 rounded-full text-emerald-900 font-extrabold">AUTO</span>
          </button>

          {/* Saved Addresses if logged in */}
          {user && user.addresses.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                Saved Addresses
              </h3>
              <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pr-1">
                {user.addresses.map((addr) => {
                  const isSelected = selectedLocation.id === addr.id;
                  return (
                    <div
                      key={addr.id}
                      onClick={() => {
                        setSelectedLocation(addr);
                        setPincode(addr.pincode);
                        setInputPincode(addr.pincode);
                        showToast(`Selected address "${addr.label}"`, 'info');
                        setIsLocationModalOpen(false);
                      }}
                      className={`cursor-pointer p-3 rounded-2xl border transition flex items-start justify-between ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-50/50 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-slate-900 text-white">
                            {addr.label}
                          </span>
                          <span className="text-xs text-slate-500 font-medium">{addr.pincode}</span>
                        </div>
                        <p className="text-xs text-slate-800 font-semibold line-clamp-1">{addr.flatNo}, {addr.area}</p>
                        <p className="text-[11px] text-slate-500">{addr.city}, {addr.state}</p>
                      </div>

                      {isSelected && <Check className="w-5 h-5 text-emerald-600 shrink-0" />}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Live Delivery Banner */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3 text-slate-600 text-xs font-medium">
            <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Standard Express Delivery: <strong className="text-slate-900">30–60 mins</strong> or schedule next day.</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
