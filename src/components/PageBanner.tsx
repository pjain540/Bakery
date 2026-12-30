import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageBannerProps {
  title: string;
  subtitle?: string;
  image: string;
  backHref?: string;
  backLabel?: string;
  eyebrow?: string;
}

export function PageBanner({
  title,
  subtitle,
  image,
  backHref = "/shop",
  backLabel = "All Collections",
  eyebrow,
}: PageBannerProps) {
  return (
    <div className="relative h-64 sm:h-72 overflow-hidden bg-[#38231E]">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#38231E] via-[#38231E]/50 to-transparent flex items-end">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-9 w-full">
          {eyebrow ? (
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#D6B477] mb-2 font-medium">
              {eyebrow}
            </p>
          ) : (
            <Link
              href={backHref}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#D6B477] mb-2.5 hover:text-[#FFF8EF] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> {backLabel}
            </Link>
          )}
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#FFF8EF]">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-[#FFF8EF]/80 mt-2 max-w-xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
