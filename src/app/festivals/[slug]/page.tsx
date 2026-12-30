"use client";

import React, { use } from "react";
import Link from "next/link";
import { FESTIVALS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";
import { ArrowLeft, Gift, Sparkles } from "lucide-react";

export default function FestivalDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const festival = FESTIVALS.find((f) => f.slug === slug) || FESTIVALS[0];
  const { addToCart, setIsCartOpen } = useStore();

  const featuredProducts = PRODUCTS.filter((p) => festival.featuredProductIds.includes(p.id));

  return (
    <div className="bg-[#FFF8EF]">
      {/* Festival Hero */}
      <section
        className="relative h-64 sm:h-72 overflow-hidden text-[#FFF8EF]"
        style={{ backgroundColor: festival.bgTint }}
      >
        <img
          src={festival.heroImage}
          alt={festival.name}
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#38231E] via-[#38231E]/50 to-transparent flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-9 w-full">
            <Link
              href="/festivals"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#D6B477] mb-2.5 hover:text-[#FFF8EF] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Festivals
            </Link>
            <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#FFF8EF]">
              {festival.name}
            </h1>
            <p className="text-sm text-[#FFF8EF]/80 mt-2 max-w-2xl line-clamp-2">
              {festival.tagline} — {festival.description}
            </p>
          </div>
        </div>
      </section>

      {/* Festival Promo Strip */}
      <div className="bg-[#581C2B] text-[#FFF8EF] border-b border-[#D6B477]/30 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-xs text-center">
          <Sparkles className="w-4 h-4 text-[#D6B477] shrink-0" />
          <span>{festival.promoBanner}</span>
        </div>
      </div>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#38231E] mb-8">
          Curated for <span className="italic text-[#581C2B]">{festival.name}</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Highlight Gift Hamper */}
      <section className="bg-[#F9EFE2] border-y border-[#D6B477]/30 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-6 aspect-[4/3] overflow-hidden rounded-sm border border-[#D6B477]/40">
            <img src={festival.hamperHighlight.image} alt={festival.hamperHighlight.title} className="w-full h-full object-cover" />
          </div>
          <div className="md:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#B87945] font-semibold">
              <Gift className="w-4 h-4" /> Signature Festival Hamper
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#38231E]">
              {festival.hamperHighlight.title}
            </h3>
            <p className="font-serif text-2xl text-[#581C2B] font-semibold">
              ₹{festival.hamperHighlight.price.toLocaleString("en-IN")}
            </p>
            <ul className="space-y-2 text-sm text-[#38231E]/80">
              {festival.hamperHighlight.items.map((it) => (
                <li key={it}>• {it}</li>
              ))}
            </ul>
            <div className="pt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  addToCart({
                    productId: `hamper-${festival.slug}`,
                    name: festival.hamperHighlight.title,
                    image: festival.hamperHighlight.image,
                    variantLabel: "Festival Keepsake Box",
                    price: festival.hamperHighlight.price,
                    quantity: 1,
                    dietary: "Eggless",
                  });
                  setIsCartOpen(true);
                }}
                className="px-7 py-3.5 bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-[0.2em]"
              >
                Add Hamper to Bag
              </button>
              <Link
                href="/gift-hampers"
                className="px-7 py-3.5 border border-[#38231E] text-[#38231E] text-xs uppercase tracking-[0.2em]"
              >
                Customize Gift Card
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
