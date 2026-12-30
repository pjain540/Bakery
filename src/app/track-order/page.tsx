"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, ChefHat, ClipboardCheck, Home, MapPin, PackageCheck, Sparkles, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PageBanner } from "@/components/PageBanner";

const STAGES = [
  { label: "Order Placed", desc: "Received by our Bandra Flagship Atelier", icon: ClipboardCheck },
  { label: "Order Confirmed", desc: "Ingredients allocated & batch scheduled", icon: Check },
  { label: "Baking in Progress", desc: "Slow-baked fresh in stone deck ovens", icon: ChefHat },
  { label: "Decoration & Packaging", desc: "Gold leaf finishing & velvet box seal", icon: Sparkles },
  { label: "Out for Delivery", desc: "En route in our 4°C chilled patisserie van", icon: Truck },
  { label: "Delivered", desc: "Handed over with care. Enjoy every bite!", icon: Home },
];

export default function TrackOrderPage() {
  const { orders, advanceOrderStatus } = useStore();
  const [selectedId, setSelectedId] = useState(orders[0]?.id || "");
  const activeOrder = orders.find((o) => o.id === selectedId) || orders[0];

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Track Your Order"
        subtitle="Follow your dessert from our stone deck ovens to chilled white-glove delivery."
        image="/images/craft-pastry-chef.jpg"
        eyebrow="Live Atelier Dispatch • Demo"
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <p className="text-sm text-[#38231E]/75">Select an order to view or simulate its dispatch progress</p>
          {orders.length > 0 && (
            <select
              value={activeOrder?.id}
              onChange={(e) => setSelectedId(e.target.value)}
              className="bg-white border border-[#D6B477]/50 rounded-full px-5 py-2.5 text-xs font-medium"
            >
              {orders.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.id} — ₹{o.total.toLocaleString("en-IN")}
                </option>
              ))}
            </select>
          )}
        </div>

        {activeOrder ? (
          <div className="bg-white border border-[#D6B477]/45 rounded-3xl p-6 sm:p-10 space-y-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D6B477]/25">
              <div className="flex items-center gap-4">
                {activeOrder.items[0]?.image && (
                  <img
                    src={activeOrder.items[0].image}
                    alt={activeOrder.items[0].name}
                    className="w-16 h-16 rounded-2xl object-cover border border-[#D6B477]/40"
                  />
                )}
                <div>
                  <p className="text-[11px] text-[#B87945] uppercase tracking-wider font-semibold">
                    Order {activeOrder.id}
                  </p>
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#38231E] mt-0.5">
                    {STAGES[activeOrder.statusStep]?.label}
                  </p>
                  <p className="text-xs text-[#38231E]/70 mt-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#B87945]" /> {activeOrder.estimatedDelivery}
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={activeOrder.statusStep >= 5}
                onClick={() => advanceOrderStatus(activeOrder.id)}
                className="px-6 py-3 rounded-full bg-[#581C2B] hover:bg-[#38231E] disabled:opacity-40 text-[#FFF8EF] text-xs uppercase tracking-wider flex items-center gap-2 transition-colors shadow-sm"
              >
                <PackageCheck className="w-4 h-4 text-[#D6B477]" />
                {activeOrder.statusStep >= 5 ? "Order Delivered" : "Simulate Next Stage"}
              </button>
            </div>

            {/* Progress Timeline */}
            <div className="relative pl-2 space-y-6">
              {STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const completed = idx <= activeOrder.statusStep;
                const current = idx === activeOrder.statusStep;
                return (
                  <motion.div
                    key={stage.label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-start gap-4 relative"
                  >
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors z-10 ${
                        completed
                          ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B]"
                          : "bg-[#F9EFE2] text-[#38231E]/40 border-[#D6B477]/40"
                      } ${current ? "ring-4 ring-[#D6B477]/40" : ""}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 pt-1.5">
                      <p className={`font-serif text-xl font-semibold ${completed ? "text-[#38231E]" : "text-[#38231E]/45"}`}>
                        {stage.label}
                      </p>
                      <p className="text-xs text-[#38231E]/65 mt-0.5">{stage.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#38231E]/70">No orders found.</p>
        )}
      </div>
    </div>
  );
}
