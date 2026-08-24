import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/common/ProductCard';
import { User as UserIcon, Package, Heart, MapPin, LogOut } from 'lucide-react';


interface AccountPageProps {
  initialTab?: string;
  onNavigate: (page: string, param?: string) => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({ initialTab = 'orders', onNavigate }) => {
  const { user, logout, orders, wishlistIds, products, addToCart, setIsCartDrawerOpen } = useApp();
  const [activeTab, setActiveTab] = useState<string>(initialTab);

  if (!user) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <h2 className="text-2xl font-black text-slate-900">Sign in to view your account</h2>
        <button
          onClick={() => onNavigate('home')}
          className="px-6 py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md"
        >
          Return to Home
        </button>
      </div>
    );
  }

  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Account Profile Header */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-teal-950 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <img
            src={user.avatarUrl || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'}
            alt={user.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-400"
          />
          <div>
            <h1 className="text-2xl font-black">{user.name}</h1>
            <p className="text-xs text-slate-300">{user.email} • {user.phone}</p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-amber-400 text-slate-950 font-black text-[11px] rounded-full mt-1">
              ✨ Kamlavas Club ({user.kamlavasPoints} pts)
            </div>
          </div>
        </div>

        <button
          onClick={logout}
          className="px-4 py-2 bg-white/10 hover:bg-rose-600/80 text-white text-xs font-bold rounded-xl backdrop-blur-md transition flex items-center gap-1.5"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Main Tabbed Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Nav */}
        <div className="space-y-1 bg-white p-3 rounded-3xl border border-slate-200/80 shadow-xs h-fit">
          {[
            { id: 'orders', label: 'My Orders', icon: Package },
            { id: 'wishlist', label: 'My Wishlist', icon: Heart, count: wishlistIds.length },
            { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
            { id: 'profile', label: 'Account Details', icon: UserIcon },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-extrabold transition ${
                  isActive ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </div>
                {tab.count !== undefined && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${isActive ? 'bg-white text-emerald-900' : 'bg-slate-200 text-slate-700'}`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="lg:col-span-3">
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h2 className="text-xl font-black text-slate-900">Order History ({orders.length})</h2>
              {orders.map((order) => (
                <div key={order.id} className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-xs font-black text-slate-900">Order #{order.id}</span>
                      <p className="text-[11px] text-slate-500 font-medium">{order.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-extrabold px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full">
                        {order.status}
                      </span>
                      <button
                        onClick={() => onNavigate('order-tracking', order.id)}
                        className="text-xs font-bold text-emerald-700 hover:underline"
                      >
                        Track Order →
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2">
                          <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg bg-slate-100" />
                          <div>
                            <p className="font-bold text-slate-900 line-clamp-1">{item.name}</p>
                            <span className="text-slate-500">{item.size} × {item.quantity}</span>
                          </div>
                        </div>
                        <span className="font-black text-slate-900">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-500">Paid via {order.paymentMethod}</span>
                    <div className="flex items-center gap-3">
                      <span className="font-black text-slate-900 text-sm">Total: ₹{order.totalAmount}</span>
                      <button
                        onClick={() => {
                          order.items.forEach((it) => {
                            const p = products.find((prod) => prod.id === it.productId);
                            if (p) addToCart(p, it.quantity);
                          });
                          setIsCartDrawerOpen(true);
                        }}
                        className="px-3 py-1.5 bg-slate-900 text-white font-bold text-xs rounded-xl"
                      >
                        Reorder All
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="space-y-4">
              <h2 className="text-xl font-black text-slate-900">Saved Wishlist ({wishlistProducts.length})</h2>
              {wishlistProducts.length === 0 ? (
                <div className="bg-white p-8 rounded-3xl text-center border border-slate-200">
                  <p className="text-xs text-slate-500">No saved items in wishlist.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {wishlistProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelect={(p) => onNavigate('product-detail', p.slug)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <h2 className="text-xl font-black text-slate-900">Saved Delivery Addresses</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user.addresses.map((addr) => (
                  <div key={addr.id} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
                    <span className="text-xs font-extrabold bg-slate-900 text-white px-2 py-0.5 rounded">
                      {addr.label}
                    </span>
                    <p className="font-extrabold text-sm text-slate-900 mt-1">{addr.name}</p>
                    <p className="text-xs text-slate-600">{addr.flatNo}, {addr.area}</p>
                    <p className="text-xs text-slate-500">{addr.city}, {addr.state} - {addr.pincode}</p>
                    <p className="text-xs text-slate-500 font-medium">📞 {addr.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4 max-w-md">
              <h2 className="text-xl font-black text-slate-900">Account Details</h2>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-500 font-bold mb-1">Full Name</label>
                  <input type="text" value={user.name} disabled className="w-full p-2.5 bg-slate-100 rounded-xl font-bold text-slate-800" />
                </div>
                <div>
                  <label className="block text-slate-500 font-bold mb-1">Email Address</label>
                  <input type="email" value={user.email} disabled className="w-full p-2.5 bg-slate-100 rounded-xl font-bold text-slate-800" />
                </div>
                <div>
                  <label className="block text-slate-500 font-bold mb-1">Mobile Number</label>
                  <input type="text" value={user.phone} disabled className="w-full p-2.5 bg-slate-100 rounded-xl font-bold text-slate-800" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
