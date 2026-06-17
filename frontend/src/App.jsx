import React, { useState, useEffect } from 'react';
import { Heart, ShoppingCart, Search, Star, ChevronRight, Sparkles } from 'lucide-react';
import ChatWidget from './components/ChatWidget';
import { productAPI } from './utils/api';

const NAV_LINKS = ['Men', 'Women', 'Kids', 'Sport', 'New Arrivals', 'Sale'];

function App() {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    productAPI.getAll().then(d => setProducts(d.products || [])).catch(() => {
      // fallback mock when backend not running
      setProducts([
        { id:'1', name:'Air Spain', subcategory:'Unisex Sneakers', price:4500, originalPrice:5500, discount:18, rating:4.2, reviews:1800, image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80', inStock:true, colors:['#1a1a1a','#f5c842','#3b82f6'], sizes:['6 UK','7 UK','9 UK','10 UK'] },
        { id:'2', name:'Cloud Runner X', subcategory:'Running Shoes', price:5999, originalPrice:7500, discount:20, rating:4.6, reviews:3200, image:'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80', inStock:true, colors:['#fff','#ef4444'], sizes:['7 UK','8 UK','9 UK'] },
        { id:'3', name:'UrbanStride Pro', subcategory:'Lifestyle Sneakers', price:3499, originalPrice:4200, discount:17, rating:4.4, reviews:920, image:'https://images.unsplash.com/photo-1556906781-9a412961a28c?w=400&q=80', inStock:true, colors:['#d1d5db','#1a1a1a'], sizes:['6 UK','7 UK','8 UK'] },
        { id:'4', name:'Blaze Trail 2.0', subcategory:'Trail Runners', price:6800, originalPrice:8500, discount:20, rating:4.7, reviews:540, image:'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&q=80', inStock:true, colors:['#92400e','#1a1a1a'], sizes:['7 UK','8 UK','9 UK'] },
        { id:'5', name:'SoftStep Luxe', subcategory:"Women's Sneakers", price:3999, originalPrice:4800, discount:17, rating:4.5, reviews:2100, image:'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&q=80', inStock:false, colors:['#fce7f3','#fff'], sizes:['4 UK','5 UK','6 UK'] },
        { id:'6', name:'BasketKing Elite', subcategory:'Basketball Shoes', price:7200, originalPrice:9000, discount:20, rating:4.8, reviews:780, image:'https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=400&q=80', inStock:true, colors:['#1a1a1a','#ef4444'], sizes:['8 UK','9 UK','10 UK'] },
      ]);
    });
  }, []);

  const toggleWishlist = id => setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#4B6EF5] rounded-full flex items-center justify-center">
                <span className="text-white font-black text-sm">O</span>
              </div>
              <span className="font-black text-xl text-gray-900 tracking-tight">Opura</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map(l => (
                <a key={l} href="#" className="text-sm text-gray-500 hover:text-gray-900 font-medium transition-colors">{l}</a>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-xl px-3 py-2 w-52">
              <Search size={15} className="text-gray-400" />
              <input placeholder="Search shoes..." className="bg-transparent text-sm outline-none text-gray-600 w-full placeholder:text-gray-400" />
            </div>
            <button className="relative p-2 hover:bg-gray-100 rounded-xl transition-colors">
              <Heart size={20} className="text-gray-600" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">{wishlist.length}</span>
              )}
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
              <ShoppingCart size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 flex items-center justify-between">
          <div className="max-w-lg">
            <span className="inline-flex items-center gap-1.5 bg-[#4B6EF5]/20 text-[#a5b4ff] text-xs font-semibold px-3 py-1.5 rounded-full mb-4 border border-[#4B6EF5]/30">
              <Sparkles size={12} /> AI-Powered Shopping
            </span>
            <h1 className="text-5xl font-black leading-tight mb-4">Step Into <br /><span className="text-[#4B6EF5]">Tomorrow.</span></h1>
            <p className="text-gray-400 text-base mb-6">Discover curated footwear powered by AI recommendations. Ask Opura anything.</p>
            <div className="flex gap-3">
              <button className="bg-[#4B6EF5] hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm">Shop Now</button>
              <button className="border border-white/20 hover:bg-white/10 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm">View Lookbook</button>
            </div>
          </div>
          <div className="hidden lg:block">
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=420&q=90" alt="Hero shoe" className="w-80 h-64 object-cover rounded-3xl shadow-2xl opacity-90" />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-gray-900">Featured Footwear</h2>
            <p className="text-gray-400 text-sm mt-0.5">Handpicked by Opura AI</p>
          </div>
          <a href="#" className="flex items-center gap-1 text-sm text-[#4B6EF5] font-semibold hover:underline">
            View all <ChevronRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map(p => (
            <div key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
              <div className="relative bg-gray-50 h-44 overflow-hidden">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <button onClick={() => toggleWishlist(p.id)} className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart size={14} className={wishlist.includes(p.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
                </button>
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  {p.discount > 0 && <span className="bg-orange-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">{p.discount}% OFF</span>}
                  {!p.inStock && <span className="bg-gray-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">Sold Out</span>}
                </div>
              </div>
              <div className="p-3">
                <p className="text-xs text-gray-400">{p.subcategory}</p>
                <p className="font-semibold text-gray-900 text-sm mt-0.5 truncate">{p.name}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star size={10} className="fill-yellow-400 text-yellow-400" />
                  <span className="text-xs text-gray-500">{p.rating} ({(p.reviews/1000).toFixed(1)}k)</span>
                </div>
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="text-sm font-bold text-gray-900">₹{p.price.toLocaleString()}</span>
                  <span className="text-xs text-gray-400 line-through">₹{p.originalPrice.toLocaleString()}</span>
                </div>
                <button className="mt-2.5 w-full bg-gray-900 hover:bg-[#4B6EF5] text-white text-xs font-semibold py-2 rounded-lg transition-colors disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed" disabled={!p.inStock}>
                  {p.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 mt-8">
        <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#4B6EF5] rounded-full flex items-center justify-center">
              <span className="text-white font-black text-xs">O</span>
            </div>
            <span className="font-bold text-white">Opura</span>
          </div>
          <p>© 2025 Opura AI Shopping. Built for BotMakers Assignment.</p>
          <p className="text-xs">Powered by Claude AI</p>
        </div>
      </footer>

      {/* Floating AI Chat Widget */}
      <ChatWidget />
    </div>
  );
}

export default App;
