"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, ShieldCheck, User } from "lucide-react";
import { BLOG_POSTS, type BlogPost } from "@/data/blogData";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { VehicleModal } from "./VehicleModal";
import { AuthAndPortal } from "./AuthAndPortal";
import { CarPhotoFrame } from "./CarPhotoFrame";
import { useApp } from "./AppContext";

export function BlogDetailClient({ post }: { post: BlogPost }) {
  const { openInquiryModal } = useApp();

  const related = useMemo(() => {
    const sameCat = BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category === post.category);
    const others = BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category);
    return [...sameCat, ...others].slice(0, 3);
  }, [post.slug, post.category]);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-black dark:text-white flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20 sm:pt-24 pb-20">
        <article className="max-w-[1040px] mx-auto px-5 sm:px-6">
          {/* Breadcrumb */}
          <div className="py-5 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-white/10 text-[10px] font-semibold tracking-[0.18em] uppercase">
            <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
              <Link href="/" className="hover:text-[#DA291C]">
                HOME
              </Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-[#DA291C]">
                BLOG
              </Link>
              <span>/</span>
              <span className="text-[#DA291C]">{post.category}</span>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-[#DA291C] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              BACK TO ALL {BLOG_POSTS.length} ARTICLES
            </Link>
          </div>

          {/* Header */}
          <header className="pt-8 pb-6 space-y-4">
            <div className="flex flex-wrap items-center gap-4 text-[10px] font-bold tracking-[0.18em] uppercase text-zinc-500 dark:text-zinc-400">
              <span className="px-2.5 py-1 bg-[#DA291C] text-white">{post.category}</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#DA291C]" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#DA291C]" />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-[#DA291C]" />
                {post.author}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[0.03em] leading-[1.06]">
              {post.title}
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
              {post.excerpt}
            </p>
          </header>

          {/* Verified SBT Stock Image */}
          <div className="relative aspect-[16/9] bg-zinc-900 border border-zinc-200 dark:border-white/15 overflow-hidden shadow-xl">
            <CarPhotoFrame src={post.image} alt={post.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />
            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.18em] uppercase text-white">
              <span>
                VERIFIED STOCK PHOTO &bull; {post.brand.toUpperCase()} {post.model}
              </span>
              <span>SOURCED DIRECTLY VIA NEXORA JAPAN</span>
            </div>
          </div>

          {/* Body + Key Highlights Sidebar */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-5">
              {post.content.map((para, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed sm:leading-7"
                >
                  {para}
                </p>
              ))}
            </div>

            <aside className="lg:col-span-4 space-y-5">
              <div className="p-5 bg-white dark:bg-[#0e0e11] border border-zinc-200 dark:border-white/15 space-y-3">
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] uppercase text-[#DA291C]">
                  <ShieldCheck className="w-4 h-4" />
                  KEY INSPECTION TAKEAWAYS
                </div>
                <ul className="space-y-2.5">
                  {post.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#DA291C] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 bg-[#0e0e11] text-white border border-white/15 space-y-3">
                <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#DA291C] block">
                  LIVE SHOWROOM ACCESS
                </span>
                <h2 className="font-display text-xl font-bold uppercase tracking-wide">
                  INSPECT {post.brand.toUpperCase()} {post.model} STOCK
                </h2>
                <div className="flex flex-col gap-2.5 pt-1">
                  {post.stockId && (
                    <Link
                      href={`/car?id=${encodeURIComponent(post.stockId)}&model=${encodeURIComponent(post.model)}`}
                      className="w-full py-3 px-4 bg-[#DA291C] hover:bg-[#FF2800] text-white text-[10px] font-bold tracking-[0.16em] uppercase text-center transition inline-flex items-center justify-center gap-2"
                    >
                      VIEW FEATURED STOCK UNIT <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  <Link
                    href={`/brands/${post.brandSlug}`}
                    className="w-full py-3 px-4 border border-white/25 hover:border-white text-white text-[10px] font-bold tracking-[0.16em] uppercase text-center transition"
                  >
                    ALL {post.brand.toUpperCase()} MODELS
                  </Link>
                  <button
                    type="button"
                    onClick={() => openInquiryModal(`${post.brand} ${post.model} — Blog Inquiry`)}
                    className="w-full py-3 px-4 bg-white text-black hover:bg-zinc-200 text-[10px] font-bold tracking-[0.16em] uppercase transition"
                  >
                    REQUEST PROFORMA / CIF QUOTE
                  </button>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Articles */}
          <section className="mt-16 pt-10 border-t border-zinc-200 dark:border-white/10">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                  CONTINUE READING
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide mt-1">
                  RELATED EXPORT GUIDES
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#DA291C] hover:underline"
              >
                VIEW ALL {BLOG_POSTS.length}
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="bg-white dark:bg-[#0e0e11] border border-zinc-200 dark:border-white/12 overflow-hidden group hover:border-[#DA291C] transition flex flex-col"
                >
                  <div className="relative h-40 bg-zinc-900">
                    <CarPhotoFrame
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <span className="text-[9px] font-bold tracking-[0.18em] text-[#DA291C] uppercase">
                      {item.category}
                    </span>
                    <h3 className="font-display text-lg font-bold uppercase tracking-wide group-hover:text-[#DA291C] transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <Footer />
      <VehicleModal />
      <AuthAndPortal />
    </div>
  );
}
