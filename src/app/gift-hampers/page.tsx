"use client";

import React, { useState } from "react";
import { Check, Gift, Heart, ShieldCheck, ShoppingBag, Sparkles, Truck } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";
import { CartGiftOptions } from "@/types";
import { PageBanner } from "@/components/PageBanner";

const CARD_THEMES: Record<
  CartGiftOptions["greetingCard"],
  { bg: string; text: string; accent: string; border: string }
> = {
  "Minimalist Gold": {
    bg: "#581C2B",
    text: "#FFF8EF",
    accent: "#D6B477",
    border: "#D6B477",
  },
  "Festive Lotus": {
    bg: "#38231E",
    text: "#FFF8EF",
    accent: "#D6B477",
    border: "#B87945",
  },
  "Floral Blush": {
    bg: "#F7E9E6",
    text: "#38231E",
    accent: "#581C2B",
    border: "#D6B477",
  },
  "Handwritten Parchment": {
    bg: "#FFF8EF",
    text: "#38231E",
    accent: "#B87945",
    border: "#B87945",
  },
};

const VOUCHER_AMOUNTS = [500, 1000, 1500, 2500];

export default function GiftHampersPage() {
  const { giftOptions, setGiftOptions, setGiftWrap, addToCart, setIsCartOpen, showToast } = useStore();
  const [form, setForm] = useState<CartGiftOptions>({
    ...giftOptions,
    isGift: true,
    recipientName: giftOptions.recipientName || "Meera & Kabir",
    message: giftOptions.message || "Wishing you warmth, light, and a little sweetness.",
    scheduledDate: giftOptions.scheduledDate || "2027-01-15",
  });
  const [voucherAmount, setVoucherAmount] = useState(1000);

  const hampers = PRODUCTS.filter((p) =>
    ["prod-10", "prod-8", "prod-9", "prod-15"].includes(p.id)
  );

  const activeTheme = CARD_THEMES[form.greetingCard] || CARD_THEMES["Minimalist Gold"];

  const saveGiftPrefs = () => {
    setGiftOptions({ ...form, isGift: true });
    setGiftWrap(true);
    showToast("Gift packaging & digital card saved to your Bag");
  };

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Curated Keepsake Hampers"
        subtitle="Velvet-lined trunks, gold-foil greeting cards & scheduled white-glove delivery across India."
        image="/images/hamper-luxury.jpg"
        eyebrow="Luxury Gifting Atelier"
      />

      {/* Hampers Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-serif text-3xl font-light text-[#38231E] mb-8">
          Signature Gift <span className="italic text-[#581C2B]">Trunks &amp; Coffrets</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hampers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Interactive Gift Experience & Digital Card Preview */}
      <section className="bg-[#F9EFE2] border-y border-[#D6B477]/35 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Form Card */}
          <div className="lg:col-span-6 space-y-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#D6B477]/45 shadow-sm flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B87945] font-semibold">
                  Bespoke Presentation
                </p>
                <h2 className="font-serif text-3xl font-light text-[#38231E] mt-1">
                  Personalize Your <span className="italic text-[#581C2B]">Gift Experience</span>
                </h2>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-2">
                  Gift Packaging
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(["Signature Ivory Box", "Royal Burgundy Velvet", "Gold Foil Keepsake"] as const).map((pkg) => (
                    <button
                      key={pkg}
                      type="button"
                      onClick={() => setForm({ ...form, packaging: pkg })}
                      className={`p-3 rounded-xl border text-xs text-left transition-all ${
                        form.packaging === pkg
                          ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B] shadow-sm"
                          : "border-[#D6B477]/40 hover:border-[#581C2B]"
                      }`}
                    >
                      {pkg}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-2">
                  Greeting Card Motif
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(["Minimalist Gold", "Festive Lotus", "Floral Blush", "Handwritten Parchment"] as const).map((card) => (
                    <button
                      key={card}
                      type="button"
                      onClick={() => setForm({ ...form, greetingCard: card })}
                      className={`p-3 rounded-xl border text-xs text-left flex items-center justify-between transition-all ${
                        form.greetingCard === card
                          ? "bg-[#38231E] text-[#FFF8EF] border-[#38231E] shadow-sm"
                          : "border-[#D6B477]/40 hover:border-[#38231E]"
                      }`}
                    >
                      <span>{card}</span>
                      {form.greetingCard === card && <Check className="w-3.5 h-3.5 text-[#D6B477]" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-1.5">
                    Recipient Name
                  </label>
                  <input
                    type="text"
                    value={form.recipientName}
                    onChange={(e) => setForm({ ...form, recipientName: e.target.value })}
                    className="w-full border border-[#D6B477]/45 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#581C2B]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-1.5">
                    Scheduled Delivery
                  </label>
                  <input
                    type="date"
                    value={form.scheduledDate}
                    onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })}
                    className="w-full border border-[#D6B477]/45 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#581C2B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-1.5">
                  Personal Message
                </label>
                <textarea
                  rows={2}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-[#D6B477]/45 rounded-xl p-3 text-sm focus:outline-none focus:border-[#581C2B]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-2">
                  Digital Gift Voucher Amount
                </label>
                <div className="flex flex-wrap gap-2">
                  {VOUCHER_AMOUNTS.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setVoucherAmount(amt)}
                      className={`px-4 py-1.5 rounded-full text-xs border transition-colors ${
                        voucherAmount === amt
                          ? "bg-[#D6B477] text-[#38231E] border-[#D6B477] font-semibold"
                          : "border-[#D6B477]/50 text-[#38231E]"
                      }`}
                    >
                      ₹{amt.toLocaleString("en-IN")}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={saveGiftPrefs}
                className="flex-1 py-3.5 rounded-full bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
              >
                Save Gift Options
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart({
                    productId: `voucher-${voucherAmount}`,
                    name: "Crème & Crust Digital Gift Voucher",
                    image: "/images/hamper-luxury.jpg",
                    variantLabel: `₹${voucherAmount.toLocaleString("en-IN")} Atelier Credit`,
                    price: voucherAmount,
                    quantity: 1,
                    customNote: `For ${form.recipientName}`,
                  });
                  setIsCartOpen(true);
                }}
                className="flex-1 py-3.5 rounded-full border border-[#38231E] hover:bg-[#F9EFE2] text-[#38231E] text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" /> Add ₹{voucherAmount.toLocaleString("en-IN")} Voucher
              </button>
            </div>
          </div>

          {/* Right Column — Dynamic Digital Gift Card + Included Luxury Touches */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#B87945] font-semibold mb-3">
                Live Digital Gift Card Preview
              </p>
              <div
                className="rounded-3xl p-8 sm:p-10 border-2 shadow-2xl relative overflow-hidden transition-colors duration-300"
                style={{
                  backgroundColor: activeTheme.bg,
                  color: activeTheme.text,
                  borderColor: activeTheme.border,
                }}
              >
                {/* Decorative Wax Seal */}
                <div
                  className="hidden sm:flex absolute top-6 right-6 w-12 h-12 rounded-full border items-center justify-center opacity-80"
                  style={{ borderColor: activeTheme.accent }}
                >
                  <Heart className="w-4 h-4 fill-current" style={{ color: activeTheme.accent }} />
                </div>

                <div
                  className="flex items-center justify-between border-b pb-4 mb-6 pr-16"
                  style={{ borderColor: `${activeTheme.accent}55` }}
                >
                  <span className="font-serif text-2xl">
                    Crème <span className="italic" style={{ color: activeTheme.accent }}>&amp;</span> Crust
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.25em]" style={{ color: activeTheme.accent }}>
                    {form.greetingCard}
                  </span>
                </div>

                <p className="text-xs uppercase tracking-[0.22em] opacity-80">
                  Dear {form.recipientName || "Patron"},
                </p>
                <p className="font-serif italic text-2xl sm:text-3xl leading-relaxed mt-3">
                  &ldquo;{form.message || "With warmth and sweetness."}&rdquo;
                </p>

                <div
                  className="mt-8 pt-4 border-t flex items-center justify-between text-xs"
                  style={{ borderColor: `${activeTheme.accent}55`, color: activeTheme.accent }}
                >
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> {form.packaging}
                  </span>
                  <span>Delivery: {form.scheduledDate || "Flexible"}</span>
                </div>
              </div>
            </div>

            {/* Complimentary Luxury Touches Card to Balance Height + Dark Marquee Strip */}
            <div className="bg-white rounded-3xl border border-[#D6B477]/45 overflow-hidden shadow-sm flex-1 flex flex-col justify-between">
              <div className="p-6">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B87945] font-semibold">
                  Included With Every Gift Order
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#38231E] mt-1">
                  The Atelier Unboxing Ritual
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 text-xs text-[#38231E]/80">
                  <div className="p-3 rounded-2xl bg-[#F9EFE2]/70 flex flex-col gap-1.5">
                    <Gift className="w-4 h-4 text-[#581C2B]" />
                    <strong className="text-[#38231E]">Satin Ribbon</strong>
                    <span>Hand-tied burgundy &amp; gold ribbon</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#F9EFE2]/70 flex flex-col gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#581C2B]" />
                    <strong className="text-[#38231E]">Wax-Sealed Card</strong>
                    <span>Calligraphed on textured cotton paper</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#F9EFE2]/70 flex flex-col gap-1.5">
                    <Truck className="w-4 h-4 text-[#581C2B]" />
                    <strong className="text-[#38231E]">Chilled Dispatch</strong>
                    <span>4°C van delivery with live tracking</span>
                  </div>
                </div>
              </div>

              {/* Dark Chocolate & Gold Marquee Strip */}
              <div className="bg-[#38231E] text-[#D6B477] py-3 border-t border-[#D6B477]/40 overflow-hidden">
                <div className="animate-atelier-marquee text-[11px] uppercase tracking-[0.24em] font-medium whitespace-nowrap">
                  <span className="px-6">✦ Hand-Tied Satin Ribbon</span>
                  <span className="px-6">✦ Wax-Sealed Cotton Note</span>
                  <span className="px-6">✦ Gold Foil Keepsake Box</span>
                  <span className="px-6">✦ 4°C Chilled Van Delivery</span>
                  <span className="px-6">✦ Same-Day Metro Dispatch</span>
                  <span className="px-6">✦ Hand-Tied Satin Ribbon</span>
                  <span className="px-6">✦ Wax-Sealed Cotton Note</span>
                  <span className="px-6">✦ Gold Foil Keepsake Box</span>
                  <span className="px-6">✦ 4°C Chilled Van Delivery</span>
                  <span className="px-6">✦ Same-Day Metro Dispatch</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
