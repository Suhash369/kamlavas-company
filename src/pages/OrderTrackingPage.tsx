import React from 'react';
import { useApp } from '../context/AppContext';
import { Truck, CheckCircle2, Phone, ArrowLeft } from 'lucide-react';


interface OrderTrackingPageProps {
  orderId?: string;
  onNavigate: (page: string, param?: string) => void;
}

export const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({ orderId, onNavigate }) => {
  const { orders } = useApp();

  const order = orders.find((o) => o.id === orderId) || orders[0];

  if (!order) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center">
        <h2 className="text-xl font-black text-slate-900">Order not found</h2>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onNavigate('account', 'orders')}
          className="text-xs font-bold text-slate-500 hover:text-slate-900 flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Orders</span>
        </button>
        <span className="text-xs font-extrabold px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full">
          Live Tracking #{order.id}
        </span>
      </div>

      {/* Main Status Header */}
      <div className="bg-gradient-to-r from-slate-900 to-emerald-950 text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Current Status</span>
            <h1 className="text-2xl sm:text-3xl font-black">{order.status}</h1>
            <p className="text-xs text-slate-300 mt-1">Estimated Arrival: {order.estimatedDelivery}</p>
          </div>
          <div className="p-3 bg-emerald-500 text-slate-950 rounded-2xl font-black text-xs flex items-center gap-2">
            <Truck className="w-5 h-5 animate-pulse" />
            <span>Out for Delivery</span>
          </div>
        </div>
      </div>

      {/* Tracking Steps Timeline */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <h3 className="font-extrabold text-slate-900 text-base">Delivery Progress</h3>

        <div className="relative pl-6 space-y-8 before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {order.trackingSteps.map((step, idx) => (
            <div key={idx} className="relative flex items-start gap-4">
              <div
                className={`absolute -left-6 top-0 w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shadow-sm ${
                  step.completed
                    ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                {step.completed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
              </div>
              <div className="pl-4">
                <h4 className={`text-sm font-extrabold ${step.completed ? 'text-slate-900' : 'text-slate-400'}`}>
                  {step.title}
                </h4>
                {step.timestamp && <p className="text-xs text-slate-500 font-medium">{step.timestamp}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Delivery Driver Info */}
      <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
            alt="Rider"
            className="w-14 h-14 rounded-full object-cover border-2 border-emerald-500"
          />
          <div>
            <h4 className="font-extrabold text-slate-900 text-sm">Ramesh Kumar (Kamlavas Delivery Partner)</h4>
            <p className="text-xs text-emerald-800 font-medium">📍 1.2 km away • Delivery on Honda Activa</p>
          </div>
        </div>

        <button
          onClick={() => alert('Connecting to delivery partner Ramesh Kumar...')}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl transition flex items-center gap-2"
        >
          <Phone className="w-4 h-4 text-emerald-400" />
          <span>Call Rider</span>
        </button>
      </div>
    </div>
  );
};
