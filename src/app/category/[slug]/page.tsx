"use client";

import React, { use } from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { ArrowLeft } from "lucide-react";

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const category = CATEGORIES.find((c) => c.slug === slug);

  const items = category
    ? PRODUCTS.filter((p) => {
        if (category.name === "Eggless Collection") return p.dietary.includes("Eggless");
        if (category.name === "Indian Fusion Desserts") return p.isIndianFusion || p.category === category.name;
        return p.category === category.name || p.tags.some((t) => category.name.toLowerCase().includes(t.toLowerCase()));
      })
    : PRODUCTS;

  return (
    <div className="bg-[#FFF8EF]">
      {/* Category Hero */}
      <div className="relative h-64 sm:h-72 overflow-hidden bg-[#38231E]">
        <img
          src={category?.image || "/images/hero-patisserie.jpg"}
          alt={category?.name || "Collection"}
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#38231E] via-[#38231E]/50 to-transparent flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-9 w-full">
            <Link href="/shop" className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#D6B477] mb-3">
              <ArrowLeft className="w-3.5 h-3.5" /> All Collections
            </Link>
            <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#FFF8EF]">
              {category?.name || "Atelier Collection"}
            </h1>
            <p className="text-sm text-[#FFF8EF]/80 mt-2 max-w-xl">
              {category?.tagline || "Handcrafted luxury desserts made fresh to order."}
            </p>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {(items.length > 0 ? items : PRODUCTS.slice(0, 8)).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
