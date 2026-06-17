import React, { useState } from 'react';
import { Heart, ShoppingCart, GitCompare, Star, ChevronRight } from 'lucide-react';

export default function ProductCard({ product, onAddToCompare, compact = false }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const [selectedColor, setSelectedColor] = useState(0);
  const [added, setAdded] = useState(false);

  const handleCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (compact) {
    // Compact version shown inside chat messages (horizontal scroll row)
    return (
      <div className="flex-shrink-0 w-40 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div className="relative bg-gray-50 h-32">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <button
            onClick={() => setWishlisted(v => !v)}
            className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm"
          >
            <Heart size={13} className={wishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
          </button>
          {product.discount > 0 && (
            <span className="absolute top-2 left-2 bg-orange-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
              {product.discount}% OFF
            </span>
          )}
        </div>
        <div className="p-2">
          <p className="text-xs font-semibold text-gray-800 truncate">{product.name}</p>
          <p className="text-[10px] text-gray-400 truncate">{product.subcategory}</p>
          <div className="flex items-center gap-1 mt-1">
            <Star size={9} className="fill-yellow-400 text-yellow-400" />
            <span className="text-[10px] text-gray-500">{product.rating}</span>
          </div>
          <p className="text-xs font-bold text-gray-900 mt-1">₹{product.price.toLocaleString()}</p>
          <p className="text-[10px] text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</p>
        </div>
      </div>
    );
  }

  // Full card — shown in product detail / compare flow (matches Figma expanded card)
  return (
    <div className="bg-white rounded-3xl shadow-md overflow-hidden max-w-xs w-full border border-gray-100">
      {/* Image */}
      <div className="relative bg-gray-50 h-56 flex items-center justify-center">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        <button
          onClick={() => setWishlisted(v => !v)}
          className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md"
        >
          <Heart size={16} className={wishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
        </button>
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-gray-700 text-xs font-semibold px-3 py-1 rounded-full">Out of Stock</span>
          </div>
        )}
        {/* Carousel dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {[0,1,2,3].map(i => (
            <span key={i} className={`w-1.5 h-1.5 rounded-full ${i === 1 ? 'bg-gray-600' : 'bg-gray-300'}`} />
          ))}
        </div>
      </div>

      <div className="p-4">
        {/* Buttons */}
        <div className="flex gap-2 mb-3">
          <button
            onClick={handleCart}
            disabled={!product.inStock}
            className="flex-1 border border-gray-300 text-gray-700 text-sm font-medium py-2 rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {added ? '✓ Added' : 'Add to cart'}
          </button>
          {onAddToCompare && (
            <button
              onClick={() => onAddToCompare(product)}
              className="flex-1 bg-[#4B6EF5] text-white text-sm font-medium py-2 rounded-xl hover:bg-blue-600 transition-colors"
            >
              Add to compare
            </button>
          )}
        </div>

        {/* Name + rating */}
        <h3 className="font-bold text-lg text-gray-900">{product.name}</h3>
        <p className="text-sm text-gray-400">{product.subcategory}</p>

        {/* Price */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
          <span className="text-sm text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
          <span className="text-sm text-orange-500 font-semibold">({product.discount}% OFF)</span>
        </div>

        {/* Colors */}
        {product.colors?.length > 0 && (
          <div className="flex items-center gap-2 mt-3">
            {product.colors.map((c, i) => (
              <button
                key={i}
                onClick={() => setSelectedColor(i)}
                style={{ backgroundColor: c }}
                className={`w-5 h-5 rounded-full border-2 transition-all ${selectedColor === i ? 'border-gray-700 scale-110' : 'border-transparent'}`}
              />
            ))}
          </div>
        )}

        {/* Sizes */}
        {product.sizes?.length > 0 && (
          <div className="mt-3">
            <p className="text-sm font-semibold text-gray-700 mb-2">
              Size — <span className="font-normal text-gray-500">{selectedSize}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(s => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
                    selectedSize === s
                      ? 'bg-gray-900 text-white border-gray-900'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-gray-100">
          <Star size={13} className="fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
          <span className="text-xs text-gray-400">({(product.reviews / 1000).toFixed(1)}k reviews)</span>
          <button className="ml-auto text-[#4B6EF5] text-xs font-medium flex items-center gap-0.5 hover:underline">
            View Details <ChevronRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
