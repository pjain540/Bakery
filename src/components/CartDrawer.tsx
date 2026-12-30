"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Minus, Plus, ShoppingBag, Tag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    addToCart,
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

  const [couponInput, setCouponInput] = useState("");
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponMsg({ ok: res.ok, text: res.message });
    if (res.ok) setCouponInput("");
  };

  const addOns = PRODUCTS.filter((p) => ["prod-13", "prod-15", "prod-8"].includes(p.id)).filter(
    (p) => !cart.some((c) => c.productId === p.id)
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#38231E]/60 backdrop-blur-sm flex justify-end"
          onClick={() => setIsCartOpen(false)}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FFF8EF] h-full flex flex-col shadow-2xl border-l border-[#D6B477]/40"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#D6B477]/30 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#581C2B]" />
                <h2 className="font-serif text-2xl font-semibold text-[#38231E]">Your Atelier Bag</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close bag"
                className="p-1.5 text-[#38231E] hover:text-[#581C2B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            <div className="px-6 py-3 bg-[#F9EFE2] border-b border-[#D6B477]/20 text-xs text-[#38231E]">
              {cartSubtotal >= 1200 ? (
                <p className="text-[#581C2B] font-medium">
                  You&apos;ve unlocked <span className="font-semibold">Complimentary White-Glove Delivery</span>!
                </p>
              ) : (
                <p>
                  Add <span className="font-semibold text-[#581C2B]">₹{(1200 - cartSubtotal).toLocaleString("en-IN")}</span> more for complimentary delivery.
                </p>
              )}
              <div className="w-full h-1.5 bg-[#EBCBC6]/60 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-[#581C2B] transition-all duration-500"
                  style={{ width: `${Math.min(100, (cartSubtotal / 1200) * 100)}%` }}
                />
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {cart.length === 0 ? (
                <div className="text-center py-14">
                  <ShoppingBag className="w-12 h-12 mx-auto text-[#D6B477] mb-4 stroke-[1.3]" />
                  <p className="font-serif text-2xl text-[#38231E]">Your bag is empty</p>
                  <p className="text-sm text-[#38231E]/65 mt-2 mb-6">
                    Explore our freshly baked cakes, French entremets, and Indian fusion confections.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setIsCartOpen(false)}
                    className="inline-block px-7 py-3 bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-[0.2em]"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div
                      key={item.cartItemId}
                      className="flex gap-4 pb-5 border-b border-[#D6B477]/20"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-24 object-cover rounded-sm bg-[#F9EFE2] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2">
                          <h3 className="font-serif text-base font-semibold text-[#38231E] truncate">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.cartItemId)}
                            aria-label="Remove item"
                            className="text-[#38231E]/40 hover:text-[#581C2B]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#B87945] mt-0.5">
                          {item.variantLabel} {item.dietary ? `• ${item.dietary}` : ""}
                        </p>
                        {item.customNote && (
                          <p className="text-[11px] italic text-[#38231E]/70 mt-1">
                            Note: &ldquo;{item.customNote}&rdquo;
                          </p>
                        )}
                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#D6B477]/40 bg-white">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.cartItemId, -1)}
                              className="p-1.5 hover:bg-[#F9EFE2]"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-xs font-medium">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.cartItemId, 1)}
                              className="p-1.5 hover:bg-[#F9EFE2]"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-serif text-base font-semibold text-[#581C2B]">
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Gift Wrap Toggle */}
                  <div className="p-3.5 bg-[#F9EFE2] border border-[#D6B477]/30 flex items-center justify-between">
                    <label className="flex items-center gap-2.5 cursor-pointer text-xs text-[#38231E]">
                      <input
                        type="checkbox"
                        checked={giftWrap}
                        onChange={(e) => setGiftWrap(e.target.checked)}
                        className="accent-[#581C2B] w-4 h-4"
                      />
                      <Gift className="w-4 h-4 text-[#B87945]" />
                      <span>Royal Burgundy Ribbon &amp; Keepsake Card (+₹190)</span>
                    </label>
                  </div>

                  {/* Coupon */}
                  <div>
                    {appliedCoupon ? (
                      <div className="flex items-center justify-between px-3 py-2 bg-[#581C2B]/10 border border-[#581C2B]/30 text-xs">
                        <span className="flex items-center gap-1.5 text-[#581C2B] font-medium">
                          <Tag className="w-3.5 h-3.5" /> {appliedCoupon} applied (-₹{discountAmount.toLocaleString("en-IN")})
                        </span>
                        <button type="button" onClick={removeCoupon} className="underline text-[#38231E]">
                          Remove
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleApplyCoupon} className="flex gap-2">
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          placeholder="Promo code (try INDULGE10)"
                          className="flex-1 bg-white border border-[#D6B477]/40 px-3 py-2 text-xs focus:outline-none focus:border-[#581C2B]"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-wider"
                        >
                          Apply
                        </button>
                      </form>
                    )}
                    {couponMsg && !appliedCoupon && (
                      <p className={`text-[11px] mt-1 ${couponMsg.ok ? "text-emerald-700" : "text-[#581C2B]"}`}>
                        {couponMsg.text}
                      </p>
                    )}
                  </div>

                  {/* Recommended Add-ons */}
                  {addOns.length > 0 && (
                    <div className="pt-2">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#B87945] mb-2.5 font-semibold">
                        Pair With Your Order
                      </p>
                      <div className="space-y-2.5">
                        {addOns.slice(0, 2).map((addon) => (
                          <div key={addon.id} className="flex items-center gap-3 p-2.5 bg-white border border-[#D6B477]/20">
                            <img src={addon.images[0]} alt={addon.name} className="w-12 h-12 object-cover rounded-sm" />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-[#38231E] truncate">{addon.name}</p>
                              <p className="text-xs text-[#581C2B] font-semibold">₹{addon.price.toLocaleString("en-IN")}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                addToCart({
                                  productId: addon.id,
                                  name: addon.name,
                                  image: addon.images[0],
                                  variantLabel: addon.variants[0]?.label || "Standard",
                                  price: addon.price,
                                  quantity: 1,
                                  dietary: addon.dietary[0],
                                })
                              }
                              className="px-2.5 py-1.5 border border-[#581C2B] text-[#581C2B] hover:bg-[#581C2B] hover:text-[#FFF8EF] text-[10px] uppercase tracking-wider transition-colors"
                            >
                              + Add
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer Totals */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[#D6B477]/30 bg-white space-y-3">
                <div className="space-y-1.5 text-xs text-[#38231E]/80">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{cartSubtotal.toLocaleString("en-IN")}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Discount</span>
                      <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  {giftWrap && (
                    <div className="flex justify-between">
                      <span>Royal Gift Wrap</span>
                      <span>₹190</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Delivery</span>
                    <span>{deliveryCharge === 0 ? "Complimentary" : `₹${deliveryCharge}`}</span>
                  </div>
                  <div className="flex justify-between text-base font-serif font-semibold text-[#38231E] pt-2 border-t border-[#D6B477]/20">
                    <span>Estimated Total</span>
                    <span className="text-[#581C2B]">₹{cartTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Link
                    href="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="py-3 border border-[#38231E] text-[#38231E] text-center text-xs uppercase tracking-[0.16em] hover:bg-[#F9EFE2]"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="py-3 bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-center text-xs uppercase tracking-[0.16em] transition-colors"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
