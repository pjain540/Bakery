"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { PageBanner } from "@/components/PageBanner";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const saved = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title={`Your Wishlist (${saved.length})`}
        subtitle="Saved cakes, pastries & luxury hampers for your upcoming celebrations."
        image="/images/cake-pistachio-rose.jpg"
        eyebrow="Saved Favourites"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

      {saved.length === 0 ? (
        <div className="text-center py-20 bg-[#F9EFE2] border border-[#D6B477]/30">
          <Heart className="w-12 h-12 mx-auto text-[#D6B477] mb-4 stroke-[1.3]" />
          <h2 className="font-serif text-3xl text-[#38231E]">Your wishlist is waiting for its first indulgence</h2>
          <p className="text-sm text-[#38231E]/70 mt-2 mb-6">
            Tap the heart on any cake, pastry, or hamper to save it for your next celebration.
          </p>
          <Link href="/shop" className="inline-block px-8 py-3.5 bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-[0.2em]">
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {saved.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
      </div>
    </div>
  );
}
