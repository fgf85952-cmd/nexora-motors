"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { BRANDS } from "@/data/nexoraData";
import { BrandEmblem } from "./BrandCrest";
import { useApp } from "./AppContext";

export function BrandReelSection() {
  const { openInquiryModal } = useApp();
  const [centerIdx, setCenterIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setCenterIdx((prev) => (prev + 1) % BRANDS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [playing]);

  const active = BRANDS[centerIdx];
  const offsets = [-3, -2, -1, 0, 1, 2, 3];

  return (
    <section
      id="brands"
      className="py-16 sm:py-20 bg-gradient-to-b from-white via-[#f5f5f7] to-[#e4e5e9] dark:from-zinc-100 dark:via-[#ececef] dark:to-[#d8d9de] text-zinc-900 border-t border-zinc-200 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
            DIRECT ACCESS TO {BRANDS.length} JAPAN &amp; IMPORT MARQUES
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.06em] uppercase mt-1">
            BROWSE BY MAKE
          </h2>
        </div>
        <span className="text-[10px] font-bold tracking-[0.16em] text-zinc-600 border border-zinc-300 bg-white/70 px-3.5 py-2">
          240,000+ READY EXPORT STOCK UNITS
        </span>
      </div>

      <div className="flex flex-col items-center">
        <div className="w-full max-w-[1320px] px-2 flex items-center justify-center gap-2.5 sm:gap-4 py-3 overflow-hidden reel-edge-mask">
          {offsets.map((offset) => {
            const idx = (centerIdx + offset + BRANDS.length) % BRANDS.length;
            const brand = BRANDS[idx];
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const responsiveVisibility =
              abs === 3 ? "hidden lg:flex" : abs === 2 ? "hidden sm:flex" : "flex";

            return isCenter ? (
              <Link
                key={`${brand.id}-${offset}`}
                href={`/brands/${brand.slug}`}
                className="w-[144px] sm:w-[186px] h-[126px] sm:h-[158px] bg-white border-[1.5px] border-[#DA291C] shadow-[0_18px_42px_rgba(0,0,0,0.12)] flex flex-col items-center justify-center p-3 shrink-0 transition-transform hover:-translate-y-1"
              >
                <BrandEmblem id={brand.id} className="w-20 h-12 sm:w-24 sm:h-14" />
                <span className="mt-2 text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-zinc-900">
                  {brand.name}
                </span>
              </Link>
            ) : (
              <button
                key={`${brand.id}-${offset}`}
                type="button"
                onClick={() => setCenterIdx(idx)}
                className={`${responsiveVisibility} w-[92px] sm:w-[138px] h-[86px] sm:h-[118px] bg-white border border-black/10 shadow-[0_10px_28px_rgba(0,0,0,0.06)] flex-col items-center justify-center p-2 sm:p-2.5 shrink-0 opacity-70 scale-95 hover:opacity-100 transition`}
                aria-label={`Select ${brand.name}`}
              >
                <BrandEmblem id={brand.id} className="w-12 h-8 sm:w-16 sm:h-10" />
                <span className="mt-1.5 text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase text-zinc-800 truncate max-w-full">
                  {brand.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Transport Controls */}
        <div className="flex items-center justify-center gap-7 sm:gap-8 my-4 sm:my-5">
          <button
            type="button"
            onClick={() => setCenterIdx((p) => (p - 1 + BRANDS.length) % BRANDS.length)}
            aria-label="Previous brand"
            className="w-9 h-9 inline-flex items-center justify-center text-zinc-900 hover:text-[#DA291C] border border-transparent focus-visible:border-amber-500 transition"
          >
            <SkipBack className="w-4 h-4 fill-current" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause brand reel" : "Play brand reel"}
            className="w-9 h-9 inline-flex items-center justify-center text-zinc-900 hover:text-[#DA291C] transition"
          >
            {playing ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
          </button>
          <button
            type="button"
            onClick={() => setCenterIdx((p) => (p + 1) % BRANDS.length)}
            aria-label="Next brand"
            className="w-9 h-9 inline-flex items-center justify-center text-zinc-900 hover:text-[#DA291C] border border-transparent focus-visible:border-amber-500 transition"
          >
            <SkipForward className="w-4 h-4 fill-current" />
          </button>
        </div>

        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center text-center px-5 w-full"
        >
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] text-[#DA291C] uppercase">
            {active.count === "READY STOCK" || active.count === "AUCTION LOTS"
              ? "DIRECT GLOBAL EXPORT STOCK ACCESS"
              : `${active.count} STOCK UNITS READY TO SHIP`}
          </span>
          <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[0.08em] uppercase mt-1">
            {active.name}
          </h3>

          <div className="mt-4 flex flex-col sm:flex-row justify-center gap-3 w-full max-w-sm sm:max-w-none">
            <Link
              href={`/brands/${active.slug}`}
              className="px-6 py-3 text-[11px] font-semibold tracking-[0.18em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition text-center"
            >
              OPEN {active.name.toUpperCase()} PAGE
            </Link>
            <button
              type="button"
              onClick={() => openInquiryModal(`${active.name} — Ready Export Stock`)}
              className="px-6 py-3 text-[11px] font-semibold tracking-[0.18em] uppercase border border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white transition"
            >
              REQUEST STOCK QUOTE
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
