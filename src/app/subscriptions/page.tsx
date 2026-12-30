"use client";

import React from "react";
import { Check, Sparkles } from "lucide-react";
import { SUBSCRIPTION_PLANS } from "@/data/collections";
import { useStore } from "@/context/StoreContext";
import { PageBanner } from "@/components/PageBanner";

export default function SubscriptionsPage() {
  const { activeSubscription, selectSubscription } = useStore();

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Dessert Subscriptions"
        subtitle="Curated tasting boxes delivered on your cadence. Pause or swap flavours anytime (Frontend Demo)."
        image="/images/pastry-french-entremet.jpg"
        eyebrow="The Atelier Club"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isSelected = activeSubscription === plan.id;
          return (
            <div
              key={plan.id}
              className={`rounded-3xl border overflow-hidden flex flex-col justify-between transition-all shadow-sm ${
                isSelected
                  ? "bg-[#581C2B] text-[#FFF8EF] border-[#D6B477] shadow-2xl"
                  : "bg-white text-[#38231E] border-[#D6B477]/40 hover:shadow-lg"
              }`}
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={plan.image} alt={plan.name} className="w-full h-full object-cover" />
                  {plan.badge && (
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#D6B477] text-[#38231E] text-[10px] uppercase tracking-widest font-semibold">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <p className={`text-[10px] uppercase tracking-[0.22em] font-semibold ${isSelected ? "text-[#D6B477]" : "text-[#B87945]"}`}>
                    {plan.cadence}
                  </p>
                  <h2 className="font-serif text-2xl font-semibold mt-1">{plan.name}</h2>
                  <div className="flex items-baseline gap-2 mt-3">
                    <span className="font-serif text-3xl font-semibold">₹{plan.price.toLocaleString("en-IN")}</span>
                    <span className="text-xs line-through opacity-50">₹{plan.retailValue.toLocaleString("en-IN")}</span>
                  </div>
                  <p className={`text-xs mt-3 leading-relaxed ${isSelected ? "text-[#FFF8EF]/85" : "text-[#38231E]/75"}`}>
                    {plan.description}
                  </p>
                  <ul className="mt-4 space-y-2 text-xs">
                    {plan.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#D6B477] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  type="button"
                  onClick={() => selectSubscription(plan.id)}
                  className={`w-full py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 transition-colors ${
                    isSelected
                      ? "bg-[#D6B477] text-[#38231E]"
                      : "bg-[#38231E] hover:bg-[#581C2B] text-[#FFF8EF]"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {isSelected ? "Active Demo Plan" : "Select Plan"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </div>
  );
}
