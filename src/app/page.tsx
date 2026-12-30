"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CakeSlice,
  Camera,
  ChevronDown,
  Clock,
  Sparkles,
  Star,
  Wand2,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES, OCCASIONS, TESTIMONIALS } from "@/data/collections";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";

const HERO_SLIDES = [
  {
    image: "/images/hero-patisserie.jpg",
    caption: "Atelier Bandra • Valrhona & Pampore Saffron",
  },
  {
    image: "/images/pastry-french-entremet.jpg",
    caption: "70% Single-Origin Noir & Laminated Entremets",
  },
  {
    image: "/images/fusion-rasmalai-cake.jpg",
    caption: "Indo-French Heritage • Royal Rasmalai Tres Leches",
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

export default function HomePage() {
  const { addToCart, setIsCartOpen } = useStore();
  const [heroIdx, setHeroIdx] = useState(0);

  // Signature Collection filters
  const [sigFilter, setSigFilter] = useState<"All" | "Eggless" | "Chocolate" | "Indian Fusion" | "Under ₹2,000">("All");

  // Limited-edition countdown
  const [secondsLeft, setSecondsLeft] = useState(14280); // ~3h 58m

  useEffect(() => {
    const heroTimer = setInterval(() => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(heroTimer);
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
      if (sigFilter === "Under ₹2,000") return p.price < 2000;
      return true;
    }).slice(0, 4);
  }, [sigFilter]);

  const freshToday = useMemo(() => PRODUCTS.filter((p) => p.isFreshToday).slice(0, 4), []);

  return (
    <div className="bg-[#FFF8EF] text-[#38231E]">
      {/* C. CINEMATIC FULL-SCREEN HERO */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#38231E]">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroIdx}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={HERO_SLIDES[heroIdx].image}
              alt="Crème & Crust luxury patisserie"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#38231E]/90 via-[#38231E]/65 to-[#38231E]/25" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="h-[1px] w-10 bg-[#D6B477]" />
              <span className="text-[11px] uppercase tracking-[0.32em] text-[#D6B477] font-medium">
                {HERO_SLIDES[heroIdx].caption}
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[#FFF8EF] leading-[1.06] tracking-tight">
              Life is Sweeter with a Little{" "}
              <span className="italic text-[#D6B477] font-normal">Indulgence.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#FFF8EF]/85 font-light leading-relaxed max-w-xl">
              Handcrafted delicacies, unforgettable flavours and extraordinary moments, baked with love.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="group px-8 py-4 bg-[#D6B477] hover:bg-[#FFF8EF] text-[#38231E] text-xs uppercase tracking-[0.22em] font-semibold flex items-center gap-2.5 transition-all duration-300"
              >
                Explore Our Collection
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/custom-cake"
                className="px-8 py-4 border border-[#D6B477] text-[#FFF8EF] hover:bg-[#581C2B] hover:border-[#581C2B] text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300"
              >
                Create Your Dream Cake
              </Link>
            </div>

            {/* Slide dots */}
            <div className="mt-12 flex items-center gap-2.5">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setHeroIdx(i)}
                  aria-label={`Hero slide ${i + 1}`}
                  className={`h-1 transition-all duration-300 ${
                    heroIdx === i ? "w-10 bg-[#D6B477]" : "w-4 bg-[#FFF8EF]/40"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#categories"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-[#FFF8EF]/75 hover:text-[#D6B477] transition-colors"
        >
          <span className="text-[10px] uppercase tracking-[0.28em]">Discover</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </section>

      {/* D. SHOP BY CATEGORY */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B87945] font-semibold">
              Curated Vitrine
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#38231E] mt-2">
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

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {CATEGORIES.slice(0, 7).map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-sm bg-[#F9EFE2] border border-[#D6B477]/25"
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#38231E]/90 via-[#38231E]/25 to-transparent flex flex-col justify-end p-3.5">
                <span className="text-[10px] text-[#D6B477] uppercase tracking-wider">
                  {cat.count} Creations
                </span>
                <h3 className="font-serif text-base sm:text-lg font-medium text-[#FFF8EF] leading-snug mt-0.5">
                  {cat.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* E. SIGNATURE COLLECTION */}
      <section className="bg-[#F9EFE2]/70 border-y border-[#D6B477]/25 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#B87945] font-semibold">
                House Favourites
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#38231E] mt-2">
                The Signature <span className="italic text-[#581C2B]">Collection</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["All", "Eggless", "Chocolate", "Indian Fusion", "Under ₹2,000"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSigFilter(tab)}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.16em] border transition-colors ${
                    sigFilter === tab
                      ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B]"
                      : "bg-[#FFF8EF] text-[#38231E] border-[#D6B477]/40 hover:border-[#581C2B]"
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
              className="inline-flex items-center gap-2.5 px-9 py-4 border border-[#581C2B] text-[#581C2B] hover:bg-[#581C2B] hover:text-[#FFF8EF] text-xs uppercase tracking-[0.22em] font-semibold transition-colors"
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
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#D6B477] font-semibold">
              Heirloom Mithai Meets Haute Pâtisserie
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl font-light mt-3">
              The Indian <span className="italic text-[#D6B477]">Fusion</span> Atelier
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#FFF8EF]/80 leading-relaxed">
              From Pampore saffron-soaked Rasmalai Tres Leches and Gulab Jamun Cardamom Cheesecake to Banarasi Paan bonbons and Ratnagiri Alphonso creations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FUSION_HIGHLIGHTS.map((item) => {
              const matched = PRODUCTS.find((p) => p.slug === item.slug);
              return (
                <div
                  key={item.name}
                  className="group bg-[#FFF8EF]/5 border border-[#D6B477]/30 hover:border-[#D6B477] p-4 transition-all duration-300 flex gap-4 items-center"
                >
                  <Link href={`/product/${item.slug}`} className="w-24 h-28 shrink-0 overflow-hidden rounded-sm">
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
                          className="text-[11px] uppercase tracking-wider text-[#FFF8EF] underline underline-offset-4 hover:text-[#D6B477]"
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
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#D6B477] hover:bg-[#FFF8EF] text-[#38231E] text-xs uppercase tracking-[0.22em] font-semibold transition-colors"
            >
              Explore All Indian Fusion Creations <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* G. CUSTOM CAKE STUDIO & AI DESIGNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/5] overflow-hidden rounded-sm border border-[#D6B477]/40">
              <img
                src="/images/cake-wedding-tiered.jpg"
                alt="Custom Bespoke Cake Studio"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#581C2B] text-[#FFF8EF] p-6 max-w-xs border border-[#D6B477]/50 shadow-xl">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#D6B477]">8-Step Live Preview</p>
              <p className="font-serif text-xl mt-1">
                Shape, tier, sponge, frosting, toppings &amp; custom inscription.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-8 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B87945] font-semibold">
              Bespoke Cake Atelier
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#38231E] leading-tight">
              Imagine It. <span className="italic text-[#581C2B]">We&apos;ll Sculpt It.</span>
            </h2>
            <p className="text-base text-[#38231E]/80 leading-relaxed">
              Design your celebration centrepiece with our interactive 8-step Cake Studio—complete with live visual preview and instant pricing—or explore curated concepts in our AI Cake Designer Demo.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <Link
                href="/custom-cake"
                className="p-5 bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] transition-colors flex flex-col justify-between gap-4"
              >
                <CakeSlice className="w-6 h-6 text-[#D6B477]" />
                <div>
                  <h3 className="font-serif text-xl font-semibold">Build Your Own Cake</h3>
                  <p className="text-xs text-[#FFF8EF]/75 mt-1">8-step interactive studio with live preview</p>
                </div>
              </Link>

              <Link
                href="/ai-designer"
                className="p-5 bg-[#F9EFE2] hover:bg-[#EBCBC6]/50 border border-[#D6B477]/50 text-[#38231E] transition-colors flex flex-col justify-between gap-4"
              >
                <Wand2 className="w-6 h-6 text-[#581C2B]" />
                <div>
                  <h3 className="font-serif text-xl font-semibold">AI Cake Designer</h3>
                  <p className="text-xs text-[#38231E]/75 mt-1">Explore concept boards by occasion &amp; palette</p>
                </div>
              </Link>
            </div>

            <div className="pt-2">
              <Link
                href="/dessert-quiz"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#581C2B] font-semibold underline underline-offset-4"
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

            <div className="inline-flex items-center gap-3 px-5 py-3 bg-[#38231E] text-[#FFF8EF] border border-[#D6B477]/40">
              <Clock className="w-4 h-4 text-[#D6B477]" />
              <span className="text-xs uppercase tracking-wider">Same-Day Batch Closes In</span>
              <span className="font-mono text-sm font-semibold text-[#D6B477]">{formatTimer(secondsLeft)}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {freshToday.map((p) => (
              <div key={p.id} className="bg-[#FFF8EF] border border-[#D6B477]/35 p-4 flex flex-col justify-between">
                <div>
                  <Link href={`/product/${p.slug}`} className="block relative aspect-[4/3] overflow-hidden rounded-sm mb-3">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-2 left-2 px-2.5 py-1 bg-[#581C2B] text-[#FFF8EF] text-[10px] uppercase tracking-wider">
                      Fresh Batch
                    </span>
                  </Link>
                  <h3 className="font-serif text-lg font-semibold text-[#38231E]">{p.name}</h3>
                  <p className="text-xs text-[#B87945] mt-0.5">Only {p.stockToday || 3} left today</p>
                  <div className="w-full h-1 bg-[#EBCBC6] mt-2 overflow-hidden">
                    <div
                      className="h-full bg-[#581C2B]"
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
                    className="px-4 py-2 bg-[#38231E] hover:bg-[#581C2B] text-[#FFF8EF] text-[11px] uppercase tracking-wider transition-colors"
                  >
                    Reserve Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* I. OCCASION COLLECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B87945] font-semibold">
              Every Milestone, Celebrated
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#38231E] mt-2">
              Shop by <span className="italic text-[#581C2B]">Occasion</span>
            </h2>
          </div>
          <Link href="/occasions" className="text-xs uppercase tracking-[0.2em] text-[#581C2B] font-semibold">
            Open Occasion Celebration Planner →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {OCCASIONS.slice(0, 8).map((occ) => (
            <Link
              key={occ.name}
              href={occ.href}
              className="group relative aspect-[16/11] overflow-hidden rounded-sm border border-[#D6B477]/25"
            >
              <img
                src={occ.image}
                alt={occ.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#38231E]/85 via-[#38231E]/30 to-transparent flex flex-col justify-end p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D6B477]">{occ.subtitle}</p>
                <h3 className="font-serif text-xl text-[#FFF8EF] font-medium">{occ.name}</h3>
              </div>
            </Link>
          ))}
        </div>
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
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#D6B477] text-[#D6B477] hover:bg-[#D6B477] hover:text-[#38231E] text-xs uppercase tracking-[0.2em] transition-colors"
            >
              Read Our Story &amp; Virtual Tour <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-12 gap-4">
            <div className="col-span-7 aspect-[4/5] overflow-hidden rounded-sm">
              <img src="/images/craft-pastry-chef.jpg" alt="Master pastry chef" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-5 flex flex-col gap-4 pt-8">
              <div className="aspect-square overflow-hidden rounded-sm">
                <img src="/images/craft-chocolate.jpg" alt="Tempering dark chocolate" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-sm">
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
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#38231E] mt-2">
            Words from Our <span className="italic text-[#581C2B]">Patrons</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white/80 border border-[#D6B477]/30 p-6 flex flex-col justify-between">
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
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[#D6B477]/20">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-[#38231E]">{t.name}</p>
                  <p className="text-xs text-[#B87945]">{t.occasion} • {t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* L. INSTAGRAM GALLERY */}
      <section id="instagram" className="bg-[#F9EFE2] py-20 border-t border-[#D6B477]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#B87945] font-semibold flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5" /> @cremeandcrust.india
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#38231E] mt-1">
                From the Atelier Feed
              </h2>
            </div>
            <Link href="/gallery" className="text-xs uppercase tracking-[0.2em] text-[#581C2B] font-semibold">
              View Celebration Gallery →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              "/images/hero-patisserie.jpg",
              "/images/fusion-rasmalai-cake.jpg",
              "/images/macarons-luxury.jpg",
              "/images/chocolates-pralines.jpg",
              "/images/cheesecake-burnt.jpg",
              "/images/hamper-luxury.jpg",
            ].map((src, i) => (
              <Link key={i} href="/gallery" className="group relative aspect-square overflow-hidden">
                <img
                  src={src}
                  alt={`Atelier feed ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#581C2B]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Camera className="w-6 h-6 text-[#FFF8EF]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
