"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Minus, Plus, RotateCw, ShoppingBag, Star, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { DietaryTag } from "@/types";

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    setIsCartOpen,
  } = useStore();

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedDietary, setSelectedDietary] = useState<DietaryTag>("Eggless");
  const [qty, setQty] = useState(1);
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedVariantIdx(0);
      setSelectedDietary(quickViewProduct.dietary[0] || "Eggless");
      setQty(1);
      setImgIdx(0);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const variant = quickViewProduct.variants[selectedVariantIdx] || quickViewProduct.variants[0];
  const price = variant ? variant.price : quickViewProduct.price;
  const wishlisted = isWishlisted(quickViewProduct.id);

  const handleAdd = () => {
    addToCart({
      productId: quickViewProduct.id,
      name: quickViewProduct.name,
      image: quickViewProduct.images[0],
      variantLabel: variant?.label || "Standard",
      price,
      quantity: qty,
      dietary: selectedDietary,
    });
    setQuickViewProduct(null);
    setIsCartOpen(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-[#38231E]/65 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={() => setQuickViewProduct(null)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#FFF8EF] max-w-4xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12 border border-[#D6B477]/40 shadow-2xl"
        >
          {/* Left Gallery */}
          <div className="md:col-span-6 bg-[#F9EFE2] p-5 flex flex-col justify-between">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <img
                src={quickViewProduct.images[imgIdx] || quickViewProduct.images[0]}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
              />
              {quickViewProduct.images.length > 1 && (
                <button
                  type="button"
                  onClick={() => setImgIdx((prev) => (prev + 1) % quickViewProduct.images.length)}
                  className="absolute bottom-3 right-3 px-3 py-1.5 bg-[#38231E]/80 text-[#FFF8EF] text-[11px] uppercase tracking-wider flex items-center gap-1.5"
                >
                  <RotateCw className="w-3.5 h-3.5" /> Angle {imgIdx + 1}/{quickViewProduct.images.length}
                </button>
              )}
            </div>
            <div className="flex gap-2 mt-3">
              {quickViewProduct.images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  className={`w-16 h-16 overflow-hidden border-2 ${
                    imgIdx === i ? "border-[#581C2B]" : "border-transparent opacity-70"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Info */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#B87945] font-semibold">
                    {quickViewProduct.category}
                  </p>
                  <h2 className="font-serif text-3xl font-semibold text-[#38231E] mt-1">
                    {quickViewProduct.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickViewProduct(null)}
                  className="p-1.5 text-[#38231E]/70 hover:text-[#581C2B]"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-3 mt-2 text-xs">
                <span className="flex items-center gap-1 text-[#38231E] font-medium">
                  <Star className="w-3.5 h-3.5 fill-[#D6B477] text-[#D6B477]" />
                  {quickViewProduct.rating.toFixed(1)} ({quickViewProduct.reviewCount} reviews)
                </span>
                <span className="text-[#D6B477]">•</span>
                <span className="text-[#581C2B] font-medium">{quickViewProduct.flavour}</span>
              </div>

              <p className="font-serif text-3xl font-semibold text-[#581C2B] mt-4">
                ₹{price.toLocaleString("en-IN")}
              </p>

              <p className="text-sm text-[#38231E]/80 leading-relaxed mt-3">
                {quickViewProduct.description}
              </p>

              {/* Variants */}
              <div className="mt-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#38231E] font-semibold mb-2">
                  Select Weight / Portion
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.variants.map((v, idx) => (
                    <button
                      key={v.label}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`px-3 py-2 text-xs border transition-colors ${
                        selectedVariantIdx === idx
                          ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B]"
                          : "bg-white text-[#38231E] border-[#D6B477]/40 hover:border-[#581C2B]"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dietary */}
              <div className="mt-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#38231E] font-semibold mb-2">
                  Preference
                </p>
                <div className="flex gap-2">
                  {quickViewProduct.dietary.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setSelectedDietary(d)}
                      className={`px-3 py-1.5 text-xs border ${
                        selectedDietary === d
                          ? "bg-[#38231E] text-[#FFF8EF] border-[#38231E]"
                          : "bg-white text-[#38231E] border-[#D6B477]/40"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ingredients preview */}
              <div className="mt-4 pt-4 border-t border-[#D6B477]/20">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#B87945] font-semibold mb-1">
                  Key Ingredients
                </p>
                <p className="text-xs text-[#38231E]/75">
                  {quickViewProduct.ingredients.join(" • ")}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#D6B477]/50 bg-white">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3">
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-sm font-medium">{qty}</span>
                  <button type="button" onClick={() => setQty((q) => q + 1)} className="p-3">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 py-3.5 bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Bag
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  className={`p-3.5 border ${
                    wishlisted ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B]" : "border-[#D6B477]/50 text-[#38231E]"
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} />
                </button>
              </div>

              <Link
                href={`/product/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="block text-center text-xs uppercase tracking-[0.18em] text-[#581C2B] underline underline-offset-4 pt-1"
              >
                View Full Product &amp; 360° Gallery →
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
