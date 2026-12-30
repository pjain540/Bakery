"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Camera, Mail, MapPin, Phone } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      showToast("Please enter a valid email address");
      return;
    }
    setSubscribed(true);
    setEmail("");
    showToast("Welcome to the Crème & Crust Atelier List");
  };

  return (
    <footer className="bg-[#38231E] text-[#FFF8EF] border-t border-[#D6B477]/30">
      {/* Newsletter Band */}
      <div className="border-b border-[#D6B477]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#D6B477] mb-2">
              The Atelier Dispatch
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl font-light leading-tight">
              Receive seasonal tasting menus &amp; <span className="italic text-[#EBCBC6]">early festive pre-orders</span>.
            </h3>
          </div>
          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="p-4 border border-[#D6B477]/40 bg-[#581C2B]/40 text-sm text-[#FFF8EF]">
                Thank you! You&apos;re on our private tasting list. Use <span className="text-[#D6B477] font-semibold">INDULGE10</span> on your first order.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-[#FFF8EF]/10 border border-[#D6B477]/40 px-4 py-3.5 text-sm text-[#FFF8EF] placeholder:text-[#FFF8EF]/50 focus:outline-none focus:border-[#D6B477]"
                />
                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#D6B477] hover:bg-[#FFF8EF] text-[#38231E] text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  Join Atelier <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <p className="font-serif text-2xl font-semibold tracking-wider text-[#FFF8EF]">
            Crème <span className="text-[#D6B477] italic font-normal">&amp;</span> Crust
          </p>
          <p className="text-xs uppercase tracking-[0.22em] text-[#D6B477] mt-1 mb-4">
            Luxury Bakery &amp; Patisserie
          </p>
          <p className="text-sm text-[#FFF8EF]/75 leading-relaxed">
            Marrying French patisserie precision with India&apos;s heirloom saffron, cardamom, and festive gifting culture.
          </p>
          <div className="flex items-center gap-3 mt-5">
            <a
              href="#instagram"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-[#D6B477]/40 flex items-center justify-center hover:bg-[#D6B477] hover:text-[#38231E] transition-colors"
            >
              <Camera className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              aria-label="Email"
              className="w-9 h-9 rounded-full border border-[#D6B477]/40 flex items-center justify-center hover:bg-[#D6B477] hover:text-[#38231E] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.22em] text-[#D6B477] font-semibold mb-4">
            Collections
          </h4>
          <ul className="space-y-2.5 text-sm text-[#FFF8EF]/80">
            <li><Link href="/shop" className="hover:text-[#D6B477]">Shop All Desserts</Link></li>
            <li><Link href="/category/indian-fusion-desserts" className="hover:text-[#D6B477]">Indian Fusion Collection</Link></li>
            <li><Link href="/category/celebration-cakes" className="hover:text-[#D6B477]">Celebration &amp; Wedding Cakes</Link></li>
            <li><Link href="/gift-hampers" className="hover:text-[#D6B477]">Luxury Gift Hampers</Link></li>
            <li><Link href="/festivals" className="hover:text-[#D6B477]">Festival Editions</Link></li>
            <li><Link href="/subscriptions" className="hover:text-[#D6B477]">Dessert Subscriptions</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.22em] text-[#D6B477] font-semibold mb-4">
            Studios &amp; Story
          </h4>
          <ul className="space-y-2.5 text-sm text-[#FFF8EF]/80">
            <li><Link href="/custom-cake" className="hover:text-[#D6B477]">Build Your Own Cake</Link></li>
            <li><Link href="/ai-designer" className="hover:text-[#D6B477]">AI Cake Designer (Demo)</Link></li>
            <li><Link href="/dessert-quiz" className="hover:text-[#D6B477]">Dessert Personality Quiz</Link></li>
            <li><Link href="/occasions" className="hover:text-[#D6B477]">Occasion Planner</Link></li>
            <li><Link href="/our-story" className="hover:text-[#D6B477]">Our Craftsmanship</Link></li>
            <li><Link href="/journal" className="hover:text-[#D6B477]">Baking Journal</Link></li>
            <li><Link href="/gallery" className="hover:text-[#D6B477]">Customer Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.22em] text-[#D6B477] font-semibold mb-4">
            Flagship Ateliers
          </h4>
          <ul className="space-y-3 text-sm text-[#FFF8EF]/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#D6B477] shrink-0 mt-0.5" />
              <span>Pali Hill, Bandra West, Mumbai • Khan Market, New Delhi • Indiranagar, Bengaluru</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D6B477] shrink-0" />
              <span>+91 22 4890 2400 (9 AM – 9 PM)</span>
            </li>
            <li className="pt-2 space-x-3 text-xs">
              <Link href="/track-order" className="underline underline-offset-4 hover:text-[#D6B477]">Track Order</Link>
              <Link href="/faq" className="underline underline-offset-4 hover:text-[#D6B477]">FAQ &amp; Care</Link>
              <Link href="/rewards" className="underline underline-offset-4 hover:text-[#D6B477]">Loyalty</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#D6B477]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF8EF]/60">
          <p>© 2026 Crème &amp; Crust Bakery India. Frontend Demonstration Experience.</p>
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="px-2.5 py-1 border border-[#D6B477]/30 rounded-sm text-[#D6B477]">UPI</span>
            <span className="px-2.5 py-1 border border-[#D6B477]/30 rounded-sm">VISA</span>
            <span className="px-2.5 py-1 border border-[#D6B477]/30 rounded-sm">MASTERCARD</span>
            <span className="px-2.5 py-1 border border-[#D6B477]/30 rounded-sm">RUPAY</span>
            <span className="px-2.5 py-1 border border-[#D6B477]/30 rounded-sm">AMEX</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
