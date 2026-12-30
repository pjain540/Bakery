"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/collections";
import { ProductCard } from "@/components/ProductCard";
import { PageBanner } from "@/components/PageBanner";

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedFlavour, setSelectedFlavour] = useState<string>("All");
  const [maxPrice, setMaxPrice] = useState<number>(15000);
  const [minRating, setMinRating] = useState<number>(0);
  const [egglessOnly, setEgglessOnly] = useState(false);
  const [sugarFreeOnly, setSugarFreeOnly] = useState(false);
  const [badgeFilter, setBadgeFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [mobileFilters, setMobileFilters] = useState(false);

  const flavours = useMemo(
    () => ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.flavour)))],
    []
  );

  const filtered = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (search.trim()) {
        const q = search.toLowerCase();
        const match =
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.flavour.toLowerCase().includes(q);
        if (!match) return false;
      }
      if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
      if (selectedFlavour !== "All" && p.flavour !== selectedFlavour) return false;
      if (p.price > maxPrice) return false;
      if (p.rating < minRating) return false;
      if (egglessOnly && !p.dietary.includes("Eggless")) return false;
      if (sugarFreeOnly && !p.dietary.includes("Sugar-Free")) return false;
      if (badgeFilter !== "All" && p.badge !== badgeFilter) return false;
      return true;
    });

    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "rating") return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, selectedCategory, selectedFlavour, maxPrice, minRating, egglessOnly, sugarFreeOnly, badgeFilter, sortBy]);

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSelectedFlavour("All");
    setMaxPrice(15000);
    setMinRating(0);
    setEgglessOnly(false);
    setSugarFreeOnly(false);
    setBadgeFilter("All");
  };

  const FilterPanel = (
    <div className="space-y-6 text-sm">
      <div>
        <label className="block text-[11px] uppercase tracking-[0.2em] text-[#B87945] font-semibold mb-2">
          Search Patisserie
        </label>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#38231E]/50" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rasmalai, Truffle, Macaron..."
            className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#D6B477]/40 text-xs focus:outline-none focus:border-[#581C2B]"
          />
        </div>
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#B87945] font-semibold mb-2">Category</p>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full bg-white border border-[#D6B477]/40 px-3 py-2.5 text-xs focus:outline-none"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#B87945] font-semibold mb-2">Flavour Profile</p>
        <select
          value={selectedFlavour}
          onChange={(e) => setSelectedFlavour(e.target.value)}
          className="w-full bg-white border border-[#D6B477]/40 px-3 py-2.5 text-xs focus:outline-none"
        >
          {flavours.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>

      <div>
        <div className="flex justify-between text-[11px] uppercase tracking-[0.2em] text-[#B87945] font-semibold mb-2">
          <span>Max Price</span>
          <span className="text-[#581C2B]">₹{maxPrice.toLocaleString("en-IN")}</span>
        </div>
        <input
          type="range"
          min={1000}
          max={15000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#581C2B]"
        />
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#B87945] font-semibold mb-2">Dietary &amp; Curations</p>
        <div className="space-y-2 text-xs">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={egglessOnly} onChange={(e) => setEgglessOnly(e.target.checked)} className="accent-[#581C2B]" />
            <span>100% Eggless Only</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={sugarFreeOnly} onChange={(e) => setSugarFreeOnly(e.target.checked)} className="accent-[#581C2B]" />
            <span>Sugar-Free Options</span>
          </label>
        </div>
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#B87945] font-semibold mb-2">Collection Edit</p>
        <div className="flex flex-wrap gap-1.5">
          {["All", "Bestseller", "New Arrival", "Limited Edition", "Freshly Baked"].map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBadgeFilter(b)}
              className={`px-2.5 py-1 text-[11px] border ${
                badgeFilter === b
                  ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B]"
                  : "bg-white text-[#38231E] border-[#D6B477]/40"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#B87945] font-semibold mb-2">Minimum Rating</p>
        <div className="flex gap-2">
          {[0, 4.5, 4.8, 4.9].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setMinRating(r)}
              className={`px-2.5 py-1 text-[11px] border ${
                minRating === r ? "bg-[#38231E] text-[#FFF8EF]" : "bg-white border-[#D6B477]/40"
              }`}
            >
              {r === 0 ? "Any" : `${r}+ ★`}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={resetFilters}
        className="w-full py-2.5 border border-[#38231E] text-xs uppercase tracking-wider hover:bg-[#38231E] hover:text-[#FFF8EF] transition-colors"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Shop All Creations"
        subtitle="Complete Collection — handcrafted cakes, pastries, Indian fusion desserts, chocolates & hampers."
        image="/images/hero-patisserie.jpg"
        backHref="/"
        backLabel="Back to Home"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Controls */}
      <div className="border-b border-[#D6B477]/30 pb-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#38231E]/70">
          Explore our signature collection or refine by flavour, price &amp; dietary preference.
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFilters(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2.5 border border-[#38231E] text-xs uppercase tracking-wider"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="bg-white border border-[#D6B477]/40 px-4 py-2.5 text-xs uppercase tracking-wider focus:outline-none"
          >
            <option value="featured">Sort: Atelier Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="hidden lg:block lg:col-span-3 bg-[#F9EFE2]/70 p-6 border border-[#D6B477]/30 h-fit sticky top-28">
          {FilterPanel}
        </aside>

        <div className="lg:col-span-9">
          <p className="text-xs text-[#38231E]/70 mb-5">
            Showing <strong className="text-[#581C2B]">{filtered.length}</strong> handcrafted creations
          </p>

          {filtered.length === 0 ? (
            <div className="text-center py-20 bg-[#F9EFE2]/50 border border-[#D6B477]/30">
              <p className="font-serif text-2xl text-[#38231E]">No desserts match these filters</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-6 py-2.5 bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-wider"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFilters && (
        <div className="fixed inset-0 z-50 bg-[#38231E]/60 flex justify-end lg:hidden" onClick={() => setMobileFilters(false)}>
          <div className="w-80 bg-[#FFF8EF] h-full p-6 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#D6B477]/30">
              <span className="font-serif text-xl font-semibold">Refine Collection</span>
              <button type="button" onClick={() => setMobileFilters(false)}><X className="w-5 h-5" /></button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
