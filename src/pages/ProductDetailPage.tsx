import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/common/ProductCard';
import {
  Star,
  Heart,
  CheckCircle,
  Clock,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface ProductDetailPageProps {
  productSlug?: string;
  onNavigate: (page: string, param?: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productSlug, onNavigate }) => {
  const {
    products,
    cart,
    addToCart,
    updateQuantity,
    toggleWishlist,
    isInWishlist,
    setIsCartDrawerOpen,
    showToast,
  } = useApp();

  const product = products.find((p) => p.slug === productSlug) || products[0];

  const [selectedImage, setSelectedImage] = useState<string>(product.image);
  const [selectedSize, setSelectedSize] = useState<string>(product.size);
  const [selectedPrice, setSelectedPrice] = useState<number>(product.price);
  const [selectedMrp, setSelectedMrp] = useState<number>(product.mrp);
  const [activeTab, setActiveTab] = useState<'benefits' | 'howToUse' | 'ingredients' | 'specs'>('benefits');
  const pincodeCheck = '600017';


  // Sync state if product changes
  React.useEffect(() => {
    setSelectedImage(product.image);
    setSelectedSize(product.size);
    setSelectedPrice(product.price);
    setSelectedMrp(product.mrp);
  }, [product]);

  const cartItem = cart.find((item) => item.product.id === product.id);
  const isSaved = isInWishlist(product.id);
  const savings = Math.max(0, selectedMrp - selectedPrice);

  const relatedProducts = products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, 1, selectedSize);
    setIsCartDrawerOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
        <button onClick={() => onNavigate('home')} className="hover:text-emerald-700">Home</button>
        <span>/</span>
        <button onClick={() => onNavigate('products', product.categoryId)} className="hover:text-emerald-700">
          {product.categoryName}
        </button>
        <span>/</span>
        <span className="text-slate-900 line-clamp-1">{product.name}</span>
      </div>

      {/* Main Product PDP Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
        {/* Left: Gallery & Zoom */}
        <div className="space-y-4">
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80';
              }}
            />

            {product.badge && (
              <span className="absolute top-4 left-4 bg-slate-900 text-white font-extrabold text-xs px-3 py-1 rounded-full shadow-md">
                {product.badge}
              </span>
            )}
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md transition shadow-md ${
                isSaved ? 'bg-rose-50 text-rose-500' : 'bg-white/80 text-slate-400 hover:text-rose-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Thumbnails */}
          {product.gallery && product.gallery.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                    selectedImage === img ? 'border-emerald-600 scale-105 shadow-sm' : 'border-slate-200 opacity-70'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info & Purchase Controls */}
        <div className="space-y-6 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full font-bold text-xs">
              {product.categoryName}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              {product.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
              {product.description}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2 pt-1">
              <div className="flex items-center gap-1 bg-amber-100 text-amber-900 px-2.5 py-1 rounded-lg text-xs font-bold">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span>{product.rating}</span>
              </div>
              <span className="text-xs text-slate-500 font-semibold">({product.reviewCount} Verified Customer Reviews)</span>
            </div>
          </div>

          {/* Price & Variants */}
          <div className="p-4 bg-slate-50 rounded-2xl space-y-4 border border-slate-100">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-slate-900">₹{selectedPrice}</span>
              {selectedMrp > selectedPrice && (
                <span className="text-base text-slate-400 line-through font-medium">₹{selectedMrp}</span>
              )}
              {product.discountPercent > 0 && (
                <span className="px-2.5 py-0.5 bg-emerald-200 text-emerald-900 font-black text-xs rounded-full">
                  {product.discountPercent}% OFF
                </span>
              )}
              {savings > 0 && <span className="text-xs font-bold text-emerald-700">Save ₹{savings}</span>}
            </div>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Select Size Pack</label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <button
                      key={v.size}
                      onClick={() => {
                        setSelectedSize(v.size);
                        setSelectedPrice(v.price);
                        setSelectedMrp(v.mrp);
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                        selectedSize === v.size
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                          : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {v.size} - ₹{v.price}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Delivery Checker */}
          <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-100 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-900">
              <span className="flex items-center gap-1.5 text-emerald-800">
                <Clock className="w-4 h-4 text-emerald-600" />
                Delivery to {pincodeCheck}
              </span>
              <span className="text-emerald-700 font-extrabold">30-60 Mins Express</span>
            </div>
            <p className="text-[11px] text-slate-500">Order within next 20 mins for instant doorstep dispatch.</p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {cartItem ? (
              <div className="flex-1 flex items-center justify-between bg-emerald-700 text-white px-5 py-3.5 rounded-2xl shadow-md font-bold">
                <span className="text-sm">In Cart ({cartItem.quantity})</span>
                <div className="flex items-center gap-3">
                  <button onClick={() => updateQuantity(product.id, cartItem.quantity - 1)} className="p-1 hover:bg-emerald-800 rounded">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span>{cartItem.quantity}</span>
                  <button onClick={() => updateQuantity(product.id, cartItem.quantity + 1)} className="p-1 hover:bg-emerald-800 rounded">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => addToCart(product, 1, selectedSize)}
                className="flex-1 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-lg transition flex items-center justify-center gap-2 active:scale-95"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>
            )}

            <button
              onClick={handleBuyNow}
              className="flex-1 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-lg transition flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Buy Now Express</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Section: Key Benefits, How to Use, Ingredients, Specs */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex border-b border-slate-200 overflow-x-auto gap-4">
          {[
            { id: 'benefits', label: 'Key Benefits' },
            { id: 'howToUse', label: 'How to Use' },
            { id: 'ingredients', label: 'Ingredients & Safety' },
            { id: 'specs', label: 'Specifications' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 text-xs sm:text-sm font-extrabold transition border-b-2 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-emerald-600 text-emerald-700'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="pt-2 text-slate-700 text-xs sm:text-sm">
          {activeTab === 'benefits' && (
            <ul className="grid sm:grid-cols-2 gap-3">
              {product.keyBenefits.map((b, i) => (
                <li key={i} className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="font-medium text-slate-800">{b}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'howToUse' && (
            <ol className="space-y-3">
              {product.howToUse.map((step, i) => (
                <li key={i} className="flex items-start gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="font-medium text-slate-800">{step}</span>
                </li>
              ))}
            </ol>
          )}

          {activeTab === 'ingredients' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-slate-900 mb-2">Active Ingredients</h4>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ing, i) => (
                    <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-900 font-bold text-xs rounded-lg border border-emerald-200">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-amber-900">
                <h4 className="font-bold text-xs uppercase mb-1">Safety & Storage Information</h4>
                <p className="text-xs font-medium">{product.safetyInfo}</p>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key} className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="block text-[11px] text-slate-400 font-bold uppercase">{key}</span>
                  <span className="block text-xs font-extrabold text-slate-900 mt-0.5">{val}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Frequently Bought Together Combo Builder */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-950 text-white p-6 sm:p-8 rounded-3xl space-y-4">
        <span className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-xs rounded-full inline-flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> SMART COMBO
        </span>
        <h2 className="text-xl sm:text-2xl font-black">Frequently Bought Together</h2>
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
          <div className="flex items-center gap-3">
            <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-xl bg-white" />
            <span className="text-xl font-bold">+</span>
            <img src={products[3].image} alt="Cleaner" className="w-16 h-16 object-cover rounded-xl bg-white" />
            <div>
              <p className="text-xs font-bold text-white">{product.name} + Microfiber Cloth Pack</p>
              <p className="text-xs text-amber-300 font-extrabold">Bundle Price: ₹{product.price + 249 - 50} (Save ₹50)</p>
            </div>
          </div>
          <button
            onClick={() => {
              addToCart(product);
              addToCart(products[3]);
              showToast('Added smart bundle to cart!', 'success');
            }}
            className="px-5 py-2.5 bg-emerald-500 text-slate-950 font-extrabold text-xs rounded-xl hover:bg-emerald-400 transition"
          >
            Add 2-Item Bundle
          </button>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">Related Home Care Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                onSelect={(p) => onNavigate('product-detail', p.slug)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
