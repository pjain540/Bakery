"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PageBanner } from "@/components/PageBanner";

export default function ContactPage() {
  const { showToast } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [type, setType] = useState<"Custom Cake Enquiry" | "Wedding Tasting" | "General">("Custom Cake Enquiry");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast("Enquiry received by our Atelier Concierge (Demo)");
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column (5 cols) — Concierge Info + Salon Preview */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-[#F9EFE2] border border-[#D6B477]/45 rounded-3xl p-7 space-y-5 shadow-sm">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#B87945] font-semibold">
                  Direct Atelier Desk
                </p>
                <h2 className="font-serif text-3xl font-light text-[#38231E] mt-1">
                  Bandra, Khan Market &amp; <span className="italic text-[#581C2B]">Indiranagar</span>
                </h2>
                <p className="text-sm text-[#38231E]/75 mt-2 leading-relaxed">
                  Planning a destination wedding cake, milestone anniversary, or private tasting? Our pastry concierge is at your service.
                </p>
              </div>

              <div className="space-y-3.5 pt-2 text-sm">
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 border border-[#D6B477]/30">
                  <Phone className="w-4 h-4 text-[#581C2B] shrink-0" />
                  <span>+91 22 4890 2400</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 border border-[#D6B477]/30">
                  <Mail className="w-4 h-4 text-[#581C2B] shrink-0" />
                  <span>concierge@cremeandcrust.in (Demo)</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 border border-[#D6B477]/30">
                  <MapPin className="w-4 h-4 text-[#581C2B] shrink-0" />
                  <span>14th Road, Pali Hill, Bandra West, Mumbai</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 border border-[#D6B477]/30">
                  <Clock className="w-4 h-4 text-[#581C2B] shrink-0" />
                  <span>Daily: 9:00 AM – 10:30 PM IST</span>
                </div>
              </div>
            </div>

            {/* 2-Photo Salon Moodboard */}
            <div className="bg-white border border-[#D6B477]/40 rounded-3xl p-4 shadow-sm">
              <div className="grid grid-cols-2 gap-3 h-40 overflow-hidden">
                <div className="h-full min-h-0 overflow-hidden rounded-2xl">
                  <img
                    src="/images/craft-pastry-chef.jpg"
                    alt="Chef consultation"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="h-full min-h-0 overflow-hidden rounded-2xl">
                  <img
                    src="/images/macarons-luxury.jpg"
                    alt="Tasting platter"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (7 cols) — Bespoke Enquiry Form with Background Image + Overlay */}
          <div className="lg:col-span-7 relative overflow-hidden bg-[#38231E] border border-[#D6B477]/50 rounded-3xl p-7 sm:p-10 shadow-xl flex flex-col justify-center text-[#FFF8EF]">
            <img
              src="/images/hero-patisserie.jpg"
              alt="Crème & Crust Atelier"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#38231E]/95 via-[#38231E]/85 to-[#581C2B]/80" />

            <div className="relative z-10">
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-14 h-14 text-[#D6B477] mx-auto mb-4 stroke-[1.5]" />
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF8EF]/10 border border-[#D6B477]/40 text-[10px] uppercase tracking-widest text-[#D6B477] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" /> Demo Confirmation
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#FFF8EF] mt-3">Enquiry Received</h2>
                <p className="text-sm text-[#FFF8EF]/80 mt-2 max-w-md mx-auto">
                  Our pastry concierge typically responds within 4 business hours to schedule your tasting or custom sketch.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 px-7 py-3 rounded-full border border-[#D6B477] text-[#D6B477] text-xs uppercase tracking-wider hover:bg-[#D6B477] hover:text-[#38231E] transition-colors"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#D6B477] font-semibold">
                    Private Consultation Form
                  </p>
                  <h2 className="font-serif text-3xl font-light text-[#FFF8EF] mt-1">
                    Share Your <span className="italic text-[#D6B477]">Celebration Brief</span>
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(["Custom Cake Enquiry", "Wedding Tasting", "General"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider border transition-colors ${
                        type === t
                          ? "bg-[#D6B477] text-[#38231E] border-[#D6B477] font-semibold"
                          : "border-[#D6B477]/45 text-[#FFF8EF] hover:border-[#D6B477]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="Your Full Name"
                    className="bg-[#FFF8EF]/95 text-[#38231E] placeholder:text-[#38231E]/55 border border-[#D6B477]/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D6B477]"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    className="bg-[#FFF8EF]/95 text-[#38231E] placeholder:text-[#38231E]/55 border border-[#D6B477]/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D6B477]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    required
                    placeholder="Mobile (+91)"
                    className="bg-[#FFF8EF]/95 text-[#38231E] placeholder:text-[#38231E]/55 border border-[#D6B477]/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D6B477]"
                  />
                  <select className="bg-[#FFF8EF]/95 text-[#38231E] border border-[#D6B477]/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D6B477]">
                    <option>Mumbai</option>
                    <option>New Delhi</option>
                    <option>Bengaluru</option>
                    <option>Pune</option>
                    <option>Hyderabad</option>
                  </select>
                  <input
                    type="date"
                    className="bg-[#FFF8EF]/95 text-[#38231E] border border-[#D6B477]/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D6B477]"
                  />
                </div>

                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your occasion, guest count, preferred flavours & theme..."
                  className="w-full bg-[#FFF8EF]/95 text-[#38231E] placeholder:text-[#38231E]/55 border border-[#D6B477]/50 rounded-xl p-4 text-sm focus:outline-none focus:border-[#D6B477]"
                />

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#D6B477] hover:bg-[#FFF8EF] text-[#38231E] text-xs uppercase tracking-[0.2em] font-semibold shadow-md transition-colors"
                >
                  Submit {type}
                </button>
              </form>
            )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
