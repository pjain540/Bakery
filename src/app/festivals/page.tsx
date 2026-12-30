import React from "react";
import Link from "next/link";
import { FESTIVALS } from "@/data/collections";
import { ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";

export default function FestivalsIndexPage() {
  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Festival Collections"
        subtitle="Limited-edition flavours, heirloom gift trunks & bespoke themes curated for every Indian celebration."
        image="/images/fusion-motichoor.jpg"
        eyebrow="Indian & Global Celebrations"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {FESTIVALS.map((fest) => (
          <Link
            key={fest.slug}
            href={`/festivals/${fest.slug}`}
            className="group bg-white border border-[#D6B477]/35 overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={fest.heroImage}
                  alt={fest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 px-3 py-1 bg-[#38231E]/85 text-[#D6B477] text-[10px] uppercase tracking-widest">
                  {fest.dateWindow}
                </span>
              </div>
              <div className="p-6">
                <h2 className="font-serif text-2xl font-semibold text-[#38231E] group-hover:text-[#581C2B]">
                  {fest.name}
                </h2>
                <p className="text-xs text-[#B87945] mt-1">{fest.tagline}</p>
                <p className="text-sm text-[#38231E]/75 mt-3 line-clamp-2">{fest.description}</p>
              </div>
            </div>
            <div className="px-6 pb-5 flex items-center gap-2 text-xs uppercase tracking-widest text-[#581C2B] font-semibold">
              Explore Edit <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
      </div>
    </div>
  );
}
