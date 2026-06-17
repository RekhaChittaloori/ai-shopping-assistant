import React from 'react';
import ProductCard from './ProductCard';

// Opura logo icon (blue circular arrow matching Figma)
const OpuraIcon = () => (
  <div className="w-8 h-8 rounded-full bg-[#4B6EF5] flex items-center justify-center flex-shrink-0 shadow-sm">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M12 4V2M12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12C20 9.5 18.8 7.3 17 5.9" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M12 2L15 5L9 5L12 2Z" fill="white"/>
    </svg>
  </div>
);

export default function ChatMessage({ message, onAddToCompare }) {
  const isBot = message.role === 'assistant';
  const hasProducts = message.suggestedProducts?.length > 0;

  if (message.isWelcome) {
    return (
      <div className="flex flex-col items-center justify-center py-10 px-4 flex-1">
        <OpuraIcon />
        <h2 className="text-2xl font-bold text-[#4B6EF5] mt-3">Hello Opura</h2>
        <p className="text-gray-500 text-sm mt-1">How can I help you today?</p>
      </div>
    );
  }

  return (
    <div className={`flex gap-2 animate-slide-up ${isBot ? 'items-start' : 'items-end flex-row-reverse'}`}>
      {isBot && <OpuraIcon />}

      <div className={`flex flex-col gap-2 max-w-[85%] ${isBot ? '' : 'items-end'}`}>
        {/* Text bubble */}
        {message.content && (
          <div
            className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
              isBot
                ? 'bg-white border border-gray-100 text-gray-700 rounded-tl-sm shadow-sm'
                : 'bg-[#4B6EF5] text-white rounded-tr-sm shadow-sm'
            } ${message.isError ? 'border-red-200 text-red-600' : ''}`}
          >
            {message.content}
          </div>
        )}

        {/* Product cards row */}
        {hasProducts && (
          <div className="product-scroll w-full">
            {message.suggestedProducts.map(p => (
              <ProductCard key={p.id} product={p} compact onAddToCompare={onAddToCompare} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
