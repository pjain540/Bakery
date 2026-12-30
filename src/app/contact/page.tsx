"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PageBanner } from "@/components/PageBanner";

export default function ContactPage() {
  const { showToast } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [type, setType] = useState<"General" | "Custom Cake Enquiry">("Custom Cake Enquiry");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast("Enquiry received (Demo)");
  };

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Speak With Our Pastry Chefs"
        subtitle="Bespoke wedding cake consultations, milestone tastings & concierge enquiries across India."
        image="/images/cake-wedding-tiered.jpg"
        eyebrow="Concierge & Bespoke Enquiries"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-serif text-3xl font-light text-[#38231E]">
            Bandra, Khan Market &amp; <span className="italic text-[#581C2B]">Indiranagar</span>
          </h2>
          <p className="text-sm text-[#38231E]/80 leading-relaxed">
            Planning a destination wedding cake, milestone anniversary, or bespoke tasting? Share your vision with our Bandra, Khan Market, or Indiranagar ateliers.
          </p>
          <div className="space-y-4 pt-4 text-sm">
            <p className="flex items-center gap-3"><Phone className="w-4 h-4 text-[#581C2B]" /> +91 22 4890 2400</p>
            <p className="flex items-center gap-3"><Mail className="w-4 h-4 text-[#581C2B]" /> concierge@cremeandcrust.in (Demo)</p>
            <p className="flex items-center gap-3"><MapPin className="w-4 h-4 text-[#581C2B]" /> Pali Hill, Bandra West, Mumbai 400050</p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#D6B477]/40 p-6 sm:p-10">
          {submitted ? (
            <div className="text-center py-12">
              <CheckCircle2 className="w-12 h-12 text-[#581C2B] mx-auto mb-3" />
              <h2 className="font-serif text-3xl text-[#38231E]">Enquiry Received (Demo)</h2>
              <p className="text-sm text-[#38231E]/75 mt-2">
                Our cake concierge typically responds within 4 business hours.
              </p>
              <button type="button" onClick={() => setSubmitted(false)} className="mt-6 px-6 py-2.5 border border-[#38231E] text-xs uppercase tracking-wider">
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex gap-3 mb-2">
                {(["Custom Cake Enquiry", "General"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={`px-4 py-2 text-xs uppercase tracking-wider border ${
                      type === t ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B]" : "border-[#D6B477]/40"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input required placeholder="Your Name" className="border border-[#D6B477]/40 px-3 py-2.5 text-sm" />
                <input required type="email" placeholder="Email Address" className="border border-[#D6B477]/40 px-3 py-2.5 text-sm" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input required placeholder="Phone (+91)" className="border border-[#D6B477]/40 px-3 py-2.5 text-sm" />
                <input type="date" className="border border-[#D6B477]/40 px-3 py-2.5 text-sm" />
              </div>
              <textarea required rows={4} placeholder="Tell us about your occasion, guest count, and preferred flavours..." className="w-full border border-[#D6B477]/40 p-3 text-sm" />
              <button type="submit" className="w-full py-4 bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-[0.2em] font-semibold transition-colors">
                Submit {type}
              </button>
            </form>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
