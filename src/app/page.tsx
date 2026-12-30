"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CakeSlice,
  Camera,
  Clock,
  Sparkles,
  Star,
  Wand2,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES, TESTIMONIALS } from "@/data/collections";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";

const HERO_SLIDES = [
  {
    image: "/images/hero-patisserie.jpg",
    title: "Valrhona Noir & Gold",
    tag: "Parisian Atelier",
    price: "₹950",
  },
  {
    image: "/images/pastry-french-entremet.jpg",
    title: "Caramel Mille-Feuille",
    tag: "72-Hr Laminated",
    price: "₹680",
  },
  {
    image: "/images/fusion-rasmalai-cake.jpg",
    title: "Royal Rasmalai Tres Leches",
    tag: "Indo-French Icon",
    price: "₹890",
  },
];

const FUSION_HIGHLIGHTS = [
  { name: "Rasmalai Cake", note: "Saffron cardamom milk & silver vark", slug: "royal-rasmalai-tres-leches-cake", image: "/images/fusion-rasmalai-cake.jpg" },
  { name: "Gulab Jamun Cheesecake", note: "Baked cardamom cream cheese & rose jamuns", slug: "gulab-jamun-baked-cardamom-cheesecake", image: "/images/fusion-gulab-jamun.jpg" },
  { name: "Kesar Pista Cake", note: "Kashmir saffron mousse & roasted pistachio", slug: "kesar-pista-mirror-glaze-cake", image: "/images/fusion-kesar-pista.jpg" },
  { name: "Motichoor Ladoo Cake", note: "Ghee-roasted boondi pearls & saffron chantilly", slug: "motichoor-ladoo-royale-cake", image: "/images/fusion-motichoor.jpg" },
  { name: "Paan & Saffron Chocolates", note: "Hand-painted Banarasi paan & gulkand bonbons", slug: "artisanal-paan-saffron-praline-collection", image: "/images/chocolates-pralines.jpg" },
  { name: "Mango Shrikhand & Biscoff", note: "Ratnagiri Alphonso & caramelized Basque crust", slug: "alphonso-mango-biscoff-burnt-cheesecake", image: "/images/cheesecake-burnt.jpg" },
];

const MINI_FLAVOUR_PREVIEW = [
  { name: "Couture Ivory & Gold", image: "/images/cake-wedding-tiered.jpg", note: "Champagne Vanilla & Hazelnut" },
  { name: "Belgian Noir Ganache", image: "/images/craft-chocolate.jpg", note: "70% Valrhona & 24k Gold Leaf" },
  { name: "Royal Rasmalai", image: "/images/fusion-rasmalai-cake.jpg", note: "Pampore Saffron & Pistachio" },
  { name: "Damask Rose & Berry", image: "/images/cake-pistachio-rose.jpg", note: "Rosewater Namelaka & Confit" },
];

export default function HomePage() {
  const { addToCart, setIsCartOpen } = useStore();
  const [heroIdx, setHeroIdx] = useState(0);
  const [sigFilter, setSigFilter] = useState<"All" | "Eggless" | "Chocolate" | "Indian Fusion" | "Under ₹1,000">("All");
  const [miniFlavourIdx, setMiniFlavourIdx] = useState(0);
  const [collageActive, setCollageActive] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(14280);

  useEffect(() => {
    const heroTimer = setInterval(() => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length), 6000);
    const finishTimer = setInterval(
      () => setMiniFlavourIdx((i) => (i + 1) % MINI_FLAVOUR_PREVIEW.length),
      3500
    );
    return () => {
      clearInterval(heroTimer);
      clearInterval(finishTimer);
    };
  }, []);

  useEffect(() => {
    const cd = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 14280)), 1000);
    return () => clearInterval(cd);
  }, []);

  const formatTimer = (sec: number) => {
    const h = String(Math.floor(sec / 3600)).padStart(2, "0");
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  const filteredSignature = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (sigFilter === "Eggless") return p.dietary.includes("Eggless");
      if (sigFilter === "Chocolate") return p.flavour.toLowerCase().includes("chocolate") || p.tags.includes("Chocolate");
      if (sigFilter === "Indian Fusion") return p.isIndianFusion;
      if (sigFilter === "Under ₹1,000") return p.price < 1000;
      return true;
    }).slice(0, 4);
  }, [sigFilter]);

  const freshToday = useMemo(() => PRODUCTS.filter((p) => p.isFreshToday).slice(0, 4), []);

  return (
    <div className="bg-[#FFF8EF] text-[#38231E]">
      {/* C. FULL-BLEED BACKGROUND IMAGE + OVERLAY HERO */}
      <section className="relative overflow-hidden bg-[#38231E] text-[#FFF8EF] border-b border-[#D6B477]/40">
        {/* Background Image with Luxury Gradient Overlay */}
        <div className="absolute inset-0">
          <img
            src="/images/craft-pastry-chef.jpg"
            alt="Crème & Crust Atelier Backdrop"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#38231E]/95 via-[#38231E]/75 to-[#581C2B]/45" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF8EF]/10 border border-[#D6B477]/60 text-[11px] uppercase tracking-[0.22em] text-[#D6B477] font-semibold backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#D6B477]" />
              Luxury Bakery &amp; Patisserie • India
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl font-light text-[#FFF8EF] leading-[1.06] tracking-tight">
              Life is Sweeter with a Little{" "}
              <span className="italic text-[#D6B477] font-normal">Indulgence.</span>
            </h1>

            <p className="text-base text-[#FFF8EF]/85 font-light leading-relaxed">
              Handcrafted delicacies, unforgettable flavours and extraordinary moments, baked with love.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/shop"
                className="group px-7 py-3.5 rounded-full bg-[#D6B477] hover:bg-[#FFF8EF] text-[#38231E] text-xs uppercase tracking-[0.2em] font-semibold flex items-center gap-2 shadow-lg transition-all"
              >
                Explore Our Collection
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/custom-cake"
                className="px-7 py-3.5 rounded-full bg-[#FFF8EF]/10 hover:bg-[#581C2B] border border-[#D6B477] text-[#FFF8EF] text-xs uppercase tracking-[0.2em] font-semibold transition-all"
              >
                Create Your Dream Cake
              </Link>
            </div>

            {/* Quick Atelier Highlights */}
            <div className="pt-4 border-t border-[#D6B477]/30 grid grid-cols-3 gap-3 text-center sm:text-left">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#D6B477]">100%</p>
                <p className="text-[11px] text-[#FFF8EF]/75">Eggless Options</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#D6B477]">70%</p>
                <p className="text-[11px] text-[#FFF8EF]/75">Valrhona Cacao</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#D6B477]">4°C</p>
                <p className="text-[11px] text-[#FFF8EF]/75">Chilled Delivery</p>
              </div>
            </div>
          </motion.div>

          {/* Right 3-Photo Luxury Patisserie Collage */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4">
            {/* Main Wide Showcase */}
            <div className="col-span-12 relative aspect-[16/9] rounded-3xl overflow-hidden border-2 border-[#D6B477]/60 shadow-2xl bg-[#38231E]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={heroIdx}
                  src={HERO_SLIDES[heroIdx].image}
                  alt={HERO_SLIDES[heroIdx].title}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#38231E]/85 via-transparent to-transparent flex items-end justify-between p-6">
                <div className="text-[#FFF8EF]">
                  <span className="px-3 py-1 rounded-full bg-[#D6B477] text-[#38231E] text-[10px] uppercase tracking-widest font-semibold">
                    {HERO_SLIDES[heroIdx].tag}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-light mt-2">
                    {HERO_SLIDES[heroIdx].title}
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setHeroIdx(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        heroIdx === idx ? "w-8 bg-[#D6B477]" : "w-2 bg-[#FFF8EF]/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Two Supporting Patisserie Cards */}
            <Link
              href="/category/indian-fusion-desserts"
              className="col-span-6 group relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#D6B477]/50 shadow-lg"
            >
              <img
                src="/images/fusion-rasmalai-cake.jpg"
                alt="Indian Fusion Desserts"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#38231E]/85 via-[#38231E]/20 to-transparent flex flex-col justify-end p-4 text-[#FFF8EF]">
                <span className="text-[10px] uppercase tracking-widest text-[#D6B477]">Signature Edit</span>
                <p className="font-serif text-lg sm:text-xl font-medium">Indian Fusion →</p>
              </div>
            </Link>

            <Link
              href="/gift-hampers"
              className="col-span-6 group relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#D6B477]/50 shadow-lg"
            >
              <img
                src="/images/hamper-luxury.jpg"
                alt="Luxury Gift Hampers"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#38231E]/85 via-[#38231E]/20 to-transparent flex flex-col justify-end p-4 text-[#FFF8EF]">
                <span className="text-[10px] uppercase tracking-widest text-[#D6B477]">Festive Gifting</span>
                <p className="font-serif text-lg sm:text-xl font-medium">Keepsake Hampers →</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* D. SHOP BY CATEGORY — ARCHED PATISSERIE WINDOWS */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B87945] font-semibold">
              Curated Vitrine
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#38231E] mt-1">
              Shop by <span className="italic text-[#581C2B]">Category</span>
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs uppercase tracking-[0.2em] text-[#581C2B] font-semibold flex items-center gap-2 hover:gap-3 transition-all"
          >
            View All 14 Collections <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-5">
          {CATEGORIES.slice(0, 7).map((cat) => (
            <Link key={cat.id} href={`/category/${cat.slug}`} className="group flex flex-col items-center text-center">
              <div className="relative w-full aspect-[3/4] rounded-t-full rounded-b-2xl overflow-hidden bg-[#F9EFE2] border-2 border-[#D6B477]/35 group-hover:border-[#581C2B] p-1.5 transition-all duration-500 shadow-sm group-hover:shadow-lg">
                <div className="w-full h-full rounded-t-full rounded-b-xl overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#38231E] group-hover:text-[#581C2B] mt-3 leading-snug">
                {cat.name}
              </h3>
              <span className="text-[10px] text-[#B87945] uppercase tracking-wider mt-0.5">
                {cat.count} Creations
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* E. SIGNATURE COLLECTION */}
      <section className="bg-[#F9EFE2]/80 border-y border-[#D6B477]/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#B87945] font-semibold">
                House Favourites
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#38231E] mt-1">
                The Signature <span className="italic text-[#581C2B]">Collection</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["All", "Eggless", "Chocolate", "Indian Fusion", "Under ₹1,000"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSigFilter(tab)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] border transition-colors ${
                    sigFilter === tab
                      ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B] shadow-sm"
                      : "bg-white text-[#38231E] border-[#D6B477]/40 hover:border-[#581C2B]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredSignature.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full border border-[#581C2B] text-[#581C2B] hover:bg-[#581C2B] hover:text-[#FFF8EF] text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              Browse Complete Patisserie <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* F. INDIAN FUSION COLLECTION */}
      <section className="indian-jaali-bg text-[#FFF8EF] py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block px-4 py-1 rounded-full border border-[#D6B477]/40 text-[11px] uppercase tracking-[0.28em] text-[#D6B477] font-semibold">
              Heirloom Mithai Meets Luxury Patisserie
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl font-light mt-4">
              The Indian <span className="italic text-[#D6B477]">Fusion</span> Atelier
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#FFF8EF]/80 leading-relaxed">
              Pampore saffron-soaked Rasmalai Tres Leches, Gulab Jamun Cardamom Cheesecake, Banarasi Paan bonbons &amp; Ratnagiri Alphonso creations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FUSION_HIGHLIGHTS.map((item) => {
              const matched = PRODUCTS.find((p) => p.slug === item.slug);
              return (
                <div
                  key={item.name}
                  className="group bg-[#FFF8EF]/5 border border-[#D6B477]/30 hover:border-[#D6B477] rounded-2xl p-4 transition-all duration-300 flex gap-4 items-center"
                >
                  <Link href={`/product/${item.slug}`} className="w-24 h-28 shrink-0 overflow-hidden rounded-t-full rounded-b-xl border border-[#D6B477]/40">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link href={`/product/${item.slug}`}>
                      <h3 className="font-serif text-xl font-semibold text-[#FFF8EF] group-hover:text-[#D6B477] transition-colors">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-[#FFF8EF]/70 mt-1">{item.note}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="font-serif text-lg text-[#D6B477]">
                        ₹{(matched?.price || 2250).toLocaleString("en-IN")}
                      </span>
                      {matched && (
                        <button
                          type="button"
                          onClick={() => {
                            addToCart({
                              productId: matched.id,
                              name: matched.name,
                              image: matched.images[0],
                              variantLabel: matched.variants[0]?.label || "Standard",
                              price: matched.price,
                              quantity: 1,
                              dietary: matched.dietary[0],
                            });
                            setIsCartOpen(true);
                          }}
                          className="px-3 py-1 rounded-full bg-[#D6B477]/20 hover:bg-[#D6B477] hover:text-[#38231E] text-[11px] uppercase tracking-wider text-[#FFF8EF] transition-colors"
                        >
                          + Add
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/category/indian-fusion-desserts"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#D6B477] hover:bg-[#FFF8EF] text-[#38231E] text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              Explore All Indian Fusion Creations <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* G. CUSTOM CAKE STUDIO — LUXURY EDITORIAL SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-gradient-to-br from-[#F9EFE2] via-[#FFF8EF] to-[#F7E9E6] rounded-3xl border border-[#D6B477]/50 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-[0_20px_50px_-20px_rgba(88,28,43,0.14)]">
          {/* Left: Real Editorial Cake Showcase with Interactive Flavour Switcher */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#D6B477]/60 shadow-xl bg-[#38231E]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={miniFlavourIdx}
                  src={MINI_FLAVOUR_PREVIEW[miniFlavourIdx].image}
                  alt={MINI_FLAVOUR_PREVIEW[miniFlavourIdx].name}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#38231E]/90 via-[#38231E]/20 to-transparent flex flex-col justify-end p-5 text-[#FFF8EF]">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#D6B477] font-semibold">
                  Bespoke Finish Preview
                </span>
                <p className="font-serif text-2xl font-medium mt-0.5">
                  {MINI_FLAVOUR_PREVIEW[miniFlavourIdx].name}
                </p>
                <p className="text-xs text-[#FFF8EF]/75">{MINI_FLAVOUR_PREVIEW[miniFlavourIdx].note}</p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {MINI_FLAVOUR_PREVIEW.map((fl, i) => (
                    <button
                      key={fl.name}
                      type="button"
                      onClick={() => setMiniFlavourIdx(i)}
                      className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider transition-all ${
                        miniFlavourIdx === i
                          ? "bg-[#D6B477] text-[#38231E] font-semibold"
                          : "bg-[#FFF8EF]/15 text-[#FFF8EF] hover:bg-[#FFF8EF]/25"
                      }`}
                    >
                      {fl.name.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B87945] font-semibold">
              Bespoke Cake Atelier
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#38231E] leading-tight">
              Imagine It. <span className="italic text-[#581C2B]">We&apos;ll Sculpt It.</span>
            </h2>
            <p className="text-base text-[#38231E]/80 leading-relaxed">
              Design your celebration centrepiece with our 8-step Cake Studio—complete with live visual preview and instant pricing—or explore curated concepts in our AI Cake Designer.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <Link
                href="/custom-cake"
                className="p-5 rounded-2xl bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] transition-colors flex flex-col justify-between gap-4 shadow-md"
              >
                <CakeSlice className="w-6 h-6 text-[#D6B477]" />
                <div>
                  <h3 className="font-serif text-xl font-semibold">Build Your Own Cake</h3>
                  <p className="text-xs text-[#FFF8EF]/75 mt-1">8-step interactive studio with live preview</p>
                </div>
              </Link>

              <Link
                href="/ai-designer"
                className="p-5 rounded-2xl bg-white hover:bg-[#EBCBC6]/35 border border-[#D6B477]/50 text-[#38231E] transition-colors flex flex-col justify-between gap-4"
              >
                <Wand2 className="w-6 h-6 text-[#581C2B]" />
                <div>
                  <h3 className="font-serif text-xl font-semibold">AI Cake Designer</h3>
                  <p className="text-xs text-[#38231E]/75 mt-1">Explore concept boards by occasion &amp; palette</p>
                </div>
              </Link>
            </div>

            <div className="pt-1">
              <Link
                href="/dessert-quiz"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#581C2B] font-semibold underline underline-offset-4"
              >
                <Sparkles className="w-4 h-4 text-[#B87945]" />
                Not sure what to pick? Take the Dessert Personality Quiz →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* H. FRESHLY BAKED TODAY */}
      <section className="bg-[#EBCBC6]/35 border-y border-[#D6B477]/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#581C2B] font-semibold">
                Small-Batch Morning Bake
              </p>
              <h2 className="font-serif text-4xl font-light text-[#38231E] mt-1">
                Freshly Baked <span className="italic text-[#581C2B]">Today</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-[#38231E] text-[#FFF8EF] border border-[#D6B477]/40 shadow-sm">
              <Clock className="w-4 h-4 text-[#D6B477]" />
              <span className="text-xs uppercase tracking-wider">Same-Day Batch Closes In</span>
              <span className="font-mono text-sm font-semibold text-[#D6B477]">{formatTimer(secondsLeft)}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {freshToday.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl border border-[#D6B477]/35 p-4 flex flex-col justify-between hover:shadow-lg transition-shadow">
                <div>
                  <Link href={`/product/${p.slug}`} className="block relative aspect-[4/3] overflow-hidden rounded-xl mb-3">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-[#581C2B] text-[#FFF8EF] text-[10px] uppercase tracking-wider">
                      Fresh Batch
                    </span>
                  </Link>
                  <h3 className="font-serif text-lg font-semibold text-[#38231E]">{p.name}</h3>
                  <p className="text-xs text-[#B87945] mt-0.5">Only {p.stockToday || 3} left today</p>
                  <div className="w-full h-1.5 rounded-full bg-[#EBCBC6] mt-2 overflow-hidden">
                    <div
                      className="h-full bg-[#581C2B] rounded-full"
                      style={{ width: `${Math.min(100, ((p.stockToday || 3) / 10) * 100)}%` }}
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-serif text-lg font-semibold text-[#581C2B]">
                    ₹{p.price.toLocaleString("en-IN")}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart({
                        productId: p.id,
                        name: p.name,
                        image: p.images[0],
                        variantLabel: p.variants[0]?.label || "Standard",
                        price: p.price,
                        quantity: 1,
                        dietary: p.dietary[0],
                      });
                      setIsCartOpen(true);
                    }}
                    className="px-4 py-2 rounded-full bg-[#38231E] hover:bg-[#581C2B] text-[#FFF8EF] text-[11px] uppercase tracking-wider transition-colors"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* I. INTERACTIVE PATISSERIE VISUAL COLLAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B87945] font-semibold">
              Atelier Lookbook
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#38231E] mt-1">
              Moments in <span className="italic text-[#581C2B]">Sugar &amp; Gold</span>
            </h2>
          </div>
          <Link href="/occasions" className="text-xs uppercase tracking-[0.2em] text-[#581C2B] font-semibold">
            Plan Your Celebration →
          </Link>
        </div>

        {/* Pure Image Asymmetric Bento Collage */}
        {(() => {
          const collagePhotos = [
            { src: "/images/hero-patisserie.jpg", title: "Parisian Vitrine", span: "col-span-2 row-span-2" },
            { src: "/images/chocolates-pralines.jpg", title: "Hand-Painted Bonbons", span: "col-span-1 row-span-1" },
            { src: "/images/cheesecake-burnt.jpg", title: "San Sebastián Basque", span: "col-span-1 row-span-1" },
            { src: "/images/fusion-motichoor.jpg", title: "Festive Motichoor", span: "col-span-1 row-span-2" },
            { src: "/images/pastry-french-entremet.jpg", title: "Caramel Mille-Feuille", span: "col-span-1 row-span-1" },
            { src: "/images/craft-chocolate.jpg", title: "70% Couverture", span: "col-span-2 row-span-1" },
            { src: "/images/cake-wedding-tiered.jpg", title: "Couture Wedding Tiers", span: "col-span-1 row-span-1" },
          ];
          return (
            <>
              <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] sm:auto-rows-[200px] gap-4">
                {collagePhotos.map((photo, idx) => (
                  <motion.button
                    key={photo.src}
                    type="button"
                    whileHover={{ scale: 0.985 }}
                    onClick={() => setCollageActive(idx)}
                    className={`${photo.span} group relative overflow-hidden rounded-2xl border border-[#D6B477]/35 bg-[#38231E] shadow-sm cursor-pointer`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-[#38231E]/0 group-hover:bg-[#38231E]/35 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity px-4 py-1.5 rounded-full bg-[#FFF8EF]/95 text-[#38231E] text-[11px] uppercase tracking-widest font-medium shadow">
                        {photo.title}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Interactive Lightbox */}
              <AnimatePresence>
                {collageActive !== null && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setCollageActive(null)}
                    className="fixed inset-0 z-50 bg-[#38231E]/85 backdrop-blur-sm flex items-center justify-center p-4"
                  >
                    <motion.div
                      initial={{ scale: 0.94, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.94, opacity: 0 }}
                      onClick={(e) => e.stopPropagation()}
                      className="max-w-3xl w-full bg-[#FFF8EF] rounded-3xl overflow-hidden border-2 border-[#D6B477] shadow-2xl"
                    >
                      <div className="relative aspect-[16/10] bg-[#38231E]">
                        <img
                          src={collagePhotos[collageActive].src}
                          alt={collagePhotos[collageActive].title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-[#B87945] font-semibold">
                            Atelier Lookbook ({collageActive + 1}/{collagePhotos.length})
                          </p>
                          <p className="font-serif text-2xl font-semibold text-[#38231E]">
                            {collagePhotos[collageActive].title}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setCollageActive((prev) =>
                                prev === null ? 0 : (prev - 1 + collagePhotos.length) % collagePhotos.length
                              )
                            }
                            className="px-4 py-2 rounded-full border border-[#D6B477] text-xs uppercase tracking-wider hover:bg-[#F9EFE2]"
                          >
                            Prev
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setCollageActive((prev) =>
                                prev === null ? 0 : (prev + 1) % collagePhotos.length
                              )
                            }
                            className="px-4 py-2 rounded-full bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-wider"
                          >
                            Next
                          </button>
                          <button
                            type="button"
                            onClick={() => setCollageActive(null)}
                            className="px-4 py-2 rounded-full border border-[#38231E]/30 text-xs uppercase tracking-wider"
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          );
        })()}
      </section>

      {/* J. OUR CRAFTSMANSHIP */}
      <section className="bg-[#38231E] text-[#FFF8EF] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#D6B477] font-semibold">
              Atelier Craftsmanship
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light leading-tight">
              72 Hours of Patience in Every <span className="italic text-[#EBCBC6]">Crumb &amp; Glaze</span>
            </h2>
            <p className="text-sm sm:text-base text-[#FFF8EF]/80 leading-relaxed">
              We never use premixes, synthetic essences, or shortening. Our pastry chefs temper 70% Valrhona couverture on Carrara marble, laminate Normandy cultured butter over three days, and steep whole Kashmiri saffron threads overnight.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#D6B477]/25">
              <div>
                <p className="font-serif text-3xl text-[#D6B477]">100%</p>
                <p className="text-xs text-[#FFF8EF]/70 mt-1">Couverture Chocolate</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#D6B477]">19°C</p>
                <p className="text-xs text-[#FFF8EF]/70 mt-1">Marble Tempering Room</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#D6B477]">0</p>
                <p className="text-xs text-[#FFF8EF]/70 mt-1">Artificial Preservatives</p>
              </div>
            </div>
            <Link
              href="/our-story"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#D6B477] text-[#D6B477] hover:bg-[#D6B477] hover:text-[#38231E] text-xs uppercase tracking-[0.2em] transition-colors"
            >
              Read Our Story &amp; Virtual Tour <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-12 gap-4">
            <div className="col-span-7 aspect-[4/5] overflow-hidden rounded-t-full rounded-b-2xl border-2 border-[#D6B477]/40">
              <img src="/images/craft-pastry-chef.jpg" alt="Master pastry chef" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-5 flex flex-col gap-4 pt-8">
              <div className="aspect-square overflow-hidden rounded-2xl border border-[#D6B477]/30">
                <img src="/images/craft-chocolate.jpg" alt="Tempering dark chocolate" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#D6B477]/30">
                <img src="/images/pastry-french-entremet.jpg" alt="Laminated French pastries" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* K. CUSTOMER EXPERIENCES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#B87945] font-semibold">
            Celebration Stories
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#38231E] mt-1">
            Words from Our <span className="italic text-[#581C2B]">Patrons</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white rounded-2xl border border-[#D6B477]/35 p-6 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#D6B477] text-[#D6B477]" />
                  ))}
                </div>
                <p className="font-serif text-lg italic text-[#38231E] leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[#EBCBC6]/50">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border border-[#D6B477]" />
                <div>
                  <p className="text-sm font-semibold text-[#38231E]">{t.name}</p>
                  <p className="text-xs text-[#B87945]">{t.occasion} • {t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* L. INSTAGRAM GALLERY — EDITORIAL STAGGERED ATELIER FEED */}
      <section id="instagram" className="bg-[#F9EFE2] py-20 border-t border-[#D6B477]/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#D6B477]/50 text-[10px] uppercase tracking-[0.24em] text-[#581C2B] font-semibold">
                <Camera className="w-3.5 h-3.5 text-[#B87945]" /> @cremeandcrust.india
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#38231E] mt-3">
                From the <span className="italic text-[#581C2B]">Atelier Feed</span>
              </h2>
            </div>
            <Link
              href="/gallery"
              className="px-6 py-2.5 rounded-full border border-[#581C2B] text-[#581C2B] hover:bg-[#581C2B] hover:text-[#FFF8EF] text-xs uppercase tracking-[0.18em] font-semibold transition-colors w-fit"
            >
              View Celebration Gallery →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 pb-4">
            {[
              { src: "/images/hero-patisserie.jpg", caption: "Morning Vitrine", likes: "428", offset: "lg:-translate-y-2" },
              { src: "/images/fusion-rasmalai-cake.jpg", caption: "Saffron Tres Leches", likes: "612", offset: "lg:translate-y-3" },
              { src: "/images/pastry-french-entremet.jpg", caption: "72-Hr Mille-Feuille", likes: "389", offset: "lg:-translate-y-1" },
              { src: "/images/chocolates-pralines.jpg", caption: "Paan & Gold Bonbons", likes: "514", offset: "lg:translate-y-4" },
              { src: "/images/cheesecake-burnt.jpg", caption: "Basque Berry", likes: "745", offset: "lg:-translate-y-2" },
              { src: "/images/craft-chocolate.jpg", caption: "Marble Tempering", likes: "492", offset: "lg:translate-y-2" },
            ].map((post, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -8, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
                className={post.offset}
              >
                <Link
                  href="/gallery"
                  className="block group bg-white p-2 rounded-2xl border border-[#D6B477]/40 shadow-sm hover:shadow-xl transition-shadow duration-500"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                    <img
                      src={post.src}
                      alt={post.caption}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#38231E]/85 via-[#38231E]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 text-[#FFF8EF]">
                      <p className="font-serif text-sm font-medium">{post.caption}</p>
                      <p className="text-[10px] text-[#D6B477] mt-0.5">♥ {post.likes} likes</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
