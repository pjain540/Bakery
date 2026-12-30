"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Gift, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PageBanner } from "@/components/PageBanner";

export default function CartPage() {
  const {
    cart,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    discountAmount,
    giftWrap,
    setGiftWrap,
    deliveryCharge,
    cartTotal,
  } = useStore();

  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Your Atelier Bag"
        subtitle="Review your handcrafted selections, apply promo codes & add keepsake gift wrapping."
        image="/images/chocolates-pralines.jpg"
        backHref="/shop"
        backLabel="Continue Shopping"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {cart.length === 0 ? (
          <div className="text-center py-20 bg-[#F9EFE2] rounded-3xl border border-[#D6B477]/40">
            <ShoppingBag className="w-12 h-12 mx-auto text-[#D6B477] mb-4 stroke-[1.3]" />
            <p className="font-serif text-3xl text-[#38231E]">Your shopping bag is empty</p>
            <Link
              href="/shop"
              className="inline-block mt-6 px-8 py-3.5 rounded-full bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-[0.2em]"
            >
              Browse Desserts
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.cartItemId}
                  className="bg-white rounded-2xl border border-[#D6B477]/35 p-5 flex gap-5 items-center shadow-sm"
                >
                  <img src={item.image} alt={item.name} className="w-24 h-28 object-cover rounded-xl shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-serif text-xl font-semibold text-[#38231E]">{item.name}</h3>
                    <p className="text-xs text-[#B87945] mt-0.5">{item.variantLabel} • {item.dietary}</p>
                    {item.customNote && <p className="text-xs italic text-[#38231E]/70 mt-1">Note: {item.customNote}</p>}
                    <div className="flex items-center gap-4 mt-4">
                      <div className="inline-flex items-center border border-[#D6B477]/45 rounded-full overflow-hidden">
                        <button type="button" onClick={() => updateCartQty(item.cartItemId, -1)} className="px-3 py-1.5 hover:bg-[#F9EFE2]">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-medium">{item.quantity}</span>
                        <button type="button" onClick={() => updateCartQty(item.cartItemId, 1)} className="px-3 py-1.5 hover:bg-[#F9EFE2]">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button type="button" onClick={() => removeFromCart(item.cartItemId)} className="text-xs text-[#581C2B] flex items-center gap-1 hover:underline">
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                  <span className="font-serif text-xl font-semibold text-[#581C2B]">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 bg-[#F9EFE2] rounded-3xl border border-[#D6B477]/45 p-6 h-fit space-y-5 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold">Order Summary</h2>

              {/* Free Delivery Progress */}
              <div className="p-3.5 rounded-2xl bg-white border border-[#D6B477]/35 text-xs">
                {cartSubtotal >= 1200 ? (
                  <p className="text-[#581C2B] font-medium">
                    Complimentary Chilled Van Delivery unlocked!
                  </p>
                ) : (
                  <p className="text-[#38231E]/80">
                    Add <strong className="text-[#581C2B]">₹{(1200 - cartSubtotal).toLocaleString("en-IN")}</strong> more for complimentary delivery.
                  </p>
                )}
                <div className="w-full h-1.5 bg-[#EBCBC6] rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-[#581C2B] rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (cartSubtotal / 1200) * 100)}%` }}
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-xs cursor-pointer bg-white p-3.5 rounded-2xl border border-[#D6B477]/35">
                <input type="checkbox" checked={giftWrap} onChange={(e) => setGiftWrap(e.target.checked)} className="accent-[#581C2B]" />
                <Gift className="w-4 h-4 text-[#B87945]" />
                <span>Royal Burgundy Gift Wrap (+₹190)</span>
              </label>

              {appliedCoupon ? (
                <div className="flex justify-between text-xs bg-white p-3.5 rounded-2xl border border-[#581C2B]/30">
                  <span className="flex items-center gap-1 text-[#581C2B] font-semibold"><Tag className="w-3.5 h-3.5" /> {appliedCoupon}</span>
                  <button type="button" onClick={removeCoupon} className="underline">Remove</button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const res = applyCoupon(code);
                    setMsg(res.message);
                  }}
                  className="flex gap-2"
                >
                  <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon (INDULGE10)" className="flex-1 bg-white border border-[#D6B477]/45 rounded-full px-4 py-2 text-xs focus:outline-none" />
                  <button type="submit" className="px-5 py-2 rounded-full bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-wider">Apply</button>
                </form>
              )}
              {msg && !appliedCoupon && <p className="text-[11px] text-[#581C2B]">{msg}</p>}

              <div className="space-y-2 text-sm pt-3 border-t border-[#D6B477]/30">
                <div className="flex justify-between"><span>Subtotal</span><span>₹{cartSubtotal.toLocaleString("en-IN")}</span></div>
                {discountAmount > 0 && <div className="flex justify-between text-emerald-700"><span>Coupon Discount</span><span>-₹{discountAmount.toLocaleString("en-IN")}</span></div>}
                {giftWrap && <div className="flex justify-between"><span>Gift Wrap</span><span>₹190</span></div>}
                <div className="flex justify-between"><span>Delivery</span><span>{deliveryCharge === 0 ? "Complimentary" : `₹${deliveryCharge}`}</span></div>
                <div className="flex justify-between font-serif text-xl font-semibold pt-3 border-t border-[#D6B477]/30">
                  <span>Total <span className="text-[11px] font-sans font-normal text-[#38231E]/60">(incl. taxes)</span></span>
                  <span className="text-[#581C2B]">₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full py-4 rounded-full bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
