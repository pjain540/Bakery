"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/collections";
import { PageBanner } from "@/components/PageBanner";

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Frequently Asked Questions"
        subtitle="Everything about 100% eggless bakes, chilled van delivery & bespoke cake timelines."
        image="/images/cheesecake-burnt.jpg"
        eyebrow="Help & Care"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

      <div className="space-y-3.5">
        {FAQS.map((item, idx) => {
          const open = openIdx === idx;
          return (
            <div key={item.q} className="bg-white rounded-2xl border border-[#D6B477]/45 overflow-hidden shadow-sm">
              <button
                type="button"
                onClick={() => setOpenIdx(open ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="font-serif text-xl font-semibold text-[#38231E]">{item.q}</span>
                <ChevronDown className={`w-5 h-5 text-[#581C2B] transition-transform shrink-0 ${open ? "rotate-180" : ""}`} />
              </button>
              {open && (
                <div className="px-6 pb-5 text-sm text-[#38231E]/80 leading-relaxed border-t border-[#D6B477]/20 pt-4">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-12 text-center bg-[#F9EFE2] rounded-3xl p-8 border border-[#D6B477]/40">
        <p className="font-serif text-2xl text-[#38231E]">Still need assistance?</p>
        <Link href="/contact" className="inline-block mt-4 px-7 py-3 rounded-full bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-[0.2em]">
          Contact Concierge
        </Link>
      </div>
      </div>
    </div>
  );
}
