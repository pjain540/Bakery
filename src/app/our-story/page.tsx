"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";

const TOUR_STATIONS = [
  {
    name: "01. The 19°C Carrara Marble Room",
    subtitle: "Chocolate Tempering & Bonbon Atelier",
    image: "/images/craft-chocolate.jpg",
    detail:
      "Kept at a constant 19°C year-round, our chocolate room is where 70% Valrhona Guanaja couverture is hand-tempered on marble slabs and painted with cocoa-butter pigments.",
  },
  {
    name: "02. The 72-Hour Laminating Suite",
    subtitle: "Croissants, Mille-Feuille & Viennoiserie",
    image: "/images/pastry-french-entremet.jpg",
    detail:
      "Cultured Charentes-Poitou butter is folded into chilled dough over three days to yield 27 gossamer, shattering caramelized layers.",
  },
  {
    name: "03. The Heritage Botanical Pantry",
    subtitle: "Pampore Saffron, Kannauj Rose & Malabar Cardamom",
    image: "/images/fusion-rasmalai-cake.jpg",
    detail:
      "We source whole Mongra saffron threads directly from Pampore growers and hydro-distilled Damask rosewater from copper stills in Kannauj.",
  },
  {
    name: "04. The Finishing & Gold Leaf Studio",
    subtitle: "Bespoke Cake Architecture",
    image: "/images/craft-pastry-chef.jpg",
    detail:
      "Every celebration cake is hand-finished with edible 24k gold leaf, wafer-paper florals, and velvet cocoa-butter sprays minutes before chilled dispatch.",
  },
];

export default function OurStoryPage() {
  const [stationIdx, setStationIdx] = useState(0);
  const active = TOUR_STATIONS[stationIdx];

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Parisian Discipline. Indian Soul."
        subtitle="Founded in Bandra West, Mumbai — bridging European haute pâtisserie with India's heirloom saffron, cardamom & festive hospitality."
        image="/images/craft-pastry-chef.jpg"
        eyebrow="Maison Crème & Crust"
      />

      {/* Virtual Bakery Tour UI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-10">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#B87945] font-semibold">
            Interactive Virtual Atelier Tour
          </p>
          <h2 className="font-serif text-4xl font-light text-[#38231E] mt-1">
            Step Inside Our <span className="italic text-[#581C2B]">Bandra Kitchen</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-3">
            {TOUR_STATIONS.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                onClick={() => setStationIdx(idx)}
                className={`w-full text-left p-4 border transition-all ${
                  stationIdx === idx
                    ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B]"
                    : "bg-white text-[#38231E] border-[#D6B477]/35 hover:bg-[#F9EFE2]"
                }`}
              >
                <p className="font-serif text-lg font-semibold">{s.name}</p>
                <p className={`text-xs mt-0.5 ${stationIdx === idx ? "text-[#D6B477]" : "text-[#B87945]"}`}>
                  {s.subtitle}
                </p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 bg-[#F9EFE2] border border-[#D6B477]/40 p-6 sm:p-8">
            <div className="aspect-[16/9] overflow-hidden rounded-sm mb-6">
              <img src={active.image} alt={active.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="font-serif text-3xl font-semibold text-[#38231E]">{active.name}</h3>
            <p className="text-sm text-[#38231E]/80 leading-relaxed mt-3">{active.detail}</p>
          </div>
        </div>
      </section>

      {/* Flagships */}
      <section className="bg-[#F9EFE2] border-t border-[#D6B477]/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-light text-[#38231E] mb-8">Our Flagship Salons</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { city: "Mumbai Flagship", addr: "14th Road, Pali Hill, Bandra West", hours: "9:00 AM – 11:00 PM" },
              { city: "New Delhi Salon", addr: "Middle Lane, Khan Market", hours: "9:30 AM – 10:30 PM" },
              { city: "Bengaluru Atelier", addr: "100 Feet Road, Indiranagar", hours: "9:00 AM – 10:30 PM" },
            ].map((loc) => (
              <div key={loc.city} className="bg-white p-6 border border-[#D6B477]/30">
                <MapPin className="w-5 h-5 text-[#581C2B] mb-3" />
                <h3 className="font-serif text-xl font-semibold">{loc.city}</h3>
                <p className="text-xs text-[#38231E]/75 mt-1">{loc.addr}</p>
                <p className="text-xs text-[#B87945] mt-2">{loc.hours}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/shop" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#581C2B] font-semibold">
              Taste Our Creations <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
