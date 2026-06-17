import React, { useState, useRef, useEffect } from 'react';
import { Send, Minus, X, Plus, Mic } from 'lucide-react';
import { useChat } from '../hooks/useChat';
import ChatMessage from './ChatMessage';
import CompareProducts from './CompareProducts';

const QUICK_PROMPTS = [
  "Find sneakers under ₹5,000",
  "Best running shoes",
  "Compare top products",
  "Gift ideas for him",
];

// Opura logo — blue circular arrow (matches Figma header icon)
const OpuraLogo = () => (
  <div className="w-8 h-8 rounded-full bg-[#4B6EF5] flex items-center justify-center">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M12 4V2M12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12C20 9.5 18.8 7.3 17 5.9" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M12 2L15 5L9 5L12 2Z" fill="white"/>
    </svg>
  </div>
);

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [minimised, setMinimised] = useState(false);
  const [input, setInput] = useState('');
  const [showCompare, setShowCompare] = useState(false);
  const [compareProducts, setCompareProducts] = useState([]);
  const { messages, loading, send, clear } = useChat();
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = () => {
    if (!input.trim()) return;
    send(input.trim());
    setInput('');
    inputRef.current?.focus();
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const handleAddToCompare = (product) => {
    setCompareProducts(prev => {
      if (prev.find(p => p.id === product.id)) return prev;
      if (prev.length >= 3) return [...prev.slice(1), product];
      return [...prev, product];
    });
    setShowCompare(true);
  };

  const isWelcomeOnly = messages.length === 1 && messages[0].isWelcome;

  // Floating trigger button
  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#4B6EF5] rounded-full shadow-2xl flex items-center justify-center hover:bg-blue-600 transition-all hover:scale-105 z-50"
        title="Open Opura AI"
      >
        <OpuraLogo />
      </button>
    );
  }

  return (
    <>
      {/* Compare overlay */}
      {showCompare && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <CompareProducts
            initialProducts={compareProducts}
            onClose={() => setShowCompare(false)}
          />
        </div>
      )}

      {/* Chat popup — matches Figma Desktop-1 / Desktop-2 */}
      <div
        className={`fixed bottom-6 right-6 z-40 w-[420px] bg-white rounded-3xl shadow-2xl flex flex-col border border-gray-100 transition-all duration-300 ${
          minimised ? 'h-14' : 'h-[600px]'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 rounded-t-3xl flex-shrink-0">
          <div className="flex items-center gap-2">
            <OpuraLogo />
            <div>
              <span className="text-sm font-bold text-gray-800">Opura AI</span>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block" />
                <span className="text-[10px] text-gray-400">Online</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={() => setMinimised(v => !v)} className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
              <Minus size={14} />
            </button>
            <button onClick={() => { setOpen(false); setMinimised(false); }} className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
              <X size={14} />
            </button>
          </div>
        </div>

        {!minimised && (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin">
              {isWelcomeOnly ? (
                // Welcome state — Desktop-1
                <div className="flex flex-col items-center justify-center h-full py-6">
                  <div className="w-14 h-14 rounded-full bg-[#EEF1FF] flex items-center justify-center mb-3">
                    <OpuraLogo />
                  </div>
                  <h2 className="text-2xl font-bold text-[#4B6EF5]">Hello Opura</h2>
                  <p className="text-gray-400 text-sm mt-1 mb-6">How can I help you today?</p>
                  {/* Quick prompt chips */}
                  <div className="flex flex-col gap-2 w-full">
                    {QUICK_PROMPTS.map(q => (
                      <button
                        key={q}
                        onClick={() => send(q)}
                        className="text-left px-4 py-2.5 bg-gray-50 hover:bg-[#EEF1FF] hover:text-[#4B6EF5] border border-gray-100 rounded-xl text-sm text-gray-600 transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                // Conversation state — Desktop-2
                <>
                  {messages.filter(m => !m.isWelcome).map(msg => (
                    <ChatMessage key={msg.id} message={msg} onAddToCompare={handleAddToCompare} />
                  ))}

                  {/* Typing indicator */}
                  {loading && (
                    <div className="flex items-center gap-2 animate-slide-up">
                      <div className="w-8 h-8 rounded-full bg-[#4B6EF5] flex items-center justify-center flex-shrink-0">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <path d="M12 4V2M12 4C7.58 4 4 7.58 4 12s3.58 8 8 8 8-3.58 8-8c0-2.5-1.2-4.7-3-6.1" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                        </svg>
                      </div>
                      <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex gap-1.5 items-center">
                        <div className="typing-dot w-2 h-2 bg-gray-400 rounded-full" />
                        <div className="typing-dot w-2 h-2 bg-gray-400 rounded-full" />
                        <div className="typing-dot w-2 h-2 bg-gray-400 rounded-full" />
                      </div>
                    </div>
                  )}
                  <div ref={bottomRef} />
                </>
              )}
            </div>

            {/* Compare badge */}
            {compareProducts.length > 0 && (
              <div className="px-4 py-1.5 border-t border-gray-50 bg-[#EEF1FF] flex-shrink-0">
                <button
                  onClick={() => setShowCompare(true)}
                  className="flex items-center gap-2 text-xs text-[#4B6EF5] font-medium w-full"
                >
                  <span className="w-5 h-5 bg-[#4B6EF5] text-white rounded-full text-[10px] flex items-center justify-center font-bold">
                    {compareProducts.length}
                  </span>
                  items in compare list — <span className="underline">View comparison</span>
                </button>
              </div>
            )}

            {/* Input bar — matches Figma search bar exactly */}
            <div className="px-4 py-3 border-t border-gray-100 flex-shrink-0">
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-2xl px-3 py-2.5 focus-within:border-[#4B6EF5] focus-within:ring-2 focus-within:ring-[#EEF1FF] transition-all">
                <button className="text-gray-400 hover:text-[#4B6EF5] flex-shrink-0 transition-colors">
                  <Plus size={17} />
                </button>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Search here"
                  className="flex-1 bg-transparent text-sm text-gray-700 placeholder:text-gray-400 outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || loading}
                  className="flex-shrink-0 w-8 h-8 bg-[#4B6EF5] disabled:bg-gray-200 rounded-xl flex items-center justify-center transition-colors hover:bg-blue-600"
                >
                  <Send size={14} className={input.trim() ? 'text-white' : 'text-gray-400'} />
                </button>
                <button className="flex-shrink-0 text-gray-400 hover:text-[#4B6EF5] transition-colors">
                  <Mic size={17} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
