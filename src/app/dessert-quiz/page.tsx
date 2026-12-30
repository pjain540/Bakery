"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Coffee,
  Crown,
  Flame,
  Heart,
  RotateCcw,
  Sparkles,
  Utensils,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { PageBanner } from "@/components/PageBanner";
import { useStore } from "@/context/StoreContext";

const QUESTIONS = [
  {
    stepLabel: "Palate",
    q: "Chocolate or fruity?",
    subtitle: "Choose the primary flavour mood your heart leans toward.",
    options: [
      {
        title: "Deep Single-Origin Chocolate",
        note: "70% Valrhona ganache, roasted cacao nibs & espresso",
        icon: Flame,
        swatch: "#38231E",
      },
      {
        title: "Bright Fruity & Floral",
        note: "Ratnagiri Alphonso mango, raspberry confit & Damask rose",
        icon: Heart,
        swatch: "#EBCBC6",
      },
      {
        title: "Both in Harmony",
        note: "Velvet dark chocolate layered with berries or saffron",
        icon: Sparkles,
        swatch: "#581C2B",
      },
    ],
  },
  {
    stepLabel: "Texture",
    q: "Creamy or crunchy?",
    subtitle: "Every great entremet balances mouthfeel.",
    options: [
      {
        title: "Silky Mousse & Ganache",
        note: "Cloud-like whipped mascarpone & mirror-glazed mousse",
        icon: Sparkles,
        swatch: "#FFF8EF",
      },
      {
        title: "Caramelized Puff & Praline Crunch",
        note: "72-hour laminated mille-feuille & hazelnut feuilletine",
        icon: Utensils,
        swatch: "#D6B477",
      },
      {
        title: "Velvety Baked Cheesecake",
        note: "Rich San Sebastián caramelized crust & creamy centre",
        icon: Coffee,
        swatch: "#B87945",
      },
    ],
  },
  {
    stepLabel: "Sweetness",
    q: "Mildly sweet or extra sweet?",
    subtitle: "How delicate or decadent do you like your finish?",
    options: [
      {
        title: "Mildly Sweet & Refined",
        note: "Balanced European sweetness that lets cacao & fruit shine",
        icon: Check,
        swatch: "#EBCBC6",
      },
      {
        title: "Rich & Indulgent",
        note: "Lush caramel, warm gulab jamun syrup & praline",
        icon: Crown,
        swatch: "#581C2B",
      },
    ],
  },
  {
    stepLabel: "Heritage",
    q: "Traditional Indian or international flavours?",
    subtitle: "Our Bandra atelier blends Parisian technique with Indian heritage.",
    options: [
      {
        title: "Traditional Indian Heritage",
        note: "Pampore saffron, cardamom rasmalai, motichoor & paan",
        icon: Crown,
        swatch: "#D6B477",
      },
      {
        title: "Classic Parisian Patisserie",
        note: "Valrhona noir, hazelnut Paris-Brest & jewel macarons",
        icon: Sparkles,
        swatch: "#38231E",
      },
      {
        title: "Best of Both Worlds",
        note: "Indo-French fusion with global elegance",
        icon: Heart,
        swatch: "#581C2B",
      },
    ],
  },
  {
    stepLabel: "Budget",
    q: "What is your celebration budget?",
    subtitle: "We'll curate the ideal weight and box pairing.",
    options: [
      {
        title: "Under ₹1,800",
        note: "Gourmet brownie boxes, sablé tins & macaron coffrets",
        icon: Sparkles,
        swatch: "#EBCBC6",
      },
      {
        title: "₹1,800 – ₹3,000",
        note: "Signature 0.5 kg celebration cakes & cheesecakes",
        icon: Heart,
        swatch: "#B87945",
      },
      {
        title: "₹3,000+ Grand Celebration",
        note: "1 kg+ centrepieces, luxury hampers & multi-tier cakes",
        icon: Crown,
        swatch: "#581C2B",
      },
    ],
  },
];

export default function DessertQuizPage() {
  const { addToCart, setIsCartOpen } = useStore();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const done = step >= QUESTIONS.length;

  const choose = (title: string) => {
    setAnswers((prev) => [...prev.slice(0, step), title]);
    setStep((s) => s + 1);
  };

  const goBack = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  const reset = () => {
    setAnswers([]);
    setStep(0);
  };

  const getPersonality = () => {
    const joined = answers.join(" ").toLowerCase();
    if (joined.includes("indian") || joined.includes("saffron")) {
      return {
        title: "The Royal Heritage Connoisseur",
        badge: "96% Palate Match",
        pairing: "Kashmiri Kahwa or Saffron Masala Chai",
        desc: "You adore nostalgic Indian aromatics—Pampore saffron, green cardamom, and Kannauj rose—elevated with refined French technique.",
        picks: PRODUCTS.filter((p) => p.isIndianFusion).slice(0, 3),
      };
    }
    if (joined.includes("chocolate")) {
      return {
        title: "The Midnight Cacao Purist",
        badge: "98% Palate Match",
        pairing: "Single-Origin Double Espresso or Pinot Noir",
        desc: "Single-origin 70% Valrhona ganache, sea-salt brownies, and glossy praline bonbons are your unmistakable love language.",
        picks: PRODUCTS.filter((p) => p.flavour.toLowerCase().includes("chocolate")).slice(0, 3),
      };
    }
    return {
      title: "The Parisian Salon Dreamer",
      badge: "95% Palate Match",
      pairing: "Darjeeling First Flush or Sparkling Rosé",
      desc: "Delicate botanicals, crisp almond macarons, pistachio-rose entremets, and caramelized Basque cheesecakes speak to your palate.",
      picks: PRODUCTS.filter((p) => ["prod-4", "prod-8", "prod-11"].includes(p.id)),
    };
  };

  const result = done ? getPersonality() : null;

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Dessert Personality Quiz"
        subtitle="Five quick sommelier questions to uncover your signature Crème & Crust pairing."
        image="/images/pastry-french-entremet.jpg"
        eyebrow="Curated Palate Match"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {!done ? (
          <div className="max-w-3xl mx-auto">
            {/* Step Progress Pills */}
            <div className="flex items-center justify-between gap-2 mb-6">
              {QUESTIONS.map((q, idx) => (
                <div key={q.stepLabel} className="flex-1 flex flex-col items-center gap-1.5">
                  <div
                    className={`h-1.5 w-full rounded-full transition-all duration-300 ${
                      idx <= step ? "bg-[#581C2B]" : "bg-[#EBCBC6]"
                    }`}
                  />
                  <span
                    className={`text-[10px] uppercase tracking-wider font-semibold ${
                      idx === step ? "text-[#581C2B]" : "text-[#38231E]/45"
                    }`}
                  >
                    {q.stepLabel}
                  </span>
                </div>
              ))}
            </div>

            {/* Animated Question Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="bg-white border border-[#D6B477]/45 rounded-3xl p-7 sm:p-10 shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#F9EFE2] text-[10px] uppercase tracking-widest font-semibold text-[#581C2B]">
                    Question {step + 1} of {QUESTIONS.length}
                  </span>
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={goBack}
                      className="text-xs text-[#581C2B] flex items-center gap-1 hover:underline"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Previous
                    </button>
                  )}
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#38231E]">
                  {QUESTIONS[step].q}
                </h2>
                <p className="text-sm text-[#38231E]/65 mt-1 mb-7">{QUESTIONS[step].subtitle}</p>

                <div className="space-y-3.5">
                  {QUESTIONS[step].options.map((opt) => {
                    const Icon = opt.icon;
                    const selected = answers[step] === opt.title;
                    return (
                      <button
                        key={opt.title}
                        type="button"
                        onClick={() => choose(opt.title)}
                        className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-center gap-4 group ${
                          selected
                            ? "border-[#581C2B] bg-[#581C2B]/5 shadow-sm"
                            : "border-[#D6B477]/40 hover:border-[#581C2B] hover:bg-[#F9EFE2]/60"
                        }`}
                      >
                        <div
                          className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 border border-[#D6B477]/60"
                          style={{ backgroundColor: opt.swatch }}
                        >
                          <Icon
                            className={`w-5 h-5 ${
                              opt.swatch === "#38231E" || opt.swatch === "#581C2B"
                                ? "text-[#D6B477]"
                                : "text-[#581C2B]"
                            }`}
                          />
                        </div>
                        <div className="flex-1">
                          <p className="font-serif text-xl font-semibold text-[#38231E] group-hover:text-[#581C2B]">
                            {opt.title}
                          </p>
                          <p className="text-xs text-[#38231E]/70 mt-0.5">{opt.note}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            {/* Sommelier Persona Card */}
            <div className="bg-[#581C2B] text-[#FFF8EF] rounded-3xl p-8 sm:p-12 border-2 border-[#D6B477]/60 shadow-xl text-center relative overflow-hidden">
              <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#D6B477] text-[#38231E] text-[10px] uppercase tracking-[0.22em] font-bold">
                <Sparkles className="w-3.5 h-3.5" /> {result?.badge}
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-light mt-4">{result?.title}</h2>
              <p className="text-sm sm:text-base text-[#FFF8EF]/85 max-w-2xl mx-auto mt-3 leading-relaxed">
                {result?.desc}
              </p>

              {/* Selected Preferences Chips */}
              <div className="flex flex-wrap justify-center gap-2 mt-6">
                {answers.map((a, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-[#FFF8EF]/10 border border-[#D6B477]/40 text-[11px] text-[#EBCBC6]"
                  >
                    {a}
                  </span>
                ))}
              </div>

              <p className="text-xs text-[#D6B477] mt-5">
                Sommelier Beverage Pairing: <strong className="text-[#FFF8EF]">{result?.pairing}</strong>
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-3">
                {result?.picks[0] && (
                  <button
                    type="button"
                    onClick={() => {
                      const top = result.picks[0];
                      addToCart({
                        productId: top.id,
                        name: top.name,
                        image: top.images[0],
                        variantLabel: top.variants[0]?.label || "Standard",
                        price: top.price,
                        quantity: 1,
                        dietary: top.dietary[0],
                      });
                      setIsCartOpen(true);
                    }}
                    className="px-7 py-3 rounded-full bg-[#D6B477] hover:bg-[#FFF8EF] text-[#38231E] text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
                  >
                    Add Top Match to Bag
                  </button>
                )}
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#D6B477] text-[#D6B477] text-xs uppercase tracking-wider hover:bg-[#D6B477] hover:text-[#38231E] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
                </button>
              </div>
            </div>

            {/* Recommended Products */}
            <div>
              <h3 className="font-serif text-3xl font-light text-[#38231E] mb-6">
                Curated For <span className="italic text-[#581C2B]">Your Palate</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {result?.picks.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
