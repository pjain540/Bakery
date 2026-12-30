"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, Loader2, Upload, Wand2 } from "lucide-react";
import { AI_PRELOADED_CONCEPTS } from "@/data/collections";
import { useStore } from "@/context/StoreContext";
import { PageBanner } from "@/components/PageBanner";

export default function AIDesignerPage() {
  const { saveCustomDesign, showToast } = useStore();
  const [prompt, setPrompt] = useState("Three-tier ivory wedding cake with champagne gold jaali lace and rose petals");
  const [occasion, setOccasion] = useState("Wedding / Engagement");
  const [theme, setTheme] = useState("Royal Ivory & Gold");
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(AI_PRELOADED_CONCEPTS);
  const [favIds, setFavIds] = useState<string[]>([]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setGenerated((prev) => [...prev.slice(1), prev[0]]);
      setLoading(false);
      showToast("Demo concepts refreshed from curated Atelier lookbook");
    }, 1100);
  };

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="AI Cake Designer"
        subtitle="Describe your celebration vision to explore curated demo concepts from our Atelier lookbook."
        image="/images/cake-pistachio-rose.jpg"
        eyebrow="Interactive Concept Studio • Demo"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column (5 cols) — Prompt Form + Moodboard Collage */}
          <div className="lg:col-span-5 space-y-6">
            <form
              onSubmit={handleGenerate}
              className="bg-[#F9EFE2] border border-[#D6B477]/45 rounded-2xl p-6 space-y-4 shadow-sm"
            >
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-2">
                  Describe Your Vision
                </label>
                <textarea
                  rows={3}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full bg-white border border-[#D6B477]/40 rounded-lg p-3 text-xs focus:outline-none focus:border-[#581C2B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-1.5">
                    Occasion
                  </label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full bg-white border border-[#D6B477]/40 rounded-lg p-2.5 text-xs"
                  >
                    <option>Wedding / Engagement</option>
                    <option>Milestone Birthday</option>
                    <option>Diwali / Festive Gala</option>
                    <option>Anniversary</option>
                    <option>Baby Shower</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-1.5">
                    Colour Theme
                  </label>
                  <select
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    className="w-full bg-white border border-[#D6B477]/40 rounded-lg p-2.5 text-xs"
                  >
                    <option>Royal Ivory &amp; Gold</option>
                    <option>Deep Burgundy Velvet</option>
                    <option>Rose Blush &amp; Pistachio</option>
                    <option>Dark Chocolate Monolith</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center gap-2 border border-dashed border-[#D6B477] rounded-lg bg-white p-3 text-xs cursor-pointer">
                <Upload className="w-4 h-4 text-[#B87945]" />
                <span>Attach Reference Sketch (Optional)</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={() => showToast("Reference attached to concept brief")}
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-full bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4 text-[#D6B477]" />}
                {loading ? "Composing Demo Concepts..." : "Generate Demo Concepts"}
              </button>
              <p className="text-[10px] text-[#38231E]/60 text-center">
                Displays preloaded sample concepts for demonstration; no external AI API is called.
              </p>
            </form>

            {/* Flush 3-Image Moodboard Collage */}
            <div className="bg-white border border-[#D6B477]/40 rounded-2xl p-4 shadow-sm">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#B87945] font-semibold mb-3">
                Atelier Moodboard References
              </p>
              <div className="grid grid-cols-12 gap-2.5 h-52 sm:h-56 overflow-hidden">
                <div className="col-span-7 h-full min-h-0 overflow-hidden rounded-xl">
                  <img
                    src="/images/hero-patisserie.jpg"
                    alt="Patisserie architecture"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="col-span-5 h-full min-h-0 grid grid-rows-2 gap-2.5">
                  <div className="h-full min-h-0 overflow-hidden rounded-xl">
                    <img
                      src="/images/pastry-french-entremet.jpg"
                      alt="French entremet detail"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="h-full min-h-0 overflow-hidden rounded-xl">
                    <img
                      src="/images/craft-chocolate.jpg"
                      alt="Chocolate glaze detail"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols) — Locked to Left Column Height with Scroll */}
          <div className="lg:col-span-7 lg:relative">
            <div className="lg:absolute lg:inset-0 flex flex-col">
              <div className="flex items-center justify-between mb-3 shrink-0">
                <p className="text-xs uppercase tracking-[0.2em] text-[#B87945] font-semibold">
                  Demo Concept Boards ({generated.length})
                </p>
                <span className="text-[11px] text-[#38231E]/60">Scroll to explore ↓</span>
              </div>

              <div className="flex-1 min-h-0 lg:overflow-y-auto lg:pr-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {generated.map((concept) => {
                    const isFav = favIds.includes(concept.id);
                    return (
                      <div
                        key={concept.id}
                        className="bg-white rounded-2xl border border-[#D6B477]/35 overflow-hidden flex flex-col justify-between shadow-sm"
                      >
                        <div>
                          <div className="relative aspect-[4/3] overflow-hidden">
                            <img src={concept.image} alt={concept.title} className="w-full h-full object-cover" />
                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#38231E]/85 text-[#D6B477] text-[10px] uppercase tracking-wider">
                              Demo Concept
                            </span>
                          </div>
                          <div className="p-5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10px] uppercase tracking-widest text-[#B87945] font-semibold">
                                {concept.occasion}
                              </span>
                              <div className="flex gap-1">
                                {concept.palette.map((hex) => (
                                  <span
                                    key={hex}
                                    className="w-3.5 h-3.5 rounded-full border border-[#38231E]/20"
                                    style={{ backgroundColor: hex }}
                                  />
                                ))}
                              </div>
                            </div>
                            <h3 className="font-serif text-xl font-semibold text-[#38231E] mt-1">{concept.title}</h3>
                            <p className="text-xs text-[#38231E]/75 mt-2 leading-relaxed">{concept.styleNote}</p>
                            <p className="text-xs text-[#581C2B] mt-3 font-medium">
                              Pairing: {concept.flavourPairing} • Est. ₹{concept.estimatedPrice.toLocaleString("en-IN")}
                            </p>
                          </div>
                        </div>

                        <div className="px-5 pb-5 flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setFavIds((p) => (isFav ? p.filter((x) => x !== concept.id) : [...p, concept.id]));
                              saveCustomDesign({
                                name: concept.title,
                                shape: "Tiered",
                                size: "2 kg",
                                flavour: "Rasmalai",
                                frosting: "Swiss Meringue Buttercream",
                                filling: "Roasted Pistachio Cream",
                                colorTheme: theme,
                                toppings: ["24k Edible Gold Leaf"],
                                customText: occasion,
                                dietary: "Eggless",
                                estimatedPrice: concept.estimatedPrice,
                              });
                            }}
                            className={`p-2.5 rounded-full border ${
                              isFav ? "bg-[#581C2B] text-[#FFF8EF]" : "border-[#D6B477]/50"
                            }`}
                            aria-label="Save concept"
                          >
                            <Heart className={`w-4 h-4 ${isFav ? "fill-current" : ""}`} />
                          </button>
                          <Link
                            href="/contact"
                            className="flex-1 py-2.5 rounded-full bg-[#38231E] hover:bg-[#581C2B] text-[#FFF8EF] text-center text-xs uppercase tracking-wider transition-colors"
                          >
                            Send to Custom Enquiry
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
