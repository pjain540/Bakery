"use client";

import React from "react";
import { Award, Crown, Gift, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { COUPONS } from "@/data/collections";
import { PageBanner } from "@/components/PageBanner";

const REWARD_OPTIONS = [
  { title: "₹500 Atelier Voucher", cost: 500, desc: "Redeemable on any cake or hamper above ₹2,000" },
  { title: "6-pc Jewel Macaron Box", cost: 900, desc: "Complimentary box of signature Indo-French macarons" },
  { title: "₹1,500 Festive Trunk Credit", cost: 1400, desc: "Valid on Diwali, Wedding & Gift Hampers" },
];

export default function RewardsPage() {
  const { user, redeemLoyaltyPoints } = useStore();

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Atelier Loyalty Rewards"
        subtitle="Earn points on every celebration and redeem for bespoke vouchers & macaron coffrets."
        image="/images/fusion-kesar-pista.jpg"
        eyebrow="Connoisseur Privileges • Demo"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#581C2B] to-[#38231E] text-[#FFF8EF] rounded-3xl p-8 sm:p-12 border border-[#D6B477]/50 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#D6B477] font-semibold flex items-center gap-1.5">
            <Crown className="w-4 h-4" /> Atelier Loyalty Program (Demo)
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light mt-2">{user.tier}</h2>
          <p className="text-xs text-[#FFF8EF]/80 mt-2">Earn 10 Atelier Points for every ₹100 spent.</p>
        </div>
        <div className="bg-[#38231E] rounded-2xl px-8 py-5 border border-[#D6B477]/40 text-center">
          <p className="text-[10px] uppercase tracking-widest text-[#D6B477]">Available Balance</p>
          <p className="font-serif text-4xl font-semibold text-[#FFF8EF] mt-1">
            {user.points.toLocaleString("en-IN")} <span className="text-sm font-normal text-[#D6B477]">pts</span>
          </p>
        </div>
      </div>

      {/* Redeem Rewards */}
      <div>
        <h2 className="font-serif text-3xl font-light text-[#38231E] mb-6">
          Redeem <span className="italic text-[#581C2B]">Privileges</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REWARD_OPTIONS.map((r) => (
            <div key={r.title} className="bg-white rounded-3xl border border-[#D6B477]/40 p-6 flex flex-col justify-between shadow-sm">
              <div>
                <Gift className="w-6 h-6 text-[#B87945] mb-3" />
                <h3 className="font-serif text-2xl font-semibold text-[#38231E]">{r.title}</h3>
                <p className="text-xs text-[#38231E]/75 mt-2">{r.desc}</p>
              </div>
              <button
                type="button"
                disabled={user.points < r.cost}
                onClick={() => redeemLoyaltyPoints(r.cost, r.title)}
                className="mt-6 w-full py-3 rounded-full bg-[#581C2B] hover:bg-[#38231E] disabled:opacity-40 text-[#FFF8EF] text-xs uppercase tracking-widest transition-colors"
              >
                Redeem for {r.cost} pts
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* History & Coupons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border border-[#D6B477]/40 p-6 shadow-sm">
          <h3 className="font-serif text-2xl font-semibold mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#B87945]" /> Points History
          </h3>
          <div className="divide-y divide-[#D6B477]/20 text-xs">
            {user.loyaltyHistory.map((h) => (
              <div key={h.id} className="py-3 flex justify-between items-center">
                <div>
                  <p className="font-medium text-[#38231E]">{h.description}</p>
                  <p className="text-[#38231E]/55">{h.date}</p>
                </div>
                <span className={`font-semibold ${h.type === "earned" ? "text-emerald-700" : "text-[#581C2B]"}`}>
                  {h.type === "earned" ? `+${h.points}` : h.points} pts
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#F9EFE2] rounded-3xl border border-[#D6B477]/40 p-6 shadow-sm">
          <h3 className="font-serif text-2xl font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#581C2B]" /> Active Member Coupons
          </h3>
          <div className="space-y-3">
            {COUPONS.map((c) => (
              <div key={c.code} className="p-4 rounded-2xl bg-white border border-dashed border-[#581C2B] flex justify-between items-center text-xs">
                <div>
                  <p className="font-mono font-bold text-[#581C2B] text-sm">{c.code}</p>
                  <p className="text-[#38231E]/75">{c.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
