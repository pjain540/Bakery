"use client";

import React, { use, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  Heart,
  Minus,
  Plus,
  RotateCw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { Cake360Viewer } from "@/components/Cake360Viewer";
import { DietaryTag } from "@/types";

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];

  const {
    addToCart,
    setIsCartOpen,
    toggleWishlist,
    isWishlisted,
    markViewed,
    recentlyViewed,
  } = useStore();

  const [imgIdx, setImgIdx] = useState(0);
  const [selectedVarIdx, setSelectedVarIdx] = useState(0);
  const [dietary, setDietary] = useState<DietaryTag>(product.dietary[0] || "Eggless");
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const [view360, setView360] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);

  useEffect(() => {
    markViewed(product.id);
    setSelectedVarIdx(0);
    setDietary(product.dietary[0] || "Eggless");
    setImgIdx(0);
  }, [product.id]);

  const variant = product.variants[selectedVarIdx] || product.variants[0];
  const price = variant ? variant.price : product.price;
  const wishlisted = isWishlisted(product.id);

  // Drag-to-rotate 360° gallery simulation
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
  };
  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || product.images.length <= 1) return;
    const diff = e.clientX - dragStartX.current;
    if (Math.abs(diff) > 45) {
      dragStartX.current = e.clientX;
      setImgIdx((prev) =>
        diff > 0
          ? (prev + 1) % product.images.length
          : (prev - 1 + product.images.length) % product.images.length
      );
    }
  };
  const handlePointerUp = () => setIsDragging(false);

  const related = PRODUCTS.filter((p) => p.id !== product.id && (p.category === product.category || p.isIndianFusion === product.isIndianFusion)).slice(0, 4);
  const recentProducts = PRODUCTS.filter((p) => recentlyViewed.includes(p.id) && p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-[#FFF8EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#38231E]/60 mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-[#581C2B]">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#581C2B]">Shop</Link>
          <span>/</span>
          <span className="text-[#581C2B] font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Gallery with 360° Turntable View */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#B87945] font-semibold">
                {view360 ? "Interactive 360° Cake View" : "Editorial Gallery"}
              </span>
              <button
                type="button"
                onClick={() => setView360((v) => !v)}
                className="px-3.5 py-1.5 rounded-full border border-[#D6B477] bg-[#F9EFE2] hover:bg-[#581C2B] hover:text-[#FFF8EF] text-[11px] uppercase tracking-wider font-medium flex items-center gap-1.5 transition-colors"
              >
                <RotateCw className="w-3.5 h-3.5" />
                {view360 ? "Switch to Standard Gallery" : "Open 360° View"}
              </button>
            </div>

            {view360 ? (
              <Cake360Viewer images={product.images} alt={product.name} />
            ) : (
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#F9EFE2] border border-[#D6B477]/30 cursor-grab active:cursor-grabbing select-none"
              >
                <img
                  src={product.images[imgIdx] || product.images[0]}
                  alt={product.name}
                  draggable={false}
                  className="w-full h-full object-cover transition-all duration-300"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#581C2B] text-[#FFF8EF] text-[10px] uppercase tracking-[0.2em]">
                    {product.badge}
                  </span>
                )}
              </div>
            )}

            <div className="grid grid-cols-4 gap-3">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setView360(false);
                    setImgIdx(i);
                  }}
                  className={`aspect-square overflow-hidden rounded-xl border-2 transition-all ${
                    !view360 && imgIdx === i ? "border-[#581C2B]" : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#B87945] font-semibold">
                {product.category} • {product.flavour}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#38231E] mt-2">
                {product.name}
              </h1>
              <p className="text-sm text-[#38231E]/75 mt-2">{product.subtitle}</p>

              <div className="flex items-center gap-3 mt-4 text-xs">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#D6B477] text-[#D6B477]" />
                  ))}
                </div>
                <span className="font-semibold">{product.rating.toFixed(1)}</span>
                <span className="text-[#38231E]/60">({product.reviewCount} verified reviews)</span>
              </div>
            </div>

            <div className="flex items-baseline gap-3 pt-2 border-t border-[#D6B477]/25">
              <span className="font-serif text-4xl font-semibold text-[#581C2B]">
                ₹{price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <span className="text-base line-through text-[#38231E]/40">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
              <span className="text-xs text-[#B87945]">Inclusive of taxes</span>
            </div>

            <p className="text-sm text-[#38231E]/85 leading-relaxed">{product.description}</p>
            <p className="text-xs italic text-[#581C2B] bg-[#F9EFE2] p-3.5 border-l-2 border-[#D6B477]">
              &ldquo;{product.story}&rdquo;
            </p>

            {/* Variants */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#38231E] font-semibold mb-2.5">
                Weight &amp; Servings
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.label}
                    type="button"
                    onClick={() => setSelectedVarIdx(idx)}
                    className={`px-4 py-2.5 text-xs border transition-colors ${
                      selectedVarIdx === idx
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
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#38231E] font-semibold mb-2.5">
                Dietary Preference
              </p>
              <div className="flex gap-2.5">
                {product.dietary.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDietary(d)}
                    className={`px-4 py-2 text-xs border flex items-center gap-1.5 ${
                      dietary === d
                        ? "bg-[#38231E] text-[#FFF8EF] border-[#38231E]"
                        : "bg-white text-[#38231E] border-[#D6B477]/40"
                    }`}
                  >
                    {dietary === d && <Check className="w-3.5 h-3.5 text-[#D6B477]" />}
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Cake inscription */}
            <div>
              <label className="block text-[11px] uppercase tracking-[0.2em] text-[#38231E] font-semibold mb-2">
                Optional Chocolate Plaque Inscription
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={40}
                placeholder="e.g., Happy Anniversary Rhea & Aarav"
                className="w-full bg-white border border-[#D6B477]/40 px-4 py-2.5 text-sm focus:outline-none focus:border-[#581C2B]"
              />
            </div>

            {/* Add to Bag */}
            <div className="flex items-center gap-3 pt-2">
              <div className="inline-flex items-center border border-[#D6B477]/50 bg-white">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3.5">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 text-sm font-medium">{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)} className="p-3.5">
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart({
                    productId: product.id,
                    name: product.name,
                    image: product.images[0],
                    variantLabel: variant?.label || "Standard",
                    price,
                    quantity: qty,
                    dietary,
                    customNote: note || undefined,
                  });
                  setIsCartOpen(true);
                }}
                className="flex-1 py-4 bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Bag — ₹{(price * qty).toLocaleString("en-IN")}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`p-4 border ${
                  wishlisted ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B]" : "border-[#D6B477]/50"
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#D6B477]/25 text-xs text-[#38231E]/80">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#B87945]" />
                <span>Chilled Van Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#B87945]" />
                <span>Baked Fresh Daily</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#B87945]" />
                <span>100% Couverture</span>
              </div>
            </div>

            {/* Accordion / Specs */}
            <div className="space-y-4 pt-4 border-t border-[#D6B477]/25 text-xs">
              <div>
                <h3 className="uppercase tracking-[0.18em] font-semibold text-[#581C2B] mb-1">Ingredients</h3>
                <p className="text-[#38231E]/80">{product.ingredients.join(" • ")}</p>
              </div>
              <div>
                <h3 className="uppercase tracking-[0.18em] font-semibold text-[#581C2B] mb-1">Allergens</h3>
                <p className="text-[#38231E]/80">{product.allergens.join(", ")}</p>
              </div>
              <div>
                <h3 className="uppercase tracking-[0.18em] font-semibold text-[#581C2B] mb-1">Storage &amp; Care</h3>
                <p className="text-[#38231E]/80">{product.storage}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <section className="mt-20 pt-12 border-t border-[#D6B477]/30">
          <h2 className="font-serif text-3xl font-light text-[#38231E] mb-6">
            Patron <span className="italic text-[#581C2B]">Reviews</span>
          </h2>
          {product.reviews.length === 0 ? (
            <p className="text-sm text-[#38231E]/70 bg-[#F9EFE2] p-6 border border-[#D6B477]/25">
              Rated {product.rating.toFixed(1)}/5 across {product.reviewCount} verified celebrations.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.reviews.map((rev) => (
                <div key={rev.id} className="bg-white p-6 border border-[#D6B477]/25">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm">{rev.author} • {rev.city}</span>
                    <span className="text-xs text-[#B87945]">{rev.date}</span>
                  </div>
                  <p className="text-sm text-[#38231E]/80 italic">&ldquo;{rev.comment}&rdquo;</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Related Products */}
        <section className="mt-20">
          <h2 className="font-serif text-3xl font-light text-[#38231E] mb-8">
            You May Also <span className="italic text-[#581C2B]">Adore</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Recently Viewed */}
        {recentProducts.length > 0 && (
          <section className="mt-20 pt-12 border-t border-[#D6B477]/25">
            <h2 className="font-serif text-3xl font-light text-[#38231E] mb-8">
              Recently <span className="italic text-[#581C2B]">Viewed</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
