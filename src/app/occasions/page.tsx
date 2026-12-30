"use client";

import React, { useMemo, useState } from "react";
import { Calendar, Sparkles, Users } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { PageBanner } from "@/components/PageBanner";

export default function OccasionsPlannerPage() {
  const [occasion, setOccasion] = useState("Birthday");
  const [date, setDate] = useState("2027-01-20");
  const [guests, setGuests] = useState(20);
  const [budget, setBudget] = useState(8000);
  const [flavour, setFlavour] = useState("Indian Fusion");

  const recommendedKg = useMemo(() => Math.max(0.5, Math.ceil(guests * 0.1 * 2) / 2), [guests]);
  const suggestedProducts = useMemo(() => {
    const primary = PRODUCTS.filter((p) => {
      if (flavour === "Indian Fusion") return p.isIndianFusion || p.category === "Premium Gift Hampers";
      if (flavour === "Chocolate") return p.flavour.toLowerCase().includes("chocolate");
      return true;
    });
    const combined = [...primary, ...PRODUCTS.filter((p) => !primary.includes(p))];
    return combined.slice(0, 6);
  }, [flavour]);

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Occasion Celebration Planner"
        subtitle="Calculate cake weights, dessert boxes & flavour pairings tailored to your guest count."
        image="/images/fusion-rasmalai-cake.jpg"
        eyebrow="Event Concierge"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column (Bigger: 5 cols) — Planner Controls + Celebration Collage */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F9EFE2] border border-[#D6B477]/45 rounded-2xl p-6 sm:p-7 space-y-5 shadow-sm">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B87945] font-semibold">
                  Step 1 • Configure Event
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#38231E] mt-1">
                  Tailor Your Celebration
                </h2>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-2">Occasion</label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full bg-white border border-[#D6B477]/40 rounded-lg p-3 text-sm"
                >
                  <option>Birthday</option>
                  <option>Anniversary</option>
                  <option>Wedding / Engagement</option>
                  <option>Baby Shower</option>
                  <option>Diwali Soirée</option>
                  <option>Corporate Gala</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-2">Celebration Date</label>
                <div className="relative">
                  <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#B87945]" />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-white border border-[#D6B477]/40 rounded-lg pl-9 pr-3 py-3 text-sm"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs uppercase tracking-wider font-semibold mb-2">
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> Guest Count</span>
                  <span className="text-[#581C2B]">{guests} guests</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={150}
                  step={5}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full accent-[#581C2B]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs uppercase tracking-wider font-semibold mb-2">
                  <span>Target Budget</span>
                  <span className="text-[#581C2B]">₹{budget.toLocaleString("en-IN")}</span>
                </div>
                <input
                  type="range"
                  min={2000}
                  max={50000}
                  step={1000}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full accent-[#581C2B]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-2">Preferred Flavour Direction</label>
                <select
                  value={flavour}
                  onChange={(e) => setFlavour(e.target.value)}
                  className="w-full bg-white border border-[#D6B477]/40 rounded-lg p-3 text-sm"
                >
                  <option>Indian Fusion</option>
                  <option>Chocolate</option>
                  <option>French Floral &amp; Fruit</option>
                </select>
              </div>
            </div>

            {/* Celebration Moodboard Collage */}
            <div className="bg-white border border-[#D6B477]/40 rounded-2xl p-4 shadow-sm">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#B87945] font-semibold mb-3">
                {occasion} Table Inspiration
              </p>
              <div className="grid grid-cols-12 gap-2.5 h-60 sm:h-64 overflow-hidden">
                <div className="col-span-7 h-full min-h-0 overflow-hidden rounded-xl">
                  <img
                    src="/images/cake-wedding-tiered.jpg"
                    alt="Celebration centerpiece"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="col-span-5 h-full min-h-0 grid grid-rows-2 gap-2.5">
                  <div className="h-full min-h-0 overflow-hidden rounded-xl">
                    <img
                      src="/images/fusion-motichoor.jpg"
                      alt="Festive mithai cake"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="h-full min-h-0 overflow-hidden rounded-xl">
                    <img
                      src="/images/chocolates-pralines.jpg"
                      alt="Praline favours"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols) — Locked to Left Column Height with Scrollable Menu */}
          <div className="lg:col-span-7 lg:relative">
            <div className="lg:absolute lg:inset-0 flex flex-col gap-6">
              <div className="bg-[#581C2B] text-[#FFF8EF] rounded-2xl p-6 sm:p-8 border border-[#D6B477]/40 shadow-md shrink-0">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#D6B477]">
                  <Sparkles className="w-4 h-4" /> Recommended Celebration Blueprint
                </div>
                <h2 className="font-serif text-3xl font-light mt-2">
                  For {guests} Guests ({occasion})
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5 pt-5 border-t border-[#D6B477]/25 text-xs">
                  <div>
                    <p className="text-[#D6B477] uppercase tracking-wider">Suggested Cake Weight</p>
                    <p className="font-serif text-2xl mt-1">{recommendedKg} kg</p>
                  </div>
                  <div>
                    <p className="text-[#D6B477] uppercase tracking-wider">Accompanying Boxes</p>
                    <p className="font-serif text-2xl mt-1">{Math.ceil(guests / 12)} Macaron / Brownie Boxes</p>
                  </div>
                  <div>
                    <p className="text-[#D6B477] uppercase tracking-wider">Estimated Allocation</p>
                    <p className="font-serif text-2xl mt-1">₹{budget.toLocaleString("en-IN")}</p>
                  </div>
                </div>
              </div>

              {/* Scrollable Right-Side Grid filling exact remaining height */}
              <div className="flex flex-col flex-1 min-h-0">
                <div className="flex items-center justify-between mb-3 shrink-0">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#B87945] font-semibold">
                    Curated Menu Pairings ({suggestedProducts.length})
                  </p>
                  <span className="text-[11px] text-[#38231E]/60">Scroll to explore ↓</span>
                </div>
                <div className="flex-1 min-h-0 lg:overflow-y-auto lg:pr-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {suggestedProducts.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
