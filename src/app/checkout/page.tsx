"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, ShieldCheck } from "lucide-react";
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

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, user, placeOrder } = useStore();
  const [submitting, setSubmitting] = useState(false);

  const defaultAddr = user.addresses[0];

  const {
    register,
    handleSubmit,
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

  const onSubmit = (data: CheckoutForm) => {
    setSubmitting(true);
    setTimeout(() => {
      placeOrder({
        deliveryAddress: `${data.address}, ${data.city} ${data.pincode}`,
        paymentMethod: data.paymentMethod,
        estimatedDelivery: data.slot,
      });
      router.push("/order-confirmation");
    }, 800);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-[#38231E]">Your bag is empty</h1>
        <p className="text-sm text-[#38231E]/70 mt-2">Add a cake or hamper before proceeding to checkout.</p>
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
      <div className="mb-8 p-3.5 bg-[#F9EFE2] border border-[#D6B477] text-xs text-[#581C2B] flex items-center gap-2">
        <ShieldCheck className="w-4 h-4 shrink-0" />
        <span>
          <strong>Frontend Demonstration Checkout:</strong> No real payment is processed or charged. Orders are stored locally in your browser.
        </span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 bg-white border border-[#D6B477]/35 p-6 sm:p-8 space-y-5">
          <h2 className="font-serif text-2xl font-semibold">1. White-Glove Delivery Details</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Full Name</label>
              <input {...register("fullName")} className="w-full border border-[#D6B477]/40 px-3 py-2.5 text-sm" />
              {errors.fullName && <p className="text-xs text-[#581C2B] mt-1">{errors.fullName.message}</p>}
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Mobile Number (+91)</label>
              <input {...register("phone")} className="w-full border border-[#D6B477]/40 px-3 py-2.5 text-sm" />
              {errors.phone && <p className="text-xs text-[#581C2B] mt-1">{errors.phone.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Street Address &amp; Landmark</label>
            <input {...register("address")} className="w-full border border-[#D6B477]/40 px-3 py-2.5 text-sm" />
            {errors.address && <p className="text-xs text-[#581C2B] mt-1">{errors.address.message}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">City</label>
              <select {...register("city")} className="w-full border border-[#D6B477]/40 px-3 py-2.5 text-sm bg-white">
                <option>Mumbai</option>
                <option>New Delhi</option>
                <option>Gurugram</option>
                <option>Bengaluru</option>
                <option>Pune</option>
                <option>Hyderabad</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">PIN Code</label>
              <input {...register("pincode")} className="w-full border border-[#D6B477]/40 px-3 py-2.5 text-sm" />
              {errors.pincode && <p className="text-xs text-[#581C2B] mt-1">{errors.pincode.message}</p>}
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Delivery Slot</label>
              <select {...register("slot")} className="w-full border border-[#D6B477]/40 px-3 py-2.5 text-sm bg-white">
                <option>Today, 6:00 PM – 8:00 PM</option>
                <option>Tomorrow, 11:00 AM – 1:00 PM</option>
                <option>Tomorrow, 4:00 PM – 6:00 PM</option>
              </select>
            </div>
          </div>

          <h2 className="font-serif text-2xl font-semibold pt-4 border-t border-[#D6B477]/25">
            2. Demo Payment Method
          </h2>
          <div className="space-y-2.5 text-sm">
            {(["UPI Demo (GPay / PhonePe)", "Card Demo (Visa / Mastercard)", "Cash on Delivery (Demo)"] as const).map((m) => (
              <label key={m} className="flex items-center gap-3 p-3.5 border border-[#D6B477]/40 cursor-pointer hover:bg-[#F9EFE2]/50">
                <input type="radio" value={m} {...register("paymentMethod")} className="accent-[#581C2B]" />
                <span>{m}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#F9EFE2] border border-[#D6B477]/40 p-6 sm:p-8 h-fit space-y-5">
          <h2 className="font-serif text-2xl font-semibold">Order Review ({cart.length})</h2>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {cart.map((item) => (
              <div key={item.cartItemId} className="flex justify-between text-xs gap-3">
                <div>
                  <p className="font-medium text-[#38231E]">{item.name} × {item.quantity}</p>
                  <p className="text-[#B87945]">{item.variantLabel}</p>
                </div>
                <span className="font-semibold">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#D6B477]/30 flex justify-between font-serif text-2xl font-semibold">
            <span>Demo Total</span>
            <span className="text-[#581C2B]">₹{cartTotal.toLocaleString("en-IN")}</span>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2 transition-colors"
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
