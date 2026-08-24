import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle, Truck, Package } from 'lucide-react';
import { motion } from 'framer-motion';


interface OrderConfirmationPageProps {
  orderId?: string;
  onNavigate: (page: string, param?: string) => void;
}

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({ orderId, onNavigate }) => {
  const { orders } = useApp();

  const targetOrder = orders.find((o) => o.id === orderId) || orders[0];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-8 text-center">
      {/* Animated Checkmark */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 15 }}
        className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xl"
      >
        <CheckCircle className="w-14 h-14 stroke-[2.5]" />
      </motion.div>

      <div className="space-y-2">
        <span className="px-3.5 py-1 bg-emerald-100 text-emerald-900 font-extrabold text-xs rounded-full uppercase tracking-wider">
          ORDER CONFIRMED
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Thank you for your order! 🎉
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Order Reference ID: <strong className="text-slate-900 font-black">#{targetOrder ? targetOrder.id : 'KML58291'}</strong>
        </p>
      </div>

      {/* Expected Delivery Card */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-950 text-white p-6 sm:p-8 rounded-3xl space-y-3 shadow-xl">
        <div className="flex justify-center items-center gap-2 text-xs font-bold text-emerald-300">
          <Truck className="w-4 h-4" />
          <span>ESTIMATED EXPRESS DELIVERY</span>
        </div>
        <p className="text-2xl sm:text-3xl font-black text-amber-300">
          {targetOrder ? targetOrder.estimatedDelivery : 'Today, 7:30 PM – 8:00 PM'}
        </p>
        <p className="text-xs text-slate-300">Our delivery partner will reach your door step shortly.</p>
      </div>

      {/* Order Item Preview */}
      {targetOrder && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm text-left space-y-4">
          <h3 className="font-extrabold text-slate-900 text-sm border-b border-slate-100 pb-2">
            Items Ordered ({targetOrder.items.length})
          </h3>
          <div className="space-y-3">
            {targetOrder.items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-xl bg-slate-100" />
                  <div>
                    <p className="font-bold text-slate-900">{item.name}</p>
                    <p className="text-slate-500">{item.size} × {item.quantity}</p>
                  </div>
                </div>
                <span className="font-black text-slate-900">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-between text-sm font-black text-slate-900">
            <span>Total Paid ({targetOrder.paymentMethod})</span>
            <span className="text-emerald-700">₹{targetOrder.totalAmount}</span>
          </div>
        </div>
      )}

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
        <button
          onClick={() => onNavigate('order-tracking', targetOrder ? targetOrder.id : 'KML58291')}
          className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
        >
          <Package className="w-4 h-4" />
          <span>Track Order Status Live</span>
        </button>

        <button
          onClick={() => onNavigate('home')}
          className="px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm rounded-2xl transition"
        >
          Continue Shopping Catalog
        </button>
      </div>
    </div>
  );
};
