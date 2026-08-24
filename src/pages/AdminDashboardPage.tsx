import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Product, OrderStatus, Coupon } from '../types';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  TrendingUp,
  AlertTriangle,
  Plus,
  Trash2,
  Tag,
  ArrowUpRight,
} from 'lucide-react';

interface AdminDashboardPageProps {
  onNavigate: (page: string, param?: string) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onNavigate }) => {
  const {
    products,
    addProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    coupons,
    addCoupon,
    categories,
    showToast,
  } = useApp();


  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'coupons'>('overview');
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isAddCouponOpen, setIsAddCouponOpen] = useState(false);

  // New Product Form State
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<any>('floor-care');
  const [newProdPrice, setNewProdPrice] = useState(149);
  const [newProdMrp, setNewProdMrp] = useState(199);
  const [newProdStock, setNewProdStock] = useState(100);
  const [newProdDesc, setNewProdDesc] = useState('');

  // New Coupon Form State
  const [newCode, setNewCode] = useState('');
  const [newDiscVal, setNewDiscVal] = useState(10);
  const [newMinOrder, setNewMinOrder] = useState(299);
  const [newCouponDesc, setNewCouponDesc] = useState('');

  // Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0) + 128450;
  const totalOrdersCount = orders.length + 342;
  const aov = Math.round(totalRevenue / totalOrdersCount);
  const lowStockProducts = products.filter((p) => p.stockCount < 70);

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) {
      showToast('Product name is required', 'warning');
      return;
    }
    const catObj = categories.find((c) => c.id === newProdCategory);
    const newProduct: Product = {
      id: `kml-prod-${Date.now()}`,
      name: newProdName,
      slug: newProdName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      categoryId: newProdCategory,
      categoryName: catObj ? catObj.name : 'Floor Care',
      shortDescription: newProdDesc || 'High quality home care formulation.',
      description: newProdDesc || 'Premium home care product designed for everyday cleanliness.',
      mrp: newProdMrp,
      price: newProdPrice,
      discountPercent: Math.round(((newProdMrp - newProdPrice) / newProdMrp) * 100),
      rating: 4.8,
      reviewCount: 1,
      size: '1 L',
      inStock: newProdStock > 0,
      stockCount: newProdStock,
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80',
      gallery: ['https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80'],
      keyBenefits: ['Deep cleansing action', 'Fresh aroma'],
      howToUse: ['Apply to surface and wipe clean.'],
      ingredients: ['Aqua', 'Surfactants'],
      safetyInfo: 'Keep away from eyes.',
      specs: { Volume: '1 L' },
    };

    addProduct(newProduct);
    setIsAddProductOpen(false);
    setNewProdName('');
    setNewProdDesc('');
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim()) return;
    const newC: Coupon = {
      code: newCode.trim().toUpperCase(),
      discountType: 'percentage',
      discountValue: newDiscVal,
      minOrderValue: newMinOrder,
      description: newCouponDesc || `${newDiscVal}% OFF on orders above ₹${newMinOrder}`,
      expiresAt: '2026-12-31',
    };
    addCoupon(newC);
    setIsAddCouponOpen(false);
    setNewCode('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-500 text-slate-950 rounded-2xl">
            <LayoutDashboard className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-black">KAMLAVAS Admin Portal</h1>
              <span className="bg-emerald-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-full">LIVE</span>
            </div>
            <p className="text-xs text-slate-400">Operations, product catalog, orders & analytics control panel</p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('home')}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl transition"
        >
          View Live Storefront →
        </button>
      </div>

      {/* Admin Nav Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-3 overflow-x-auto">
        {[
          { id: 'overview', label: 'Analytics & Metrics', icon: TrendingUp },
          { id: 'products', label: `Products (${products.length})`, icon: Package },
          { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingBag },
          { id: 'coupons', label: `Coupons (${coupons.length})`, icon: Tag },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition flex items-center gap-2 whitespace-nowrap ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Key Metric Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Total Sales Revenue</span>
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-black text-slate-900">₹{totalRevenue.toLocaleString()}</span>
                <span className="text-xs text-emerald-600 font-bold flex items-center gap-0.5">
                  <ArrowUpRight className="w-3.5 h-3.5" /> +18.4%
                </span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Total Orders</span>
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-black text-slate-900">{totalOrdersCount}</span>
                <span className="text-xs text-emerald-600 font-bold flex items-center gap-0.5">
                  <ArrowUpRight className="w-3.5 h-3.5" /> +12%
                </span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Average Order Value</span>
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-black text-slate-900">₹{aov}</span>
                <span className="text-xs text-emerald-600 font-bold">Stable</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Quick-Commerce Speed</span>
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-black text-emerald-700">28.4 Mins</span>
                <span className="text-xs text-slate-500 font-bold">Avg SLA</span>
              </div>
            </div>
          </div>

          {/* Low Stock Warning Alert */}
          {lowStockProducts.length > 0 && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-3xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
                <div>
                  <h4 className="font-extrabold text-amber-950 text-sm">Low Stock Inventory Warning</h4>
                  <p className="text-xs text-amber-800">
                    {lowStockProducts.length} product(s) are running low in fulfillment centers.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('products')}
                className="px-4 py-2 bg-amber-600 text-white font-bold text-xs rounded-xl"
              >
                Manage Stock
              </button>
            </div>
          )}
        </div>
      )}

      {/* PRODUCTS TAB */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black text-slate-900">Product Inventory Catalog</h2>
            <button
              onClick={() => setIsAddProductOpen(true)}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </button>
          </div>

          {/* Add Product Modal */}
          {isAddProductOpen && (
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4">
              <h3 className="font-black text-slate-900 text-base">Add Product to Store</h3>
              <form onSubmit={handleCreateProduct} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Product Name</label>
                  <input
                    type="text"
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    placeholder="e.g. Kamlavas Herbal Mop Gel"
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value as any)}
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Selling Price (₹)</label>
                  <input
                    type="number"
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(Number(e.target.value))}
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">MRP (₹)</label>
                  <input
                    type="number"
                    value={newProdMrp}
                    onChange={(e) => setNewProdMrp(Number(e.target.value))}
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(Number(e.target.value))}
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Short Description</label>
                  <input
                    type="text"
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    placeholder="Short formulation highlight"
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                  />
                </div>

                <div className="sm:col-span-2 flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddProductOpen(false)}
                    className="w-1/3 py-2.5 border border-slate-200 font-bold text-xs rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 py-2.5 bg-emerald-600 text-white font-extrabold text-xs rounded-xl shadow-md"
                  >
                    Save Product
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Product Table */}
          <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                  <tr>
                    <th className="p-3.5">Product</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Price / MRP</th>
                    <th className="p-3.5">Stock</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-semibold text-slate-800">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="p-3.5 flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-lg bg-slate-100" />
                        <div>
                          <p className="font-bold text-slate-900 line-clamp-1">{p.name}</p>
                          <span className="text-[10px] text-slate-400">{p.size}</span>
                        </div>
                      </td>
                      <td className="p-3.5 text-slate-600">{p.categoryName}</td>
                      <td className="p-3.5">
                        <span className="font-extrabold text-slate-900">₹{p.price}</span>{' '}
                        <span className="text-[10px] text-slate-400 line-through">₹{p.mrp}</span>
                      </td>
                      <td className="p-3.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          p.stockCount < 70 ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'
                        }`}>
                          {p.stockCount} units
                        </span>
                      </td>
                      <td className="p-3.5 text-right space-x-2">
                        <button
                          onClick={() => deleteProduct(p.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 transition"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ORDERS TAB */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <h2 className="text-xl font-black text-slate-900">Live Customer Orders</h2>
          <div className="space-y-4">
            {orders.map((o) => (
              <div key={o.id} className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <div>
                    <span className="font-black text-slate-900 text-sm">Order #{o.id}</span>
                    <span className="text-xs text-slate-400 ml-2">Placed: {o.date}</span>
                  </div>

                  {/* Status Dropdown Controller */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500 font-bold">Update Status:</span>
                    <select
                      value={o.status}
                      onChange={(e) => updateOrderStatus(o.id, e.target.value as OrderStatus)}
                      className="bg-slate-100 border border-slate-200 rounded-xl px-3 py-1 text-xs font-bold text-slate-900"
                    >
                      <option value="Order Confirmed">Order Confirmed</option>
                      <option value="Packed">Packed</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </div>
                </div>

                <div className="text-xs text-slate-600">
                  <p><strong>Customer:</strong> {o.deliveryAddress.name} ({o.deliveryAddress.phone})</p>
                  <p><strong>Address:</strong> {o.deliveryAddress.flatNo}, {o.deliveryAddress.area}, {o.deliveryAddress.city} - {o.deliveryAddress.pincode}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* COUPONS TAB */}
      {activeTab === 'coupons' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black text-slate-900">Active Coupons</h2>
            <button
              onClick={() => setIsAddCouponOpen(true)}
              className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl"
            >
              + Add Coupon Code
            </button>
          </div>

          {isAddCouponOpen && (
            <form onSubmit={handleCreateCoupon} className="bg-slate-50 p-5 rounded-3xl border border-slate-200 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="CODE (e.g. FESTIVE20)"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  className="p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold uppercase"
                />
                <input
                  type="number"
                  placeholder="Discount %"
                  value={newDiscVal}
                  onChange={(e) => setNewDiscVal(Number(e.target.value))}
                  className="p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold"
                />
                <input
                  type="number"
                  placeholder="Min Order Value (₹)"
                  value={newMinOrder}
                  onChange={(e) => setNewMinOrder(Number(e.target.value))}
                  className="p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>
              <input
                type="text"
                placeholder="Coupon Description (e.g. 10% OFF on order above ₹299)"
                value={newCouponDesc}
                onChange={(e) => setNewCouponDesc(e.target.value)}
                className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold"
              />
              <button type="submit" className="px-5 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl">
                Create Coupon
              </button>
            </form>
          )}


          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {coupons.map((c) => (
              <div key={c.code} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="font-black text-emerald-700 text-base">{c.code}</span>
                <p className="text-xs text-slate-500">{c.description}</p>
                <p className="text-[10px] text-slate-400 font-medium">Min Order: ₹{c.minOrderValue}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
