import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/common/ProductCard';
import { Search, X } from 'lucide-react';


interface SearchPageProps {
  initialQuery?: string;
  onNavigate: (page: string, param?: string) => void;
}

export const SearchPage: React.FC<SearchPageProps> = ({ initialQuery = '', onNavigate }) => {
  const { products, categories } = useApp();
  const [query, setQuery] = useState(initialQuery);

  const searchResults = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.categoryName.toLowerCase().includes(query.toLowerCase()) ||
          p.shortDescription.toLowerCase().includes(query.toLowerCase()) ||
          p.keyBenefits.some((b) => b.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Search Header Bar */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-md space-y-4 max-w-3xl mx-auto text-center">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">What does your home need?</h1>
        
        <form onSubmit={(e) => e.preventDefault()} className="relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search floor cleaner, kitchen degreaser, dish wash, fabric softener..."
            className="w-full pl-12 pr-12 py-3.5 bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-2xl text-sm sm:text-base font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </form>

        {/* Popular Tags */}
        <div className="flex flex-wrap gap-2 justify-center pt-2">
          {['Floor Cleaner', 'Kitchen Degreaser', 'Dish Wash', 'Fabric Softener', 'Glass Cleaner', 'Disinfectant'].map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-3 py-1 bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-900 font-extrabold text-xs rounded-full transition"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Results Header */}
      {query.trim() && (
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-900">
            Search Results for &quot;{query}&quot; ({searchResults.length})
          </h2>
        </div>
      )}

      {/* Results Grid / Empty State */}
      {query.trim() ? (
        searchResults.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center space-y-4 border border-slate-200 max-w-lg mx-auto">
            <p className="text-4xl">🧹</p>
            <h3 className="text-xl font-black text-slate-900">We couldn&apos;t find that product</h3>
            <p className="text-xs text-slate-500">
              Try searching for general terms like &quot;cleaner&quot;, &quot;detergent&quot;, or explore our main categories.
            </p>
            <button
              onClick={() => setQuery('')}
              className="px-6 py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md"
            >
              Clear Search Query
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {searchResults.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(p) => onNavigate('product-detail', p.slug)}
              />
            ))}
          </div>
        )
      ) : (
        <div className="space-y-6">
          <h3 className="text-lg font-black text-slate-900">Explore Top Categories</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                onClick={() => onNavigate('products', cat.id)}
                className="cursor-pointer bg-white p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 transition text-center space-y-2 group"
              >
                <img src={cat.image} alt={cat.name} className="w-16 h-16 object-cover rounded-xl mx-auto group-hover:scale-105 transition" />
                <h4 className="font-extrabold text-xs text-slate-900 group-hover:text-emerald-700">{cat.name}</h4>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
