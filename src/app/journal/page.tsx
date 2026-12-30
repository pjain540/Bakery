"use client";

import React, { useState } from "react";
import { JOURNAL_POSTS } from "@/data/collections";
import { BookOpen, X } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";

export default function JournalPage() {
  const [activePost, setActivePost] = useState<(typeof JOURNAL_POSTS)[number] | null>(null);

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="The Baking Journal"
        subtitle="Essays on chocolate tempering, Pampore saffron harvests & 72-hour laminated pastry."
        image="/images/craft-chocolate.jpg"
        eyebrow="Recipes & Atelier Notes"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {JOURNAL_POSTS.map((post) => (
          <article key={post.id} className="bg-white rounded-3xl border border-[#D6B477]/40 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition-shadow">
            <div>
              <div className="aspect-[16/10] overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B87945] font-semibold">
                  {post.category} • {post.readTime}
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#38231E] mt-2 leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm text-[#38231E]/75 mt-3">{post.excerpt}</p>
              </div>
            </div>
            <div className="px-6 pb-6">
              <button
                type="button"
                onClick={() => setActivePost(post)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#581C2B] font-semibold underline underline-offset-4"
              >
                <BookOpen className="w-3.5 h-3.5" /> Read Essay
              </button>
            </div>
          </article>
        ))}
      </div>

      {activePost && (
        <div className="fixed inset-0 z-50 bg-[#38231E]/65 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setActivePost(null)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-[#FFF8EF] rounded-3xl max-w-2xl w-full p-8 border-2 border-[#D6B477] relative max-h-[85vh] overflow-y-auto shadow-2xl">
            <button type="button" onClick={() => setActivePost(null)} className="absolute top-5 right-5"><X className="w-5 h-5" /></button>
            <p className="text-xs uppercase tracking-widest text-[#B87945]">{activePost.category} • {activePost.date}</p>
            <h2 className="font-serif text-3xl font-semibold text-[#38231E] mt-2">{activePost.title}</h2>
            <img src={activePost.image} alt={activePost.title} className="w-full h-56 object-cover my-5 rounded-2xl" />
            <p className="text-sm text-[#38231E]/85 leading-relaxed">{activePost.content}</p>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
