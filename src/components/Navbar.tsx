"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { CATEGORIES, FESTIVALS } from "@/data/collections";

const ANNOUNCEMENTS = [
  "Complimentary white-glove delivery across Mumbai, Delhi NCR & Bengaluru on orders above ₹1,200",
  "Festive Atelier: Pre-order Royal Rasmalai & Motichoor Fusion Cakes • Use INDULGE10 for 10% off",
  "Limited Batch Today: Freshly baked Valrhona Noir & Alphonso Basque Cheesecakes",
  "Bespoke Wedding & Engagement Tasting Consultations now open for 2027",
];

export function Navbar() {
  const {
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsSearchOpen,
    setIsSurpriseOpen,
  } = useStore();

  const [annIdx, setAnnIdx] = useState(0);
  const [megaOpen, setMegaOpen] = useState<"shop" | "festivals" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Shop", href: "/shop", mega: "shop" as const },
    { label: "Custom Cakes", href: "/custom-cake" },
    { label: "Gift Hampers", href: "/gift-hampers" },
    { label: "Festivals", href: "/festivals", mega: "festivals" as const },
    { label: "Our Story", href: "/our-story" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Announcement Bar */}
      <div className="bg-[#581C2B] text-[#FFF8EF] text-[11px] sm:text-xs py-2 px-4 text-center tracking-wide border-b border-[#D6B477]/30">
        <AnimatePresence mode="wait">
          <motion.p
            key={annIdx}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.35 }}
            className="italic font-light tracking-wider"
          >
            {ANNOUNCEMENTS[annIdx]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Main Navigation */}
      <div
        className={`transition-all duration-300 border-b border-[#D6B477]/25 ${
          scrolled
            ? "bg-[#FFF8EF]/95 backdrop-blur-md shadow-[0_6px_30px_-10px_rgba(56,35,30,0.12)]"
            : "bg-[#FFF8EF]/95 backdrop-blur-sm"
        }`}
        onMouseLeave={() => setMegaOpen(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 text-[#38231E] hover:text-[#581C2B] shrink-0"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Brand Logo */}
          <Link href="/" className="flex flex-col items-start group shrink-0">
            <span className="font-serif text-2xl sm:text-[26px] font-semibold tracking-[0.06em] text-[#581C2B] leading-none whitespace-nowrap">
              Crème <span className="text-[#D6B477] italic font-normal">&amp;</span> Crust
            </span>
            <span className="text-[9px] uppercase tracking-[0.28em] text-[#B87945] mt-1 whitespace-nowrap">
              Luxury Bakery &amp; Patisserie
            </span>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navLinks.map((item) => (
              <div
                key={item.label}
                className="relative py-2"
                onMouseEnter={() => setMegaOpen(item.mega || null)}
              >
                <Link
                  href={item.href}
                  className="text-xs uppercase tracking-[0.16em] font-medium text-[#38231E] hover:text-[#581C2B] transition-colors flex items-center gap-1 whitespace-nowrap"
                >
                  {item.label}
                  {item.mega && <ChevronDown className="w-3 h-3 text-[#B87945]" />}
                </Link>
              </div>
            ))}
          </nav>

          {/* Right Utility Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsSurpriseOpen(true)}
              title="Surprise Me!"
              aria-label="Surprise Me"
              className="hidden sm:flex items-center justify-center p-2 text-[#581C2B] hover:text-[#B87945] transition-colors"
            >
              <Sparkles className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search"
              className="p-2 text-[#38231E] hover:text-[#581C2B] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative p-2 text-[#38231E] hover:text-[#581C2B] transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-0.5 w-4 h-4 rounded-full bg-[#D6B477] text-[#38231E] text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              aria-label="Account"
              className="p-2 text-[#38231E] hover:text-[#581C2B] transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Bag"
              className="relative p-2 text-[#38231E] hover:text-[#581C2B] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-0.5 w-4 h-4 rounded-full bg-[#581C2B] text-[#FFF8EF] text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="hidden lg:block absolute left-0 right-0 bg-[#FFF8EF] border-b border-[#D6B477]/40 shadow-2xl z-50"
            >
              <div className="max-w-7xl mx-auto px-8 py-8">
                {megaOpen === "shop" ? (
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#B87945] mb-3 font-semibold">
                          Patisserie &amp; Cakes
                        </p>
                        <ul className="space-y-2">
                          {CATEGORIES.slice(0, 7).map((cat) => (
                            <li key={cat.id}>
                              <Link
                                href={`/category/${cat.slug}`}
                                onClick={() => setMegaOpen(null)}
                                className="text-sm text-[#38231E] hover:text-[#581C2B] hover:translate-x-1 inline-block transition-all"
                              >
                                {cat.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#B87945] mb-3 font-semibold">
                          Confections &amp; Studios
                        </p>
                        <ul className="space-y-2">
                          {CATEGORIES.slice(7, 14).map((cat) => (
                            <li key={cat.id}>
                              <Link
                                href={`/category/${cat.slug}`}
                                onClick={() => setMegaOpen(null)}
                                className="text-sm text-[#38231E] hover:text-[#581C2B] hover:translate-x-1 inline-block transition-all"
                              >
                                {cat.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="col-span-3 border-l border-[#D6B477]/30 pl-6">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#B87945] mb-3 font-semibold">
                        Interactive Experiences
                      </p>
                      <ul className="space-y-2.5 text-sm">
                        <li><Link href="/custom-cake" onClick={() => setMegaOpen(null)} className="hover:text-[#581C2B] font-medium">Build Your Own Cake</Link></li>
                        <li><Link href="/ai-designer" onClick={() => setMegaOpen(null)} className="hover:text-[#581C2B] font-medium">AI Cake Designer (Demo)</Link></li>
                        <li><Link href="/dessert-quiz" onClick={() => setMegaOpen(null)} className="hover:text-[#581C2B] font-medium">Dessert Personality Quiz</Link></li>
                        <li><Link href="/occasions" onClick={() => setMegaOpen(null)} className="hover:text-[#581C2B] font-medium">Occasion Celebration Planner</Link></li>
                        <li><Link href="/subscriptions" onClick={() => setMegaOpen(null)} className="hover:text-[#581C2B] font-medium">Dessert Subscription Boxes</Link></li>
                        <li><Link href="/corporate-gifting" onClick={() => setMegaOpen(null)} className="hover:text-[#581C2B] font-medium">Corporate &amp; Group Gifting</Link></li>
                      </ul>
                    </div>

                    <div className="col-span-4 grid grid-cols-2 gap-4">
                      <Link
                        href="/category/indian-fusion-desserts"
                        onClick={() => setMegaOpen(null)}
                        className="group relative aspect-[4/3] overflow-hidden rounded-sm"
                      >
                        <img src="/images/fusion-rasmalai-cake.jpg" alt="Indian Fusion" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#38231E]/80 to-transparent flex items-end p-3">
                          <span className="text-xs uppercase tracking-wider text-[#FFF8EF] font-medium">Indian Fusion Edit →</span>
                        </div>
                      </Link>
                      <Link
                        href="/gift-hampers"
                        onClick={() => setMegaOpen(null)}
                        className="group relative aspect-[4/3] overflow-hidden rounded-sm"
                      >
                        <img src="/images/hamper-luxury.jpg" alt="Gift Hampers" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#38231E]/80 to-transparent flex items-end p-3">
                          <span className="text-xs uppercase tracking-wider text-[#FFF8EF] font-medium">Luxury Hampers →</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-5 gap-4">
                    {FESTIVALS.slice(0, 5).map((fest) => (
                      <Link
                        key={fest.slug}
                        href={`/festivals/${fest.slug}`}
                        onClick={() => setMegaOpen(null)}
                        className="group block"
                      >
                        <div className="aspect-[4/3] overflow-hidden rounded-sm mb-2">
                          <img src={fest.heroImage} alt={fest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <p className="font-serif text-base font-semibold text-[#38231E] group-hover:text-[#581C2B]">{fest.name}</p>
                        <p className="text-[11px] text-[#B87945] line-clamp-1">{fest.dateWindow}</p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#38231E]/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="w-80 max-w-[85vw] h-full bg-[#FFF8EF] p-6 overflow-y-auto flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#D6B477]/30">
                  <span className="font-serif text-xl font-semibold text-[#581C2B]">
                    Crème &amp; Crust
                  </span>
                  <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                    <X className="w-5 h-5 text-[#38231E]" />
                  </button>
                </div>
                <ul className="mt-5 space-y-3">
                  {navLinks.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-1.5 text-sm uppercase tracking-[0.14em] text-[#38231E] hover:text-[#581C2B] font-medium"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li className="pt-3 border-t border-[#D6B477]/30">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#B87945] mb-2">Experiences</p>
                    <div className="space-y-2 text-sm">
                      <Link href="/ai-designer" onClick={() => setMobileOpen(false)} className="block">AI Cake Designer</Link>
                      <Link href="/dessert-quiz" onClick={() => setMobileOpen(false)} className="block">Dessert Quiz</Link>
                      <Link href="/occasions" onClick={() => setMobileOpen(false)} className="block">Occasion Planner</Link>
                      <Link href="/subscriptions" onClick={() => setMobileOpen(false)} className="block">Subscriptions</Link>
                      <Link href="/track-order" onClick={() => setMobileOpen(false)} className="block">Track Order</Link>
                      <Link href="/rewards" onClick={() => setMobileOpen(false)} className="block">Loyalty Rewards</Link>
                    </div>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setIsSurpriseOpen(true);
                }}
                className="mt-6 w-full py-3 bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-widest flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#D6B477]" />
                Surprise Me!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
