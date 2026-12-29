"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, Search, Tag } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogCategory } from "@/data/blogData";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { VehicleModal } from "./VehicleModal";
import { AuthAndPortal } from "./AuthAndPortal";
import { CarPhotoFrame } from "./CarPhotoFrame";
import { useApp } from "./AppContext";

export function BlogClient() {
  const { openInquiryModal } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<"ALL" | BlogCategory>("ALL");
  const [query, setQuery] = useState("");

  const featured = BLOG_POSTS[0];

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const catOk = selectedCategory === "ALL" || post.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.brand.toLowerCase().includes(q) ||
        post.model.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-black dark:text-white flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20 sm:pt-24 pb-20">
        {/* Hero Journal Spotlight */}
        <section className="relative bg-[#08080a] text-white border-b border-white/10 overflow-hidden">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                <BookOpen className="w-3.5 h-3.5" />
                NEXORA EXPORT JOURNAL &bull; {BLOG_POSTS.length} VERIFIED ARTICLES
              </div>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[0.04em] leading-[1.03]">
                JAPAN IMPORT BLOG &amp; BUYER GUIDES
              </h1>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-xl">
                Technical model comparisons, Japanese auction grade breakdowns, JEVIC verification standards, and
                real Yokohama yard spotlights—paired exclusively with authentic stock photography from our Japan &amp;
                Korea export inventory.
              </p>

              <div className="p-4 sm:p-5 bg-white/[0.04] border border-white/15 space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold tracking-[0.18em] uppercase text-zinc-400">
                  <span className="text-[#DA291C]">FEATURED BRIEFING</span>
                  <span>&bull;</span>
                  <span>{featured.date}</span>
                  <span>&bull;</span>
                  <span>{featured.readTime}</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                  {featured.title}
                </h2>
                <p className="text-xs text-zinc-300 line-clamp-2">{featured.excerpt}</p>
                <div className="pt-1 flex flex-wrap gap-3">
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#DA291C] hover:bg-[#FF2800] text-white text-[10px] font-bold tracking-[0.18em] uppercase transition"
                  >
                    READ FULL GUIDE <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/brands/${featured.brandSlug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/25 hover:border-white text-white text-[10px] font-bold tracking-[0.18em] uppercase transition"
                  >
                    BROWSE {featured.brand.toUpperCase()} STOCK
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Link
                href={`/blog/${featured.slug}`}
                className="block relative aspect-[16/10] border border-white/15 overflow-hidden bg-zinc-900 group shadow-2xl"
              >
                <CarPhotoFrame
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                <div className="absolute top-4 left-4 px-3 py-1 bg-black/80 border border-white/20 text-[9px] font-bold tracking-[0.18em] uppercase text-white">
                  REAL STOCK PHOTO &bull; {featured.brand.toUpperCase()}
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] uppercase text-white/90">
                  <span>{featured.model}</span>
                  <span className="inline-flex items-center gap-1 text-[#DA291C]">
                    OPEN ARTICLE <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Category Filter Tabs & Search */}
        <section className="max-w-[1380px] mx-auto px-5 sm:px-6 pt-10 sm:pt-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-white/10">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter blog posts by category">
              {BLOG_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                const count =
                  cat === "ALL" ? BLOG_POSTS.length : BLOG_POSTS.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 text-[10px] font-bold tracking-[0.16em] uppercase border transition ${
                      active
                        ? "bg-[#DA291C] border-[#DA291C] text-white"
                        : "bg-white dark:bg-[#101012] border-zinc-300 dark:border-white/15 text-zinc-700 dark:text-zinc-300 hover:border-[#DA291C]"
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search model, grade, or shipping..."
                className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-[#101012] border border-zinc-300 dark:border-white/15 text-xs outline-none focus:border-[#DA291C]"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 tracking-wider uppercase">
            <span>
              SHOWING <strong className="text-zinc-900 dark:text-white">{filteredPosts.length}</strong> OF{" "}
              {BLOG_POSTS.length} ARTICLES
            </span>
            <span>ALL PHOTOS VERIFIED SBT JAPAN STOCK</span>
          </div>

          {/* 3-Column Blog Article Grid */}
          {filteredPosts.length === 0 ? (
            <div className="py-20 text-center border border-zinc-200 dark:border-white/10 mt-6 bg-white dark:bg-[#0d0d10]">
              <p className="font-display text-2xl uppercase tracking-wider">No matching articles found</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("ALL");
                  setQuery("");
                }}
                className="mt-4 px-5 py-2.5 bg-[#DA291C] text-white text-[10px] font-bold tracking-[0.18em] uppercase"
              >
                RESET FILTERS
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white dark:bg-[#0e0e11] border border-zinc-200 dark:border-white/12 flex flex-col overflow-hidden group hover:border-[#DA291C] transition"
                >
                  <Link href={`/blog/${post.slug}`} className="relative h-52 bg-zinc-900 overflow-hidden block">
                    <CarPhotoFrame
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 text-white text-[9px] font-bold tracking-[0.16em] uppercase inline-flex items-center gap-1">
                      <Tag className="w-2.5 h-2.5 text-[#DA291C]" />
                      {post.category}
                    </span>
                    <span className="absolute top-3 right-3 px-2 py-1 bg-[#DA291C] text-white text-[9px] font-bold tracking-[0.16em] uppercase">
                      #{String(post.id).padStart(2, "0")}
                    </span>
                    <span className="absolute bottom-3 left-3 text-[10px] font-semibold tracking-[0.16em] uppercase text-white/90">
                      {post.brand} &bull; {post.model}
                    </span>
                  </Link>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold tracking-[0.14em] uppercase text-zinc-500 dark:text-zinc-400">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[#DA291C]" />
                          {post.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#DA291C]" />
                          {post.readTime}
                        </span>
                      </div>

                      <Link href={`/blog/${post.slug}`} className="block">
                        <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide leading-tight group-hover:text-[#DA291C] transition-colors">
                          {post.title}
                        </h2>
                      </Link>

                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-zinc-200 dark:border-white/10 flex items-center justify-between gap-2">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] uppercase text-[#DA291C] hover:underline"
                      >
                        READ ARTICLE <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href={`/brands/${post.brandSlug}`}
                        className="text-[10px] font-semibold tracking-[0.14em] uppercase text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition"
                      >
                        {post.brand} Bay
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Custom Sourcing Bottom Banner */}
          <div className="mt-14 p-7 sm:p-10 bg-white dark:bg-[#0e0e11] border border-zinc-200 dark:border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                DIRECT JAPAN SOURCING
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.04em]">
                READY TO SOURCE ANY MODEL FEATURED IN OUR BLOG?
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                Request live auction sheets, Yokohama walkaround videos, or direct FOB &amp; CIF quotes to Karachi,
                Jebel Ali, Mombasa, or your local port.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openInquiryModal("Blog Reader — Direct Sourcing Request")}
                className="px-6 py-3.5 bg-[#DA291C] hover:bg-[#FF2800] text-white text-[10px] font-bold tracking-[0.18em] uppercase transition"
              >
                REQUEST QUOTE
              </button>
              <Link
                href="/stock-bay"
                className="px-6 py-3.5 border border-zinc-300 dark:border-white/25 hover:border-[#DA291C] text-[10px] font-bold tracking-[0.18em] uppercase transition"
              >
                EXPLORE STOCK BAY
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <VehicleModal />
      <AuthAndPortal />
    </div>
  );
}
