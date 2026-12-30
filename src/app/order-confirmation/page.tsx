"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, MapPin, Package } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function OrderConfirmationPage() {
  const { orders } = useStore();
  const latest = orders[0];

  return (
    <div className="bg-[#FFF8EF] max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-white rounded-3xl border border-[#D6B477]/50 p-8 sm:p-12 text-center shadow-sm">
        <CheckCircle2 className="w-14 h-14 text-[#581C2B] mx-auto mb-4 stroke-[1.5]" />
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#B87945] font-semibold">
          Demo Order Confirmed
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#38231E] mt-2">
          Thank You! Your Indulgence is <span className="italic text-[#581C2B]">Reserved</span>
        </h1>
        {latest && (
          <>
            <p className="text-sm text-[#38231E]/75 mt-3">
              Order Reference: <strong className="text-[#581C2B]">{latest.id}</strong> • {latest.estimatedDelivery}
            </p>
            <div className="mt-6 p-5 rounded-2xl bg-[#F9EFE2] border border-[#D6B477]/35 text-left text-xs space-y-2">
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#B87945]" /> <strong>Delivery:</strong> {latest.deliveryAddress}</p>
              <p className="flex items-center gap-2"><Package className="w-4 h-4 text-[#B87945]" /> <strong>Total:</strong> ₹{latest.total.toLocaleString("en-IN")} ({latest.paymentMethod})</p>
            </div>
          </>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/track-order" className="px-8 py-3.5 rounded-full bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-[0.2em]">
            Track Order Progress
          </Link>
          <Link href="/shop" className="px-8 py-3.5 rounded-full border border-[#38231E] text-[#38231E] text-xs uppercase tracking-[0.2em]">
            Continue Browsing
          </Link>
        </div>
      </div>
    </div>
  );
}
