import React, { useState, useEffect } from 'react';
import { Plus, X, ChevronDown, ThumbsUp, ThumbsDown, Share2 } from 'lucide-react';
import { productAPI } from '../utils/api';

const CATEGORIES = ['Footwear', 'Running Shoes', 'Sneakers', 'Basketball Shoes', 'Trail Runners'];

export default function CompareProducts({ initialProducts = [], onClose }) {
  const [allProducts, setAllProducts] = useState([]);
  const [slots, setSlots] = useState([null, null, null]);
  const [category, setCategory] = useState('');
  const [compared, setCompared] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  useEffect(() => {
    productAPI.getAll().then(d => setAllProducts(d.products || []));
  }, []);

  useEffect(() => {
    if (initialProducts.length) {
      setSlots(prev => {
        const next = [...prev];
        initialProducts.slice(0, 3).forEach((p, i) => { next[i] = p; });
        return next;
      });
    }
  }, [initialProducts]);

  const selectProduct = (slotIdx, productId) => {
    const product = allProducts.find(p => p.id === productId);
    setSlots(prev => { const n = [...prev]; n[slotIdx] = product || null; return n; });
    setCompared(false);
  };

  const clearSlot = (i) => {
    setSlots(prev => { const n = [...prev]; n[i] = null; return n; });
    setCompared(false);
  };

  const filteredProducts = category
    ? allProducts.filter(p => p.category === category || p.subcategory.includes(category))
    : allProducts;

  const filledSlots = slots.filter(Boolean);
  const COMPARE_ROWS = ['price', 'rating', 'discount', 'Material', 'Sole', 'Closure', 'Occasion', 'Weight'];

  const getCellValue = (product, key) => {
    if (!product) return '—';
    if (key === 'price') return `₹${product.price.toLocaleString()}`;
    if (key === 'rating') return `${product.rating} ⭐`;
    if (key === 'discount') return `${product.discount}% OFF`;
    return product.features?.[key] || '—';
  };

  return (
    <div className="bg-white rounded-2xl p-6 max-w-2xl w-full mx-auto shadow-xl">
      {/* Header */}
      <div className="flex items-start justify-between mb-1">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Compare Products</h2>
          <p className="text-sm text-gray-400 mt-0.5">Easily compare features, prices, and ratings.</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Category dropdown */}
          <div className="relative">
            <button
              onClick={() => setCatOpen(v => !v)}
              className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              {category || 'Choose Category'} <ChevronDown size={14} />
            </button>
            {catOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg z-10 min-w-[160px]">
                <button onClick={() => { setCategory(''); setCatOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-500 hover:bg-gray-50">All</button>
                {CATEGORIES.map(c => (
                  <button key={c} onClick={() => { setCategory(c); setCatOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">{c}</button>
                ))}
              </div>
            )}
          </div>
          {onClose && (
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Product Slots */}
      <div className="grid grid-cols-3 gap-3 mt-5">
        {slots.map((product, i) => (
          <div key={i} className="border-2 border-dashed border-gray-200 rounded-xl p-3 flex flex-col items-center min-h-[140px]">
            {product ? (
              <>
                <div className="relative w-full">
                  <img src={product.image} alt={product.name} className="w-full h-24 object-cover rounded-lg bg-gray-50" />
                  <button onClick={() => clearSlot(i)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600">
                    <X size={10} />
                  </button>
                </div>
                <p className="text-xs font-semibold text-gray-800 text-center mt-2 truncate w-full">{product.name}</p>
                <p className="text-xs text-[#4B6EF5] font-bold">₹{product.price.toLocaleString()}</p>
              </>
            ) : (
              <>
                <div className="flex-1 flex flex-col items-center justify-center">
                  <div className="w-10 h-10 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center mb-2">
                    <Plus size={18} className="text-gray-300" />
                  </div>
                  <p className="text-xs text-gray-400">Add Product</p>
                </div>
              </>
            )}
            {/* Select dropdown */}
            <select
              value={product?.id || ''}
              onChange={e => selectProduct(i, e.target.value)}
              className="mt-2 w-full text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-600 bg-white focus:outline-none focus:border-blue-400 cursor-pointer"
            >
              <option value="">Select Product</option>
              {filteredProducts.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {/* Compare Button */}
      <button
        onClick={() => setCompared(true)}
        disabled={filledSlots.length < 2}
        className="w-full mt-4 bg-gray-100 hover:bg-[#4B6EF5] hover:text-white text-gray-700 font-semibold py-2.5 rounded-xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed text-sm"
      >
        Compare
      </button>

      {/* Comparison Table */}
      {compared && filledSlots.length >= 2 && (
        <div className="mt-5 border border-gray-100 rounded-xl overflow-hidden animate-slide-up">
          <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-100">
            <p className="text-sm font-semibold text-gray-700">Detailed Comparison</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left px-4 py-2 text-xs font-semibold text-gray-500 w-28">Feature</th>
                  {slots.map((p, i) => p && (
                    <th key={i} className="px-4 py-2 text-xs font-semibold text-[#4B6EF5] text-center">{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row, ri) => (
                  <tr key={row} className={ri % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                    <td className="px-4 py-2 text-xs text-gray-500 capitalize font-medium">{row}</td>
                    {slots.map((p, i) => p && (
                      <td key={i} className="px-4 py-2 text-xs text-gray-700 text-center font-medium">
                        {getCellValue(p, row)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Action row */}
          <div className="flex justify-end gap-3 px-4 py-3 border-t border-gray-100 bg-gray-50">
            <button className="text-gray-400 hover:text-green-500 transition-colors"><ThumbsUp size={16} /></button>
            <button className="text-gray-400 hover:text-red-500 transition-colors"><ThumbsDown size={16} /></button>
            <button className="text-gray-400 hover:text-blue-500 transition-colors"><Share2 size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
