"use client";

import React, { useState } from "react";
import { Gift, Heart, ShoppingBag, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";
import { CartGiftOptions } from "@/types";
import { PageBanner } from "@/components/PageBanner";

export default function GiftHampersPage() {
  const { giftOptions, setGiftOptions, setGiftWrap, addToCart, setIsCartOpen, showToast } = useStore();
  const [form, setForm] = useState<CartGiftOptions>({
    ...giftOptions,
    isGift: true,
    recipientName: giftOptions.recipientName || "Meera & Kabir",
    message: giftOptions.message || "Wishing you warmth, light, and a little sweetness.",
    scheduledDate: giftOptions.scheduledDate || "2027-01-15",
  });

  const hampers = PRODUCTS.filter((p) =>
    ["prod-10", "prod-8", "prod-9", "prod-15"].includes(p.id)
  );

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
      <section className="bg-[#F9EFE2] border-y border-[#D6B477]/30 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5 bg-white p-6 sm:p-8 border border-[#D6B477]/35">
            <h2 className="font-serif text-3xl font-light text-[#38231E]">
              Personalize Your <span className="italic text-[#581C2B]">Gift Experience</span>
            </h2>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-2">Gift Packaging</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(["Signature Ivory Box", "Royal Burgundy Velvet", "Gold Foil Keepsake"] as const).map((pkg) => (
                  <button
                    key={pkg}
                    type="button"
                    onClick={() => setForm({ ...form, packaging: pkg })}
                    className={`p-3 border text-xs text-left ${
                      form.packaging === pkg ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B]" : "border-[#D6B477]/40"
                    }`}
                  >
                    {pkg}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-2">Greeting Card Motif</label>
              <div className="grid grid-cols-2 gap-2">
                {(["Minimalist Gold", "Festive Lotus", "Floral Blush", "Handwritten Parchment"] as const).map((card) => (
                  <button
                    key={card}
                    type="button"
                    onClick={() => setForm({ ...form, greetingCard: card })}
                    className={`p-2.5 border text-xs text-left ${
                      form.greetingCard === card ? "bg-[#38231E] text-[#FFF8EF] border-[#38231E]" : "border-[#D6B477]/40"
                    }`}
                  >
                    {card}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Recipient Name</label>
                <input
                  type="text"
                  value={form.recipientName}
                  onChange={(e) => setForm({ ...form, recipientName: e.target.value })}
                  className="w-full border border-[#D6B477]/40 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Scheduled Delivery</label>
                <input
                  type="date"
                  value={form.scheduledDate}
                  onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })}
                  className="w-full border border-[#D6B477]/40 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Personal Message</label>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full border border-[#D6B477]/40 p-3 text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={saveGiftPrefs}
                className="px-6 py-3 bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-widest"
              >
                Save Gift Options to Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart({
                    productId: "voucher-2500",
                    name: "Crème & Crust Digital Gift Voucher",
                    image: "/images/hamper-luxury.jpg",
                    variantLabel: "₹2,500 Atelier Credit",
                    price: 2500,
                    quantity: 1,
                    customNote: `For ${form.recipientName}`,
                  });
                  setIsCartOpen(true);
                }}
                className="px-6 py-3 border border-[#38231E] text-[#38231E] text-xs uppercase tracking-widest flex items-center gap-1.5"
              >
                <ShoppingBag className="w-3.5 h-3.5" /> Add ₹2,500 Gift Voucher
              </button>
            </div>
          </div>

          {/* Live Digital Gift Card Preview */}
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#B87945] font-semibold">
              Live Digital Gift Card Preview
            </p>
            <div className="bg-[#581C2B] text-[#FFF8EF] p-8 sm:p-10 border-2 border-[#D6B477] shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#D6B477]/30 pb-4 mb-6">
                <span className="font-serif text-xl">
                  Crème <span className="text-[#D6B477] italic">&amp;</span> Crust
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#D6B477]">
                  {form.greetingCard}
                </span>
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#EBCBC6]">Dear {form.recipientName || "Patron"},</p>
              <p className="font-serif italic text-2xl sm:text-3xl leading-relaxed mt-3 text-[#FFF8EF]">
                &ldquo;{form.message || "With warmth and sweetness."}&rdquo;
              </p>
              <div className="mt-8 pt-4 border-t border-[#D6B477]/30 flex items-center justify-between text-xs text-[#D6B477]">
                <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5" /> {form.packaging}</span>
                <span>Delivery: {form.scheduledDate || "Flexible"}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
