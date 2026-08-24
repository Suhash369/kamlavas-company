import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, MapPin, Clock, CreditCard, QrCode, CheckCircle2, ArrowRight, Truck } from 'lucide-react';

interface CheckoutPageProps {
  onNavigate: (page: string, param?: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigate }) => {
  const {
    cart,
    subtotal,
    deliveryFee,
    appliedCoupon,
    couponDiscount,
    grandTotal,
    selectedLocation,
    setSelectedLocation,
    user,
    createOrder,
  } = useApp();


  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [deliverySlot, setDeliverySlot] = useState<'express' | 'scheduled'>('express');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'COD'>('UPI');
  const [isProcessing, setIsProcessing] = useState(false);

  // Address inputs if user wants to edit
  const [flatNo, setFlatNo] = useState(selectedLocation ? selectedLocation.flatNo : 'Flat 402, Green Valley');
  const [area, setArea] = useState(selectedLocation ? selectedLocation.area : 'T. Nagar');
  const [pincode, setPincode] = useState(selectedLocation ? selectedLocation.pincode : '600017');

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-4">
        <h2 className="text-xl font-black text-slate-900">Your cart is empty</h2>
        <button onClick={() => onNavigate('products')} className="px-6 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl">
          Browse Products
        </button>
      </div>
    );
  }

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const newOrder = createOrder(
        paymentMethod === 'UPI'
          ? 'UPI (Google Pay)'
          : paymentMethod === 'Card'
          ? 'Credit Card'
          : 'Cash on Delivery'
      );
      setIsProcessing(false);
      onNavigate('order-confirmation', newOrder.id);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Step Indicator Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-around text-xs sm:text-sm font-extrabold">
        <button onClick={() => setStep(1)} className={`flex items-center gap-2 ${step >= 1 ? 'text-emerald-700' : 'text-slate-400'}`}>
          <span className={`w-7 h-7 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
            1
          </span>
          <span>Delivery Address</span>
        </button>
        <span className="text-slate-300">——</span>
        <button onClick={() => step >= 2 && setStep(2)} className={`flex items-center gap-2 ${step >= 2 ? 'text-emerald-700' : 'text-slate-400'}`}>
          <span className={`w-7 h-7 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
            2
          </span>
          <span>Delivery Slot</span>
        </button>
        <span className="text-slate-300">——</span>
        <button onClick={() => step >= 3 && setStep(3)} className={`flex items-center gap-2 ${step >= 3 ? 'text-emerald-700' : 'text-slate-400'}`}>
          <span className={`w-7 h-7 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
            3
          </span>
          <span>Payment</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Step Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* STEP 1: ADDRESS */}
          {step === 1 && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-emerald-600" />
                  <span>Select Delivery Address</span>
                </h2>
              </div>

              {/* Saved Address Cards */}
              {user && user.addresses.length > 0 && (
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Saved Addresses</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {user.addresses.map((addr) => (
                      <div
                        key={addr.id}
                        onClick={() => setSelectedLocation(addr)}
                        className={`cursor-pointer p-4 rounded-2xl border transition ${
                          selectedLocation.id === addr.id
                            ? 'border-emerald-600 bg-emerald-50/50 shadow-sm'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-slate-900 text-white">
                            {addr.label}
                          </span>
                          {selectedLocation.id === addr.id && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                        </div>
                        <p className="text-xs font-bold text-slate-900 mt-2">{addr.name}</p>
                        <p className="text-xs text-slate-600">{addr.flatNo}, {addr.area}</p>
                        <p className="text-[11px] text-slate-500">{addr.city}, {addr.pincode}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Manual Form */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-700 uppercase">Or Confirm Address Details</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Flat / House No.</label>
                    <input
                      type="text"
                      value={flatNo}
                      onChange={(e) => setFlatNo(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Area / Street / Landmark</label>
                    <input
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Pincode</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">City</label>
                    <input
                      type="text"
                      value="Chennai"
                      disabled
                      className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-500"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full py-3.5 bg-emerald-600 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-md hover:bg-emerald-700 transition flex items-center justify-center gap-2"
              >
                <span>Continue to Delivery Slot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* STEP 2: DELIVERY SLOT */}
          {step === 2 && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <Clock className="w-5 h-5 text-emerald-600" />
                <span>Choose Delivery Speed</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  onClick={() => setDeliverySlot('express')}
                  className={`cursor-pointer p-5 rounded-2xl border-2 transition space-y-2 ${
                    deliverySlot === 'express'
                      ? 'border-emerald-600 bg-emerald-50/60 shadow-md'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-black text-sm text-slate-900">⚡ Instant Express (30–60 Mins)</span>
                    {deliverySlot === 'express' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                  </div>
                  <p className="text-xs text-slate-500">Live order tracking. Dispatched immediately from nearest hub.</p>
                  <span className="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">RECOMMENDED</span>
                </div>

                <div
                  onClick={() => setDeliverySlot('scheduled')}
                  className={`cursor-pointer p-5 rounded-2xl border-2 transition space-y-2 ${
                    deliverySlot === 'scheduled'
                      ? 'border-emerald-600 bg-emerald-50/60 shadow-md'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-black text-sm text-slate-900">📅 Scheduled Tomorrow Morning</span>
                    {deliverySlot === 'scheduled' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                  </div>
                  <p className="text-xs text-slate-500">Tomorrow between 10:00 AM – 12:00 PM slot.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="w-1/3 py-3 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                >
                  ← Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="w-2/3 py-3.5 bg-emerald-600 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-md hover:bg-emerald-700 transition"
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PAYMENT */}
          {step === 3 && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <CreditCard className="w-5 h-5 text-emerald-600" />
                <span>Select Payment Method</span>
              </h2>

              <div className="space-y-3">
                <div
                  onClick={() => setPaymentMethod('UPI')}
                  className={`cursor-pointer p-4 rounded-2xl border transition flex items-center justify-between ${
                    paymentMethod === 'UPI' ? 'border-emerald-600 bg-emerald-50/60' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <QrCode className="w-6 h-6 text-emerald-600" />
                    <div>
                      <span className="font-bold text-sm text-slate-900">Instant UPI (GPay / PhonePe / Paytm)</span>
                      <p className="text-[11px] text-slate-500">Scan QR or enter UPI ID for 1-tap checkout</p>
                    </div>
                  </div>
                  {paymentMethod === 'UPI' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                </div>

                <div
                  onClick={() => setPaymentMethod('Card')}
                  className={`cursor-pointer p-4 rounded-2xl border transition flex items-center justify-between ${
                    paymentMethod === 'Card' ? 'border-emerald-600 bg-emerald-50/60' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-6 h-6 text-sky-600" />
                    <div>
                      <span className="font-bold text-sm text-slate-900">Credit / Debit Card</span>
                      <p className="text-[11px] text-slate-500">Visa, MasterCard, RuPay cards supported</p>
                    </div>
                  </div>
                  {paymentMethod === 'Card' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                </div>

                <div
                  onClick={() => setPaymentMethod('COD')}
                  className={`cursor-pointer p-4 rounded-2xl border transition flex items-center justify-between ${
                    paymentMethod === 'COD' ? 'border-emerald-600 bg-emerald-50/60' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Truck className="w-6 h-6 text-slate-700" />
                    <div>
                      <span className="font-bold text-sm text-slate-900">Cash / UPI on Delivery</span>
                      <p className="text-[11px] text-slate-500">Pay cash or scan QR when delivery partner arrives</p>
                    </div>
                  </div>
                  {paymentMethod === 'COD' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="w-1/3 py-3.5 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                >
                  ← Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="w-2/3 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-xl transition flex items-center justify-center gap-2 active:scale-98"
                >
                  {isProcessing ? (
                    <span>Processing Payment...</span>
                  ) : (
                    <>
                      <ShieldCheck className="w-5 h-5" />
                      <span>Confirm & Pay ₹{grandTotal}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Col: Order Summary Panel */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-md space-y-4 h-fit">
          <h3 className="font-black text-slate-900 text-base border-b border-slate-100 pb-3">Order Items ({cart.length})</h3>

          <div className="space-y-3 max-h-60 overflow-y-auto custom-scrollbar pr-1">
            {cart.map((item) => (
              <div key={item.product.id} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <img src={item.product.image} alt={item.product.name} className="w-10 h-10 object-cover rounded-lg bg-slate-100" />
                  <div>
                    <p className="font-bold text-slate-900 line-clamp-1">{item.product.name}</p>
                    <span className="text-[10px] text-slate-500 font-medium">Qty: {item.quantity}</span>
                  </div>
                </div>
                <span className="font-extrabold text-slate-900">₹{(item.selectedPrice || item.product.price) * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">₹{subtotal}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Coupon ({appliedCoupon?.code})</span>
                <span>-₹{couponDiscount}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="font-semibold text-slate-900">{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-black text-slate-900">
              <span>Payable Amount</span>
              <span className="text-emerald-700 text-base">₹{grandTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
