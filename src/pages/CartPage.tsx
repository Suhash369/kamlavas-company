import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Truck, Sparkles } from 'lucide-react';


interface CartPageProps {
  onNavigate: (page: string, param?: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onNavigate }) => {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    subtotal,
    totalSavings,
    deliveryFee,
    appliedCoupon,
    couponDiscount,
    grandTotal,
    applyCoupon,
    removeCoupon,
    clearCart,
  } = useApp();


  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState('');

  const freeShippingLimit = 399;
  const amountNeeded = Math.max(0, freeShippingLimit - subtotal);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponMsg('');
    const res = applyCoupon(couponInput);
    if (!res.success) {
      setCouponMsg(res.message);
    } else {
      setCouponInput('');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mx-auto">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h1 className="text-2xl font-black text-slate-900">Your Cart is Empty</h1>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          Your cart is waiting for some fresh picks to make your home effortessly clean.
        </p>
        <button
          onClick={() => onNavigate('products')}
          className="px-6 py-3 bg-emerald-600 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-md hover:bg-emerald-700 transition"
        >
          Start Shopping Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex justify-between items-center border-b border-slate-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Shopping Cart ({cart.length})</h1>
        <button onClick={clearCart} className="text-xs font-bold text-slate-400 hover:text-rose-600 transition">
          Clear Entire Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Cart Item List */}
        <div className="lg:col-span-2 space-y-4">
          {amountNeeded > 0 ? (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-center gap-3 text-amber-900 text-xs font-bold">
              <Truck className="w-5 h-5 text-amber-600 shrink-0" />
              <span>Add ₹{amountNeeded} more of products to unlock <strong>FREE Express 30-Min Delivery</strong>!</span>
            </div>
          ) : (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-900 text-xs font-bold">
              <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>🎉 Congratulations! You unlocked FREE Express 30-Min Delivery.</span>
            </div>
          )}

          <div className="space-y-3">
            {cart.map((item) => {
              const itemPrice = item.selectedPrice || item.product.price;
              return (
                <div
                  key={item.product.id}
                  className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row gap-4 items-center justify-between"
                >
                  <div className="flex gap-3.5 items-center w-full sm:w-auto">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-2xl bg-slate-100 shrink-0"
                    />
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm sm:text-base line-clamp-1">{item.product.name}</h3>
                      <p className="text-xs text-slate-500 font-medium">{item.selectedSize || item.product.size}</p>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="font-black text-slate-900 text-base">₹{itemPrice * item.quantity}</span>
                        <span className="text-xs text-slate-400 font-normal">(₹{itemPrice} each)</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-0 border-slate-100">
                    <div className="flex items-center bg-slate-100 rounded-xl text-slate-800 font-bold text-xs">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="px-3 py-2 hover:bg-slate-200 rounded-l-xl transition"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 font-extrabold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="px-3 py-2 hover:bg-slate-200 rounded-r-xl transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 transition rounded-lg"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Col: Bill Breakdown */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-md space-y-6 h-fit">
          <h2 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">Bill Summary</h2>

          {/* Coupon */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 uppercase">Apply Promo Code</label>
            {appliedCoupon ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <span className="font-extrabold text-emerald-950">{appliedCoupon.code}</span>
                  <p className="text-[10px] text-emerald-700">{appliedCoupon.description}</p>
                </div>
                <button onClick={removeCoupon} className="font-bold text-rose-600 hover:underline">Remove</button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="KAMLAVAS10"
                  className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold uppercase"
                />
                <button type="submit" className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl">Apply</button>
              </form>
            )}
            {couponMsg && <p className="text-xs text-rose-600">{couponMsg}</p>}
          </div>

          {/* Detailed Calculations */}
          <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
            <div className="flex justify-between">
              <span>Item Subtotal</span>
              <span className="font-semibold text-slate-900">₹{subtotal}</span>
            </div>
            {totalSavings > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Product Discounts</span>
                <span>-₹{totalSavings}</span>
              </div>
            )}
            {appliedCoupon && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Coupon ({appliedCoupon.code})</span>
                <span>-₹{couponDiscount}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Express 30-Min Delivery</span>
              <span className="font-semibold text-slate-900">
                {deliveryFee === 0 ? <strong className="text-emerald-600">FREE</strong> : `₹${deliveryFee}`}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-slate-200 text-sm font-extrabold text-slate-900">
              <span>Grand Total</span>
              <span className="text-lg text-emerald-700">₹{grandTotal}</span>
            </div>
          </div>

          <button
            onClick={() => onNavigate('checkout')}
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-2xl shadow-xl transition flex items-center justify-center gap-2 active:scale-98"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
