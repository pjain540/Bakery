"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles, Star, X } from "lucide-react";
import { TESTIMONIALS } from "@/data/collections";
import { PageBanner } from "@/components/PageBanner";

const GALLERY_ITEMS = [
  {
    title: "3-Tier Ivory & Gold Reception",
    occasion: "Weddings",
    city: "Mumbai",
    likes: 842,
    image: "/images/cake-wedding-tiered.jpg",
    slug: "atelier-ivory-gold-wedding-tier",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Diwali Saffron & Gold Trunk",
    occasion: "Festivals",
    city: "New Delhi",
    likes: 615,
    image: "/images/hamper-luxury.jpg",
    slug: "royal-diwali-atelier-hamper",
    span: "",
  },
  {
    title: "Rasmalai Tres Leches Soirée",
    occasion: "Festivals",
    city: "Jaipur",
    likes: 729,
    image: "/images/fusion-rasmalai-cake.jpg",
    slug: "royal-rasmalai-tres-leches-cake",
    span: "",
  },
  {
    title: "70% Valrhona Noir Milestone",
    occasion: "Birthdays",
    city: "Bengaluru",
    likes: 534,
    image: "/images/craft-chocolate.jpg",
    slug: "valrhona-belgian-noir-truffle-cake",
    span: "",
  },
  {
    title: "Gulab Jamun Cheesecake Table",
    occasion: "Birthdays",
    city: "Pune",
    likes: 688,
    image: "/images/fusion-gulab-jamun.jpg",
    slug: "gulab-jamun-baked-cardamom-cheesecake",
    span: "",
  },
  {
    title: "Parisian Entremet Showcase",
    occasion: "Weddings",
    city: "Hyderabad",
    likes: 491,
    image: "/images/pastry-french-entremet.jpg",
    slug: "mille-feuille-praline-pastry-box",
    span: "md:col-span-2",
  },
  {
    title: "Motichoor Ladoo Celebration",
    occasion: "Festivals",
    city: "Mumbai",
    likes: 573,
    image: "/images/fusion-motichoor.jpg",
    slug: "motichoor-ladoo-royale-cake",
    span: "",
  },
  {
    title: "San Sebastián Berry Roast",
    occasion: "Birthdays",
    city: "New Delhi",
    likes: 640,
    image: "/images/cheesecake-burnt.jpg",
    slug: "alphonso-mango-biscoff-burnt-cheesecake",
    span: "",
  },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const filtered =
    filter === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.occasion === filter);

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Customer Celebration Gallery"
        subtitle="Weddings, Diwali soirées & milestone birthdays from our patrons across India."
        image="/images/fusion-gulab-jamun.jpg"
        eyebrow="Patron Celebrations"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Filter Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B87945] font-semibold">
            <Sparkles className="w-4 h-4" /> Curated Moments ({filtered.length})
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", "Weddings", "Birthdays", "Festivals"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setFilter(tab);
                  setActiveIdx(null);
                }}
                className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider border transition-all ${
                  filter === tab
                    ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B] shadow-sm"
                    : "bg-white text-[#38231E] border-[#D6B477]/45 hover:border-[#581C2B]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Staggered Editorial Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[240px] gap-5">
          {filtered.map((item, idx) => (
            <motion.button
              key={item.title}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              whileHover={{ y: -6 }}
              onClick={() => setActiveIdx(idx)}
              className={`${filter === "All" ? item.span : ""} group relative bg-white p-2 rounded-2xl border border-[#D6B477]/45 shadow-sm hover:shadow-xl transition-shadow text-left overflow-hidden`}
            >
              <div className="relative w-full h-full overflow-hidden rounded-xl">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#38231E]/90 via-[#38231E]/25 to-transparent flex flex-col justify-between p-4 text-[#FFF8EF]">
                  <div className="flex justify-between items-center">
                    <span className="px-3 py-1 rounded-full bg-[#38231E]/85 border border-[#D6B477]/50 backdrop-blur-sm text-[10px] uppercase tracking-widest text-[#D6B477] font-semibold shadow-sm">
                      {item.occasion}
                    </span>
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#38231E]/80 backdrop-blur-sm text-[11px] text-[#FFF8EF] font-medium shadow-sm">
                      <Heart className="w-3 h-3 fill-[#EBCBC6] text-[#EBCBC6]" /> {item.likes}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-[#D6B477]">{item.city}</p>
                    <h2 className="font-serif text-lg sm:text-xl font-medium leading-snug mt-0.5">
                      {item.title}
                    </h2>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Patron Testimonials */}
        <section className="mt-20 pt-14 border-t border-[#D6B477]/30">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B87945] font-semibold">
              Patron Stories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#38231E] mt-1">
              Celebrations <span className="italic text-[#581C2B]">Remembered</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-3xl border border-[#D6B477]/40 p-6 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D6B477] text-[#D6B477]" />
                    ))}
                  </div>
                  <p className="font-serif italic text-lg text-[#38231E] leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-5 pt-4 border-t border-[#EBCBC6]/50">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover border border-[#D6B477]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#38231E]">{t.name}</p>
                    <p className="text-xs text-[#B87945]">
                      {t.occasion} • {t.city}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {activeIdx !== null && filtered[activeIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIdx(null)}
            className="fixed inset-0 z-50 bg-[#38231E]/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full bg-[#FFF8EF] rounded-3xl overflow-hidden border-2 border-[#D6B477] shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#38231E]/80 text-[#FFF8EF] flex items-center justify-center hover:bg-[#581C2B]"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="aspect-[16/10] bg-[#38231E]">
                <img
                  src={filtered[activeIdx].image}
                  alt={filtered[activeIdx].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#B87945] font-semibold">
                    {filtered[activeIdx].occasion} • {filtered[activeIdx].city}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#38231E]">
                    {filtered[activeIdx].title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIdx((prev) =>
                        prev === null ? 0 : (prev - 1 + filtered.length) % filtered.length
                      )
                    }
                    className="px-4 py-2 rounded-full border border-[#D6B477] text-xs uppercase tracking-wider"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIdx((prev) => (prev === null ? 0 : (prev + 1) % filtered.length))
                    }
                    className="px-4 py-2 rounded-full border border-[#D6B477] text-xs uppercase tracking-wider"
                  >
                    Next
                  </button>
                  <Link
                    href={`/product/${filtered[activeIdx].slug}`}
                    onClick={() => setActiveIdx(null)}
                    className="px-5 py-2 rounded-full bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-wider flex items-center gap-1.5"
                  >
                    Shop Creation <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
