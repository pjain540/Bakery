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
      className="group relative flex flex-col bg-white/70 border border-[#D6B477]/25 rounded-sm overflow-hidden transition-all duration-500 hover:border-[#D6B477]/70 hover:shadow-[0_18px_40px_-15px_rgba(56,35,30,0.14)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image container */}
      <Link href={`/product/${product.slug}`} className="relative aspect-[4/5] overflow-hidden bg-[#F9EFE2]">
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

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="px-2.5 py-1 text-[10px] tracking-[0.18em] uppercase font-medium bg-[#581C2B] text-[#FFF8EF]">
              {product.badge}
            </span>
          )}
          {product.dietary.includes("Eggless") && (
            <span className="px-2 py-0.5 text-[10px] tracking-wider uppercase bg-[#FFF8EF]/95 text-[#38231E] border border-[#D6B477]/40">
              Eggless
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label="Toggle wishlist"
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${
              wishlisted
                ? "bg-[#581C2B] text-[#FFF8EF]"
                : "bg-[#FFF8EF]/90 text-[#38231E] hover:bg-[#581C2B] hover:text-[#FFF8EF]"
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
            className="w-9 h-9 rounded-full bg-[#FFF8EF]/90 text-[#38231E] hover:bg-[#38231E] hover:text-[#FFF8EF] flex items-center justify-center backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0"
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
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 ${
              compared
                ? "bg-[#D6B477] text-[#38231E]"
                : "bg-[#FFF8EF]/90 text-[#38231E] hover:bg-[#D6B477]"
            }`}
          >
            <Scale className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Add Bar */}
        <div className="absolute inset-x-3 bottom-3 z-10 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={handleAdd}
            className="w-full py-2.5 bg-[#38231E]/95 hover:bg-[#581C2B] text-[#FFF8EF] text-xs tracking-[0.18em] uppercase font-medium flex items-center justify-center gap-2 transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Bag
          </button>
        </div>
      </Link>

      {/* Details */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] text-[#B87945] uppercase tracking-[0.14em] mb-1">
            <span>{product.category}</span>
            <span className="flex items-center gap-1 text-[#38231E]">
              <Star className="w-3 h-3 fill-[#D6B477] text-[#D6B477]" />
              {product.rating.toFixed(1)}
              <span className="text-[#38231E]/50">({product.reviewCount})</span>
            </span>
          </div>
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-serif text-lg font-semibold text-[#38231E] group-hover:text-[#581C2B] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-[#38231E]/70 mt-0.5 line-clamp-1">{product.subtitle}</p>
        </div>

        <div className="mt-3 pt-3 border-t border-[#D6B477]/20 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-lg font-semibold text-[#581C2B]">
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
            className="md:hidden text-xs uppercase tracking-wider font-medium text-[#581C2B] underline underline-offset-4"
          >
            + Add
          </button>
          <span className="hidden md:inline text-[11px] text-[#38231E]/60">
            {product.variants[0]?.weight}
          </span>
        </div>
      </div>
    </div>
  );
}
