"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  CheckCircle2,
  MessageCircle,
  Scale,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";

const SUPPORT_PRESETS = [
  { q: "Do you offer eggless luxury cakes?", a: "Yes! Over 85% of our collection—including Valrhona Noir Truffle & Rasmalai Tres Leches—is 100% eggless." },
  { q: "How early should I order a custom cake?", a: "Custom cakes require 48 hours' notice; multi-tier wedding cakes are best booked 2 weeks in advance." },
  { q: "Where do you deliver in India?", a: "We deliver in temperature-controlled vans across Mumbai, Delhi NCR, Bengaluru, Pune & Hyderabad." },
];

export function GlobalOverlays() {
  const {
    isSearchOpen,
    setIsSearchOpen,
    isSurpriseOpen,
    setIsSurpriseOpen,
    compareIds,
    toggleCompare,
    clearCompare,
    isCompareOpen,
    setIsCompareOpen,
    addToCart,
    setIsCartOpen,
    toast,
  } = useStore();

  const [query, setQuery] = useState("");
  const [surpriseIdx, setSurpriseIdx] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<{ from: "bot" | "user"; text: string }[]>([
    { from: "bot", text: "Bonjour & Namaste! Welcome to Crème & Crust Concierge. How may we sweeten your celebration today?" },
  ]);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isSurpriseOpen) {
      setSurpriseIdx(Math.floor(Math.random() * PRODUCTS.length));
    }
  }, [isSurpriseOpen]);

  const searchResults = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.flavour.toLowerCase().includes(query.toLowerCase()) ||
          p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      )
    : PRODUCTS.slice(0, 6);

  const surpriseProduct = PRODUCTS[surpriseIdx];
  const compareProducts = PRODUCTS.filter((p) => compareIds.includes(p.id));

  const sendChat = (text: string, presetReply?: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [
      ...prev,
      { from: "user", text },
      {
        from: "bot",
        text:
          presetReply ||
          "Thank you for reaching out! Our Bandra & Khan Market pastry concierge has noted your query (Demo Chat). For bespoke orders, try our Custom Cake Builder or call +91 22 4890 2400.",
      },
    ]);
    setChatInput("");
  };

  return (
    <>
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-[#38231E] text-[#FFF8EF] px-5 py-3 rounded-full shadow-xl border border-[#D6B477]/50 flex items-center gap-2.5 text-xs tracking-wide"
          >
            <CheckCircle2 className="w-4 h-4 text-[#D6B477]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#38231E]/65 backdrop-blur-sm flex items-start justify-center pt-20 p-4"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFF8EF] max-w-2xl w-full border border-[#D6B477]/40 shadow-2xl p-6"
            >
              <div className="flex items-center gap-3 border-b border-[#D6B477]/40 pb-3">
                <Search className="w-5 h-5 text-[#581C2B]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Rasmalai cake, Valrhona, Macarons, Eggless..."
                  className="flex-1 bg-transparent text-base text-[#38231E] focus:outline-none"
                />
                <button type="button" onClick={() => setIsSearchOpen(false)} aria-label="Close search">
                  <X className="w-5 h-5 text-[#38231E]/60" />
                </button>
              </div>
              <div className="mt-4 max-h-80 overflow-y-auto divide-y divide-[#D6B477]/20">
                {searchResults.length === 0 ? (
                  <p className="py-8 text-center text-sm text-[#38231E]/60">
                    No desserts matched &ldquo;{query}&rdquo;. Try &ldquo;Saffron&rdquo; or &ldquo;Chocolate&rdquo;.
                  </p>
                ) : (
                  searchResults.map((p) => (
                    <Link
                      key={p.id}
                      href={`/product/${p.slug}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="flex items-center gap-4 py-3 hover:bg-[#F9EFE2] px-2 transition-colors"
                    >
                      <img src={p.images[0]} alt={p.name} className="w-14 h-14 object-cover rounded-sm" />
                      <div className="flex-1">
                        <p className="font-serif text-base font-semibold text-[#38231E]">{p.name}</p>
                        <p className="text-xs text-[#B87945]">{p.category}</p>
                      </div>
                      <span className="font-serif font-semibold text-[#581C2B]">
                        ₹{p.price.toLocaleString("en-IN")}
                      </span>
                    </Link>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Surprise Me Modal */}
      <AnimatePresence>
        {isSurpriseOpen && surpriseProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#38231E]/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsSurpriseOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFF8EF] max-w-md w-full border border-[#D6B477] p-6 text-center shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setIsSurpriseOpen(false)}
                className="absolute top-4 right-4 text-[#38231E]/60 hover:text-[#581C2B]"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.25em] text-[#B87945] font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Chef&apos;s Serendipity
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#38231E]">
                Today&apos;s Indulgence For You
              </h3>
              <div className="mt-4 aspect-[4/3] overflow-hidden rounded-sm">
                <img
                  src={surpriseProduct.images[0]}
                  alt={surpriseProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-serif text-2xl font-semibold text-[#581C2B] mt-4">
                {surpriseProduct.name}
              </h4>
              <p className="text-xs text-[#38231E]/70 mt-1">{surpriseProduct.subtitle}</p>
              <p className="font-serif text-xl font-semibold text-[#38231E] mt-2">
                ₹{surpriseProduct.price.toLocaleString("en-IN")}
              </p>
              <div className="grid grid-cols-2 gap-3 mt-5">
                <button
                  type="button"
                  onClick={() => setSurpriseIdx((prev) => (prev + 3) % PRODUCTS.length)}
                  className="py-3 border border-[#38231E] text-xs uppercase tracking-wider text-[#38231E] hover:bg-[#F9EFE2]"
                >
                  Spin Again
                </button>
                <button
                  type="button"
                  onClick={() => {
                    addToCart({
                      productId: surpriseProduct.id,
                      name: surpriseProduct.name,
                      image: surpriseProduct.images[0],
                      variantLabel: surpriseProduct.variants[0]?.label || "Standard",
                      price: surpriseProduct.price,
                      quantity: 1,
                      dietary: surpriseProduct.dietary[0],
                    });
                    setIsSurpriseOpen(false);
                    setIsCartOpen(true);
                  }}
                  className="py-3 bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" /> Add to Bag
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compare Floating Bar */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-4 left-4 z-40 bg-[#38231E] text-[#FFF8EF] px-4 py-3 border border-[#D6B477]/50 shadow-xl flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs">
            <Scale className="w-4 h-4 text-[#D6B477]" />
            <span>Compare ({compareIds.length}/3)</span>
          </div>
          <button
            type="button"
            onClick={() => setIsCompareOpen(true)}
            className="px-3 py-1 bg-[#D6B477] text-[#38231E] text-[11px] uppercase tracking-wider font-semibold"
          >
            View Table
          </button>
          <button type="button" onClick={clearCompare} className="text-xs underline opacity-75">
            Clear
          </button>
        </div>
      )}

      {/* Compare Modal */}
      <AnimatePresence>
        {isCompareOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#38231E]/65 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsCompareOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFF8EF] max-w-4xl w-full max-h-[85vh] overflow-auto p-6 border border-[#D6B477]/40 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#D6B477]/30">
                <h3 className="font-serif text-2xl font-semibold text-[#38231E]">Dessert Comparison</h3>
                <button type="button" onClick={() => setIsCompareOpen(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-5">
                {compareProducts.map((p) => (
                  <div key={p.id} className="bg-white p-4 border border-[#D6B477]/30 flex flex-col justify-between">
                    <div>
                      <img src={p.images[0]} alt={p.name} className="w-full h-40 object-cover rounded-sm mb-3" />
                      <h4 className="font-serif text-lg font-semibold text-[#38231E]">{p.name}</h4>
                      <p className="text-sm font-semibold text-[#581C2B] mt-1">₹{p.price.toLocaleString("en-IN")}</p>
                      <ul className="mt-3 space-y-1.5 text-xs text-[#38231E]/80">
                        <li><strong>Flavour:</strong> {p.flavour}</li>
                        <li><strong>Dietary:</strong> {p.dietary.join(", ")}</li>
                        <li><strong>Rating:</strong> {p.rating} ★ ({p.reviewCount})</li>
                        <li><strong>Base Weight:</strong> {p.variants[0]?.weight}</li>
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleCompare(p.id)}
                      className="mt-4 text-xs text-[#581C2B] underline text-left"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp-style Demo Concierge & Back to Top */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-[#FFF8EF] border border-[#D6B477] text-[#38231E] shadow-lg flex items-center justify-center hover:bg-[#581C2B] hover:text-[#FFF8EF] transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setChatOpen((o) => !o)}
          aria-label="Pastry Concierge Chat"
          className="h-12 px-4 rounded-full bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] shadow-xl border border-[#D6B477]/50 flex items-center gap-2 text-xs uppercase tracking-wider font-medium transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#D6B477]" />
          <span className="hidden sm:inline">Atelier Concierge</span>
        </button>
      </div>

      {/* Support Chat Drawer */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed bottom-20 right-5 z-50 w-80 sm:w-96 bg-[#FFF8EF] border border-[#D6B477]/60 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="bg-[#581C2B] text-[#FFF8EF] px-4 py-3 flex items-center justify-between">
              <div>
                <p className="font-serif text-lg font-semibold">Crème &amp; Crust Concierge</p>
                <p className="text-[10px] uppercase tracking-widest text-[#D6B477]">Demo Support Assistant</p>
              </div>
              <button type="button" onClick={() => setChatOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 h-64 overflow-y-auto space-y-3 text-xs">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-sm max-w-[85%] ${
                    m.from === "bot"
                      ? "bg-[#F9EFE2] text-[#38231E] mr-auto"
                      : "bg-[#581C2B] text-[#FFF8EF] ml-auto"
                  }`}
                >
                  {m.text}
                </div>
              ))}
              <div className="pt-2 flex flex-wrap gap-1.5">
                {SUPPORT_PRESETS.map((p) => (
                  <button
                    key={p.q}
                    type="button"
                    onClick={() => sendChat(p.q, p.a)}
                    className="text-[10px] px-2.5 py-1 border border-[#D6B477]/50 bg-white hover:bg-[#F9EFE2] text-[#38231E] text-left"
                  >
                    {p.q}
                  </button>
                ))}
              </div>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendChat(chatInput);
              }}
              className="p-2.5 border-t border-[#D6B477]/30 bg-white flex gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about eggless cakes, delivery..."
                className="flex-1 text-xs px-2 py-1.5 focus:outline-none"
              />
              <button type="submit" className="p-2 bg-[#581C2B] text-[#FFF8EF]" aria-label="Send">
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
