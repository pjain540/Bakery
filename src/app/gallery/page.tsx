"use client";

import React, { useState } from "react";
import { TESTIMONIALS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { PageBanner } from "@/components/PageBanner";

const GALLERY_ITEMS = [
  { title: "3-Tier Ivory & Gold Reception", occasion: "Weddings", city: "Mumbai", image: "/images/cake-wedding-tiered.jpg" },
  { title: "Diwali Saffron & Gold Trunk", occasion: "Festivals", city: "New Delhi", image: "/images/hamper-luxury.jpg" },
  { title: "Rasmalai Tres Leches Soirée", occasion: "Festivals", city: "Jaipur", image: "/images/fusion-rasmalai-cake.jpg" },
  { title: "Valrhona Noir 30th Milestone", occasion: "Birthdays", city: "Bengaluru", image: "/images/cake-belgian-truffle.jpg" },
  { title: "Gulab Jamun Cheesecake Table", occasion: "Birthdays", city: "Pune", image: "/images/fusion-gulab-jamun.jpg" },
  { title: "Parisian Macaron Bridal Favours", occasion: "Weddings", city: "Hyderabad", image: "/images/macarons-luxury.jpg" },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.occasion === filter);

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Customer Celebration Gallery"
        subtitle="Weddings, Diwali soirées & milestone birthdays from our patrons across India."
        image="/images/fusion-gulab-jamun.jpg"
        eyebrow="Patron Celebrations"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <p className="text-sm text-[#38231E]/75">Filter by celebration type</p>
        <div className="flex gap-2">
          {["All", "Weddings", "Birthdays", "Festivals"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 text-xs uppercase tracking-wider border ${
                filter === tab ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B]" : "bg-white border-[#D6B477]/40"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div key={item.title} className="bg-white border border-[#D6B477]/35 overflow-hidden group">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <p className="text-[10px] uppercase tracking-widest text-[#B87945]">{item.occasion} • {item.city}</p>
              <h2 className="font-serif text-xl font-semibold text-[#38231E] mt-1">{item.title}</h2>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t) => (
          <div key={t.id} className="bg-[#F9EFE2] p-6 border border-[#D6B477]/30">
            <p className="font-serif italic text-lg text-[#38231E]">&ldquo;{t.quote}&rdquo;</p>
            <p className="text-xs font-semibold text-[#581C2B] mt-4">— {t.name} ({t.city})</p>
          </div>
        ))}
      </div>
      <div className="hidden">{PRODUCTS.length}</div>
      </div>
    </div>
  );
}
