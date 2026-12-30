"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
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

      {/* Editorial Philosophy Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] rounded-t-full rounded-b-3xl overflow-hidden border-2 border-[#D6B477]/60 shadow-xl">
            <img
              src="/images/hero-patisserie.jpg"
              alt="Crème & Crust Heritage"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-7 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F9EFE2] border border-[#D6B477]/50 text-[10px] uppercase tracking-[0.22em] text-[#581C2B] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#B87945]" /> Est. Bandra West, Mumbai
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#38231E] leading-tight">
            Where French Technique Embraces <span className="italic text-[#581C2B]">Indian Memories</span>
          </h2>
          <p className="text-base text-[#38231E]/80 leading-relaxed">
            Crème &amp; Crust was born from a simple longing: why should Indian celebrations choose between stiff fondant cakes and traditional mithai boxes? Our Le Cordon Bleu-trained chefs spent two years perfecting recipes that honour both worlds—never using premixes, synthetic essences, or shortening.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#F9EFE2] border border-[#D6B477]/35">
              <p className="font-serif text-2xl font-semibold text-[#581C2B]">72 Hrs</p>
              <p className="text-xs text-[#38231E]/75 mt-1">Cold-fermented butter lamination</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#F9EFE2] border border-[#D6B477]/35">
              <p className="font-serif text-2xl font-semibold text-[#581C2B]">Pampore</p>
              <p className="text-xs text-[#38231E]/75 mt-1">Single-harvest Mongra saffron</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#F9EFE2] border border-[#D6B477]/35">
              <p className="font-serif text-2xl font-semibold text-[#581C2B]">100%</p>
              <p className="text-xs text-[#38231E]/75 mt-1">Belgian couverture chocolate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Bakery Tour UI */}
      <section className="bg-[#38231E] text-[#FFF8EF] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#D6B477] font-semibold">
              Interactive Virtual Atelier Tour
            </p>
            <h2 className="font-serif text-4xl font-light mt-1">
              Step Inside Our <span className="italic text-[#EBCBC6]">Bandra Kitchen</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-4 flex flex-col justify-between gap-3">
              {TOUR_STATIONS.map((s, idx) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setStationIdx(idx)}
                  className={`flex-1 text-left p-5 rounded-2xl border transition-all ${
                    stationIdx === idx
                      ? "bg-[#581C2B] text-[#FFF8EF] border-[#D6B477] shadow-lg"
                      : "bg-[#FFF8EF]/5 text-[#FFF8EF] border-[#D6B477]/25 hover:bg-[#FFF8EF]/10"
                  }`}
                >
                  <p className="font-serif text-lg font-semibold">{s.name}</p>
                  <p className={`text-xs mt-1 ${stationIdx === idx ? "text-[#D6B477]" : "text-[#FFF8EF]/65"}`}>
                    {s.subtitle}
                  </p>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8 bg-[#FFF8EF] text-[#38231E] rounded-3xl border-2 border-[#D6B477]/50 p-6 sm:p-7 flex flex-col justify-between">
              <div className="aspect-[16/9] overflow-hidden rounded-2xl mb-5 bg-[#38231E]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.name}
                    src={active.image}
                    alt={active.name}
                    initial={{ opacity: 0.3, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>
              <div>
                <h3 className="font-serif text-3xl font-semibold text-[#581C2B]">{active.name}</h3>
                <p className="text-sm text-[#38231E]/80 leading-relaxed mt-2">{active.detail}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flagships */}
      <section className="bg-[#F9EFE2] border-t border-[#D6B477]/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#38231E]">
              Our Flagship <span className="italic text-[#581C2B]">Salons</span>
            </h2>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#581C2B] font-semibold"
            >
              Taste Our Creations <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { city: "Mumbai Flagship", addr: "14th Road, Pali Hill, Bandra West", hours: "9:00 AM – 11:00 PM", image: "/images/hero-patisserie.jpg" },
              { city: "New Delhi Salon", addr: "Middle Lane, Khan Market", hours: "9:30 AM – 10:30 PM", image: "/images/macarons-luxury.jpg" },
              { city: "Bengaluru Atelier", addr: "100 Feet Road, Indiranagar", hours: "9:00 AM – 10:30 PM", image: "/images/pastry-french-entremet.jpg" },
            ].map((loc) => (
              <div key={loc.city} className="bg-white rounded-2xl border border-[#D6B477]/35 overflow-hidden shadow-sm">
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={loc.image} alt={loc.city} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-[#581C2B] mb-1">
                    <MapPin className="w-4 h-4" />
                    <h3 className="font-serif text-xl font-semibold">{loc.city}</h3>
                  </div>
                  <p className="text-xs text-[#38231E]/75">{loc.addr}</p>
                  <p className="text-xs text-[#B87945] mt-2 font-medium">{loc.hours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
