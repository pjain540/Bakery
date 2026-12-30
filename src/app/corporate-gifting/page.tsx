"use client";

import React, { useState } from "react";
import { Building2, CheckCircle2, Users } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PageBanner } from "@/components/PageBanner";

export default function CorporateGiftingPage() {
  const { showToast } = useStore();
  const [sent, setSent] = useState(false);
  const [groupCount, setGroupCount] = useState(5);
  const [groupTotal, setGroupTotal] = useState(6850);

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Bespoke Corporate Hampers"
        subtitle="Velvet keepsake trunks embossed with your company crest, delivered pan-India."
        image="/images/hamper-luxury.jpg"
        eyebrow="Executive & Group Gifting"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#38231E]">
            Bulk Trunks &amp; <span className="italic text-[#581C2B]">Group Gifting</span>
          </h2>
          <p className="text-sm sm:text-base text-[#38231E]/80 leading-relaxed">
            From 25 to 2,500 velvet keepsake trunks embossed with your company crest, delivered across Indian metro hubs with custom ribboning and greeting cards.
          </p>

          {/* Group Gifting Split Calculator */}
          <div className="bg-[#F9EFE2] rounded-3xl border border-[#D6B477]/45 p-6 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#581C2B]">
              <Users className="w-4 h-4" /> Group Gifting Split Calculator
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block mb-1">Contributors</label>
                <input type="number" min={2} max={50} value={groupCount} onChange={(e) => setGroupCount(Math.max(2, Number(e.target.value)))} className="w-full bg-white border border-[#D6B477]/45 rounded-xl px-3 py-2" />
              </div>
              <div>
                <label className="block mb-1">Hamper / Cake Value (₹)</label>
                <input type="number" min={500} step={250} value={groupTotal} onChange={(e) => setGroupTotal(Number(e.target.value))} className="w-full bg-white border border-[#D6B477]/45 rounded-xl px-3 py-2" />
              </div>
            </div>
            <p className="text-sm font-serif text-[#38231E]">
              Per person share: <strong className="text-[#581C2B] text-xl">₹{Math.ceil(groupTotal / groupCount).toLocaleString("en-IN")}</strong>
            </p>
            <button
              type="button"
              onClick={() => showToast("Group gift invite link copied (Demo)")}
              className="px-5 py-2.5 rounded-full bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-wider"
            >
              Copy Group Gift Link (Demo)
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-3xl border border-[#D6B477]/45 p-6 sm:p-8 shadow-sm">
          {sent ? (
            <div className="text-center py-12">
              <CheckCircle2 className="w-12 h-12 text-[#581C2B] mx-auto mb-3" />
              <h2 className="font-serif text-3xl">Corporate Proposal Requested</h2>
              <p className="text-sm text-[#38231E]/75 mt-2">Our B2B Atelier desk will share a custom catalogue shortly (Demo).</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                showToast("Corporate enquiry submitted (Demo)");
              }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#581C2B]">
                <Building2 className="w-4 h-4" /> Corporate Bulk Enquiry
              </div>
              <input required placeholder="Company Name" className="w-full border border-[#D6B477]/45 rounded-xl px-4 py-2.5 text-sm" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input required placeholder="Contact Person" className="border border-[#D6B477]/45 rounded-xl px-4 py-2.5 text-sm" />
                <input required type="email" placeholder="Work Email" className="border border-[#D6B477]/45 rounded-xl px-4 py-2.5 text-sm" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input required type="number" min={10} placeholder="Estimated Boxes (min 10)" className="border border-[#D6B477]/45 rounded-xl px-4 py-2.5 text-sm" />
                <input placeholder="Target City / Pan-India" className="border border-[#D6B477]/45 rounded-xl px-4 py-2.5 text-sm" />
              </div>
              <textarea rows={3} placeholder="Branding, dietary preferences (Eggless), or festival timeline..." className="w-full border border-[#D6B477]/45 rounded-xl p-4 text-sm" />
              <button type="submit" className="w-full py-4 rounded-full bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-[0.2em] font-semibold transition-colors">
                Request Corporate Catalogue
              </button>
            </form>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
