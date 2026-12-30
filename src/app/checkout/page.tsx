"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, CreditCard, Lock, MapPin, ShieldCheck, Smartphone, Wallet } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PageBanner } from "@/components/PageBanner";

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  phone: z.string().min(10, "Valid 10-digit mobile number required"),
  address: z.string().min(6, "Delivery street address is required"),
  city: z.enum(["Mumbai", "New Delhi", "Gurugram", "Bengaluru", "Pune", "Hyderabad"]),
  pincode: z.string().regex(/^\d{6}$/, "6-digit Indian PIN code required"),
  slot: z.string(),
  paymentMethod: z.enum(["UPI Demo (GPay / PhonePe)", "Card Demo (Visa / Mastercard)", "Cash on Delivery (Demo)"]),
});

type CheckoutForm = z.infer<typeof schema>;

const PAYMENT_OPTIONS: { value: CheckoutForm["paymentMethod"]; desc: string; icon: typeof Smartphone }[] = [
  { value: "UPI Demo (GPay / PhonePe)", desc: "Instant simulated UPI approval", icon: Smartphone },
  { value: "Card Demo (Visa / Mastercard)", desc: "Demo credit / debit card", icon: CreditCard },
  { value: "Cash on Delivery (Demo)", desc: "Pay at your doorstep", icon: Wallet },
];

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    cartSubtotal,
    discountAmount,
    giftWrap,
    deliveryCharge,
    cartTotal,
    user,
    placeOrder,
    showToast,
  } = useStore();
  const [submitting, setSubmitting] = useState(false);

  const defaultAddr = user.addresses[0];

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: user.name,
      phone: user.phone.replace(/\s+/g, "").slice(-10),
      address: defaultAddr?.line1 || "14th Road, Pali Hill, Bandra West",
      city: "Mumbai",
      pincode: defaultAddr?.pincode || "400050",
      slot: "Today, 6:00 PM – 8:00 PM",
      paymentMethod: "UPI Demo (GPay / PhonePe)",
    },
  });

  const selectedPayment = watch("paymentMethod");

  const onSubmit = (data: CheckoutForm) => {
    setSubmitting(true);
    setTimeout(() => {
      placeOrder({
        deliveryAddress: `${data.address}, ${data.city} ${data.pincode}`,
        paymentMethod: data.paymentMethod,
        estimatedDelivery: data.slot,
      });
      router.push("/order-confirmation");
    }, 700);
  };

  if (cart.length === 0) {
    return (
      <div className="bg-[#FFF8EF]">
        <PageBanner
          title="Atelier Checkout"
          subtitle="Your shopping bag is currently empty."
          image="/images/hero-patisserie.jpg"
          backHref="/shop"
          backLabel="Back to Shop"
        />
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <p className="text-sm text-[#38231E]/70">Add a cake or hamper before proceeding to checkout.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Atelier Checkout"
        subtitle="White-glove temperature-controlled delivery across Mumbai, Delhi NCR, Bengaluru, Pune & Hyderabad."
        image="/images/hero-patisserie.jpg"
        backHref="/cart"
        backLabel="Back to Bag"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 p-4 rounded-2xl bg-[#F9EFE2] border border-[#D6B477] text-xs text-[#581C2B] flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>
            <strong>Frontend Demonstration Checkout:</strong> No real payment is processed or charged. Orders are stored locally in your browser.
          </span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#D6B477]/45 p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#581C2B] text-[#FFF8EF] text-xs font-semibold flex items-center justify-center">
                  1
                </span>
                <h2 className="font-serif text-2xl font-semibold">White-Glove Delivery Details</h2>
              </div>

              {/* Saved Address Quick-Fill Chips */}
              <div className="flex flex-wrap gap-2">
                {user.addresses.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => {
                      setValue("address", addr.line1);
                      setValue("pincode", addr.pincode);
                      showToast(`Filled ${addr.label}`);
                    }}
                    className="px-3 py-1 rounded-full bg-[#F9EFE2] hover:bg-[#D6B477]/40 border border-[#D6B477]/50 text-[11px] text-[#581C2B] flex items-center gap-1 transition-colors"
                  >
                    <MapPin className="w-3 h-3" /> {addr.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-1.5">
                  Full Name
                </label>
                <input
                  {...register("fullName")}
                  className="w-full border border-[#D6B477]/45 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#581C2B]"
                />
                {errors.fullName && <p className="text-xs text-[#581C2B] mt-1">{errors.fullName.message}</p>}
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-1.5">
                  Mobile Number (+91)
                </label>
                <input
                  {...register("phone")}
                  className="w-full border border-[#D6B477]/45 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#581C2B]"
                />
                {errors.phone && <p className="text-xs text-[#581C2B] mt-1">{errors.phone.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-1.5">
                Street Address &amp; Landmark
              </label>
              <input
                {...register("address")}
                className="w-full border border-[#D6B477]/45 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#581C2B]"
              />
              {errors.address && <p className="text-xs text-[#581C2B] mt-1">{errors.address.message}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-1.5">
                  City
                </label>
                <select {...register("city")} className="w-full border border-[#D6B477]/45 rounded-xl px-3 py-2.5 text-sm bg-white">
                  <option>Mumbai</option>
                  <option>New Delhi</option>
                  <option>Gurugram</option>
                  <option>Bengaluru</option>
                  <option>Pune</option>
                  <option>Hyderabad</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-1.5">
                  PIN Code
                </label>
                <input
                  {...register("pincode")}
                  className="w-full border border-[#D6B477]/45 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#581C2B]"
                />
                {errors.pincode && <p className="text-xs text-[#581C2B] mt-1">{errors.pincode.message}</p>}
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#581C2B] mb-1.5">
                  Delivery Slot
                </label>
                <select {...register("slot")} className="w-full border border-[#D6B477]/45 rounded-xl px-3 py-2.5 text-sm bg-white">
                  <option>Today, 6:00 PM – 8:00 PM</option>
                  <option>Tomorrow, 11:00 AM – 1:00 PM</option>
                  <option>Tomorrow, 4:00 PM – 6:00 PM</option>
                </select>
              </div>
            </div>

            <div className="pt-5 border-t border-[#D6B477]/25">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#581C2B] text-[#FFF8EF] text-xs font-semibold flex items-center justify-center">
                  2
                </span>
                <h2 className="font-serif text-2xl font-semibold">Demo Payment Method</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {PAYMENT_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = selectedPayment === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between gap-2 ${
                        active
                          ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B] shadow-sm"
                          : "bg-[#FFF8EF]/50 border-[#D6B477]/45 hover:border-[#581C2B]"
                      }`}
                    >
                      <input type="radio" value={opt.value} {...register("paymentMethod")} className="hidden" />
                      <div className="flex items-center justify-between">
                        <Icon className={`w-4 h-4 ${active ? "text-[#D6B477]" : "text-[#581C2B]"}`} />
                        {active && <Check className="w-4 h-4 text-[#D6B477]" />}
                      </div>
                      <div>
                        <p className="font-semibold text-xs leading-snug">{opt.value}</p>
                        <p className={`text-[10px] mt-0.5 ${active ? "text-[#EBCBC6]" : "text-[#38231E]/65"}`}>
                          {opt.desc}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column (5 cols) — Order Review with Thumbnails & Itemized Totals */}
          <div className="lg:col-span-5 bg-[#F9EFE2] rounded-3xl border border-[#D6B477]/45 p-6 sm:p-8 h-fit space-y-5 shadow-sm lg:sticky lg:top-24">
            <h2 className="font-serif text-2xl font-semibold">Order Review ({cart.length})</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.cartItemId} className="flex items-center gap-3 text-xs bg-white p-3 rounded-2xl border border-[#D6B477]/25">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[#38231E] truncate">
                      {item.name} × {item.quantity}
                    </p>
                    <p className="text-[#B87945] text-[11px]">{item.variantLabel}</p>
                  </div>
                  <span className="font-semibold text-[#581C2B]">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs text-[#38231E]/85 pt-3 border-t border-[#D6B477]/30">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{cartSubtotal.toLocaleString("en-IN")}</span></div>
              {discountAmount > 0 && <div className="flex justify-between text-emerald-700"><span>Coupon Discount</span><span>-₹{discountAmount.toLocaleString("en-IN")}</span></div>}
              {giftWrap && <div className="flex justify-between"><span>Royal Gift Wrap</span><span>₹190</span></div>}
              <div className="flex justify-between"><span>Delivery</span><span>{deliveryCharge === 0 ? "Complimentary" : `₹${deliveryCharge}`}</span></div>
              <div className="flex justify-between font-serif text-2xl font-semibold text-[#38231E] pt-3 border-t border-[#D6B477]/30">
                <span>Demo Total</span>
                <span className="text-[#581C2B]">₹{cartTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-full bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <Lock className="w-4 h-4 text-[#D6B477]" />
              {submitting ? "Placing Demo Order..." : "Place Demo Order"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
