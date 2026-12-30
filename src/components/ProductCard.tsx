"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Eye, Heart, Scale, ShoppingBag, Star } from "lucide-react";
import { Product } from "@/types";
import { useStore } from "@/context/StoreContext";

export function ProductCard({ product }: { product: Product }) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    setQuickViewProduct,
    toggleCompare,
    compareIds,
  } = useStore();
  const [hovered, setHovered] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const compared = compareIds.includes(product.id);
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] || product.images[0];

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultVar = product.variants[0];
    addToCart({
      productId: product.id,
      name: product.name,
      image: primaryImage,
      variantLabel: defaultVar?.label || "Standard",
      price: defaultVar?.price || product.price,
      quantity: 1,
      dietary: product.dietary[0],
    });
  };

  return (
    <div
      className="group relative flex flex-col bg-white rounded-2xl border border-[#D6B477]/30 overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D6B477] hover:shadow-[0_22px_44px_-14px_rgba(88,28,43,0.16)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image container */}
      <Link href={`/product/${product.slug}`} className="relative aspect-[4/5] overflow-hidden bg-[#F9EFE2] m-2 rounded-xl">
        <img
          src={primaryImage}
          alt={product.name}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
            hovered && secondaryImage !== primaryImage ? "opacity-0 scale-105" : "opacity-100 group-hover:scale-105"
          }`}
        />
        {secondaryImage !== primaryImage && (
          <img
            src={secondaryImage}
            alt={`${product.name} alternate view`}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
              hovered ? "opacity-100 scale-105" : "opacity-0 scale-100"
            }`}
          />
        )}

        {/* Cute Patisserie Pill Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="px-3 py-1 rounded-full text-[10px] tracking-[0.14em] uppercase font-semibold bg-[#581C2B] text-[#FFF8EF] shadow-sm">
              {product.badge}
            </span>
          )}
          {product.dietary.includes("Eggless") && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] tracking-wider uppercase font-medium bg-[#FFF8EF]/95 text-[#38231E] border border-[#D6B477]/50 w-fit">
              100% Eggless
            </span>
          )}
        </div>

        {/* Floating Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label="Toggle wishlist"
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm shadow-sm transition-all ${
              wishlisted
                ? "bg-[#581C2B] text-[#FFF8EF] scale-105"
                : "bg-[#FFF8EF]/95 text-[#38231E] hover:bg-[#581C2B] hover:text-[#FFF8EF]"
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            aria-label="Quick view"
            className="w-9 h-9 rounded-full bg-[#FFF8EF]/95 text-[#38231E] hover:bg-[#38231E] hover:text-[#FFF8EF] flex items-center justify-center backdrop-blur-sm shadow-sm transition-all opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleCompare(product.id);
            }}
            aria-label="Compare dessert"
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm shadow-sm transition-all opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 ${
              compared
                ? "bg-[#D6B477] text-[#38231E]"
                : "bg-[#FFF8EF]/95 text-[#38231E] hover:bg-[#D6B477]"
            }`}
          >
            <Scale className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Add Pill */}
        <div className="absolute inset-x-3 bottom-3 z-10 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={handleAdd}
            className="w-full py-2.5 rounded-full bg-[#38231E]/95 hover:bg-[#581C2B] text-[#FFF8EF] text-[11px] tracking-[0.18em] uppercase font-semibold flex items-center justify-center gap-2 shadow-lg transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#D6B477]" />
            Add to Bag
          </button>
        </div>
      </Link>

      {/* Details */}
      <div className="px-4 pb-4 pt-2 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] text-[#B87945] uppercase tracking-[0.12em] mb-1">
            <span>{product.category}</span>
            <span className="flex items-center gap-1 text-[#38231E] font-medium">
              <Star className="w-3 h-3 fill-[#D6B477] text-[#D6B477]" />
              {product.rating.toFixed(1)}
              <span className="text-[#38231E]/45">({product.reviewCount})</span>
            </span>
          </div>
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-serif text-lg font-semibold text-[#38231E] group-hover:text-[#581C2B] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-[#38231E]/65 mt-0.5 line-clamp-1">{product.subtitle}</p>
        </div>

        <div className="mt-3 pt-3 border-t border-[#EBCBC6]/50 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-xl font-semibold text-[#581C2B]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && (
              <span className="text-xs line-through text-[#38231E]/40">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="md:hidden px-3 py-1 rounded-full bg-[#F9EFE2] text-[11px] uppercase tracking-wider font-semibold text-[#581C2B]"
          >
            + Add
          </button>
          <span className="hidden md:inline px-2.5 py-0.5 rounded-full bg-[#F9EFE2] text-[11px] text-[#38231E]/75">
            {product.variants[0]?.weight}
          </span>
        </div>
      </div>
    </div>
  );
}
