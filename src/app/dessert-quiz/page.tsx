"use client";

import React, { useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { PageBanner } from "@/components/PageBanner";

const QUESTIONS = [
  {
    q: "Chocolate or fruity?",
    options: ["Deep Single-Origin Chocolate", "Bright Fruity & Floral", "Both in Harmony"],
  },
  {
    q: "Creamy or crunchy?",
    options: ["Silky Mousse & Ganache", "Caramelized Puff & Praline Crunch", "Velvety Baked Cheesecake"],
  },
  {
    q: "Mildly sweet or extra sweet?",
    options: ["Mildly Sweet & Refined", "Rich & Indulgent"],
  },
  {
    q: "Traditional Indian or international flavours?",
    options: ["Traditional Indian Heritage (Saffron, Mithai)", "Classic Parisian Patisserie", "Best of Both Worlds"],
  },
  {
    q: "What is your budget?",
    options: ["Under ₹1,800", "₹1,800 – ₹3,000", "₹3,000+ Grand Celebration"],
  },
];

export default function DessertQuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const done = step >= QUESTIONS.length;

  const choose = (opt: string) => {
    setAnswers((prev) => [...prev, opt]);
    setStep((s) => s + 1);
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
        desc: "You adore nostalgic Indian aromatics—Pampore saffron, cardamom, and Kannauj rose—elevated with refined French technique.",
        picks: PRODUCTS.filter((p) => p.isIndianFusion).slice(0, 3),
      };
    }
    if (joined.includes("chocolate")) {
      return {
        title: "The Midnight Cacao Purist",
        desc: "Single-origin 70% Valrhona ganache, sea-salt brownies, and glossy praline bonbons are your love language.",
        picks: PRODUCTS.filter((p) => p.flavour.toLowerCase().includes("chocolate")).slice(0, 3),
      };
    }
    return {
      title: "The Parisian Salon Dreamer",
      desc: "Delicate botanicals, crisp macarons, pistachio-rose entremets, and caramelized Basque cheesecakes speak to your palate.",
      picks: PRODUCTS.filter((p) => ["prod-4", "prod-8", "prod-11"].includes(p.id)),
    };
  };

  const result = done ? getPersonality() : null;

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Dessert Personality Quiz"
        subtitle="Five quick palate questions to uncover your signature Crème & Crust pairing."
        image="/images/pastry-french-entremet.jpg"
        eyebrow="Curated Palate Match"
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

      {!done ? (
        <div className="bg-white border border-[#D6B477]/40 p-8 sm:p-12 max-w-2xl mx-auto shadow-sm">
          <div className="flex items-center justify-between text-xs text-[#B87945] uppercase tracking-widest mb-6">
            <span>Question {step + 1} of {QUESTIONS.length}</span>
            <span>{Math.round(((step + 1) / QUESTIONS.length) * 100)}%</span>
          </div>
          <h2 className="font-serif text-3xl font-light text-[#38231E] mb-6">{QUESTIONS[step].q}</h2>
          <div className="space-y-3">
            {QUESTIONS[step].options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => choose(opt)}
                className="w-full text-left p-4 border border-[#D6B477]/40 hover:border-[#581C2B] hover:bg-[#F9EFE2] text-sm transition-colors"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          <div className="bg-[#581C2B] text-[#FFF8EF] p-8 sm:p-12 text-center border border-[#D6B477]/40">
            <Sparkles className="w-7 h-7 text-[#D6B477] mx-auto mb-3" />
            <p className="text-xs uppercase tracking-[0.25em] text-[#D6B477]">Your Patisserie Persona</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light mt-2">{result?.title}</h2>
            <p className="text-sm text-[#FFF8EF]/85 max-w-xl mx-auto mt-3">{result?.desc}</p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 border border-[#D6B477] text-[#D6B477] text-xs uppercase tracking-wider hover:bg-[#D6B477] hover:text-[#38231E]"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
            </button>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#38231E] mb-6">
              Recommended For Your Palate
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {result?.picks.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
