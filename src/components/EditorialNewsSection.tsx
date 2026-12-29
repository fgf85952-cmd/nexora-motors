"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Calendar, ChevronLeft, ChevronRight, Newspaper, X } from "lucide-react";
import type { NewsDispatchItem } from "@/types";
import { useApp } from "./AppContext";

const AUTO_ADVANCE_SECONDS = 5.5;

const FERRARI_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function EditorialNewsSection() {
  const { openInquiryModal, dispatches } = useApp();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const [activeArticle, setActiveArticle] = useState<NewsDispatchItem | null>(null);
  const [showArchive, setShowArchive] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const safeIdx = dispatches.length > 0 ? index % dispatches.length : 0;
  const current = dispatches[safeIdx];

  const handleNext = useCallback(() => {
    if (dispatches.length === 0) return;
    setDirection(1);
    setIndex((prev) => (prev + 1) % dispatches.length);
  }, [dispatches.length]);

  const handlePrev = useCallback(() => {
    if (dispatches.length === 0) return;
    setDirection(-1);
    setIndex((prev) => (prev - 1 + dispatches.length) % dispatches.length);
  }, [dispatches.length]);

  const handleDotSelect = (targetIdx: number) => {
    setDirection(targetIdx >= index ? 1 : -1);
    setIndex(targetIdx);
  };

  useEffect(() => {
    if (paused || activeArticle || showArchive) return;
    const timer = window.setInterval(() => {
      handleNext();
    }, AUTO_ADVANCE_SECONDS * 1000);
    return () => window.clearInterval(timer);
  }, [paused, activeArticle, showArchive, handleNext]);

  return (
    <motion.section
      id="dispatches"
      aria-label="Nexora Japan Dispatches and Featured Stories"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: FERRARI_EASE }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative py-14 sm:py-24 lg:py-28 bg-white text-zinc-950 dark:bg-[#080808] dark:text-white border-t border-zinc-200 dark:border-white/10 overflow-hidden"
    >
      {/* Tablet & Desktop Edge Left / Right Navigation Chevrons */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.08, x: -2 }}
        whileTap={{ scale: 0.94 }}
        onClick={handlePrev}
        aria-label="Previous featured story"
        className="hidden md:flex items-center justify-center w-10 h-10 lg:w-11 lg:h-11 rounded-full absolute left-2 md:left-3 lg:left-8 top-1/2 -translate-y-1/2 z-10 text-zinc-700 dark:text-zinc-300 hover:text-[#DA291C] dark:hover:text-[#DA291C] hover:bg-zinc-100 dark:hover:bg-white/5 transition"
      >
        <ChevronLeft className="w-5 h-5" />
      </motion.button>

      <motion.button
        type="button"
        whileHover={{ scale: 1.08, x: 2 }}
        whileTap={{ scale: 0.94 }}
        onClick={handleNext}
        aria-label="Next featured story"
        className="hidden md:flex items-center justify-center w-10 h-10 lg:w-11 lg:h-11 rounded-full absolute right-2 md:right-3 lg:right-8 top-1/2 -translate-y-1/2 z-10 text-zinc-700 dark:text-zinc-300 hover:text-[#DA291C] dark:hover:text-[#DA291C] hover:bg-zinc-100 dark:hover:bg-white/5 transition"
      >
        <ChevronRight className="w-5 h-5" />
      </motion.button>

      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 md:px-14 lg:px-16">
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 lg:gap-12 items-center"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const diff = touchStartX.current - endX;
            if (Math.abs(diff) > 45) {
              if (diff > 0) handleNext();
              else handlePrev();
            }
            touchStartX.current = null;
          }}
        >
          {/* Collector Frame: FULL-WIDTH TOP on Mobile (order-1), RIGHT Column on Tablet & PC (md:order-2) */}
          <div className="order-1 md:order-2 md:col-span-7 flex justify-center md:justify-end">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 28, clipPath: "inset(0 0 10% 0)" }}
                animate={{ opacity: 1, x: 0, clipPath: "inset(0 0 0% 0)" }}
                exit={{ opacity: 0, x: direction * -24, clipPath: "inset(6% 0 0 0)" }}
                transition={{ duration: 0.55, ease: FERRARI_EASE }}
                onClick={() => setActiveArticle(current)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveArticle(current);
                  }
                }}
                aria-label={`Read dispatch: ${current.headline.replace(/\n/g, " ")}`}
                className="w-full md:max-w-[440px] lg:max-w-[490px] aspect-[4/3.6] md:aspect-[4/4.65] bg-[#191919] relative overflow-hidden shadow-2xl cursor-pointer group border border-zinc-200 dark:border-white/10"
              >
                {/* Moody Ken Burns slow zoom photo */}
                <motion.img
                  src={current.image}
                  alt={current.headline.replace(/\n/g, " ")}
                  initial={{ scale: 1.06 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 6, ease: "easeOut" }}
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-55 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#161616]/75 via-[#161616]/45 to-[#121212]/90" />

                {/* Top corner dispatch stamp */}
                <div className="absolute top-4 sm:top-5 left-5 sm:left-6 right-5 sm:right-6 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-white/65">
                  <span>YOKOHAMA DISPATCH</span>
                  <span>{current.date}</span>
                </div>

                {/* Centered Metallic Hairline + Dual-Tone Wordmark (Ferrari Wipe Reveal) */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-7 sm:px-8 text-center select-none">
                  <div className="w-full max-w-[260px] text-left">
                    <motion.span
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.12, ease: FERRARI_EASE }}
                      className="font-serif italic text-base sm:text-lg tracking-wide text-white/95 block mb-1.5"
                    >
                      {current.plateKicker}
                    </motion.span>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.55, delay: 0.18, ease: FERRARI_EASE }}
                      style={{ transformOrigin: "left center" }}
                      className="w-full h-[1.5px] bg-white/85 mb-3"
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.24, ease: FERRARI_EASE }}
                      className="flex items-baseline gap-2.5 font-display text-4xl sm:text-5xl font-bold tracking-[0.16em] uppercase leading-none"
                    >
                      <span className="text-zinc-100">{current.platePrimary}</span>
                      <span className="text-[#EAB308]">{current.plateAccent}</span>
                    </motion.div>
                  </div>
                </div>

                {/* Bottom subtle caption */}
                <div className="absolute bottom-4 sm:bottom-5 left-5 sm:left-6 right-5 sm:right-6 flex items-center justify-between text-[10px] font-semibold tracking-[0.18em] uppercase text-white/75 group-hover:text-white transition-colors">
                  <span>OPEN FULL BRIEFING</span>
                  <ArrowUpRight className="w-4 h-4 text-[#DA291C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Editorial Text Column: BELOW on Mobile (order-2), LEFT on Tablet & PC (md:order-1) */}
          <div className="order-2 md:order-1 md:col-span-5 min-h-[210px] md:min-h-[260px] flex flex-col justify-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * 20 }}
                transition={{ duration: 0.45, ease: FERRARI_EASE }}
              >
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase block mb-2.5 sm:mb-3">
                  {current.tag}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold uppercase leading-[1.04] tracking-[0.02em] whitespace-pre-line text-zinc-950 dark:text-white">
                  {current.headline}
                </h2>
                <p className="mt-4 sm:mt-5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-md">
                  {current.summary}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveArticle(current)}
                  className="mt-6 sm:mt-7 inline-flex items-center gap-4 group text-[11px] font-semibold tracking-[0.16em] uppercase text-zinc-950 dark:text-white"
                >
                  <span>READ MORE</span>
                  <span className="w-10 h-10 rounded-full border border-zinc-400/80 dark:border-white/30 flex items-center justify-center group-hover:border-[#DA291C] group-hover:bg-[#DA291C] group-hover:text-white transition-all duration-300">
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Pagination Dots (with Ferrari Red SVG Progress Ring) + Hairline + VIEW ALL NEWS */}
        <div className="mt-9 sm:mt-14 md:mt-16 flex items-center justify-center gap-4 sm:gap-7">
          <div className="flex items-center gap-3.5" role="tablist" aria-label="Story pagination">
            {dispatches.map((story, idx) => {
              const active = idx === safeIdx;
              return (
                <button
                  key={story.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View story ${idx + 1}: ${story.platePrimary} ${story.plateAccent}`}
                  onClick={() => handleDotSelect(idx)}
                  className="relative w-6 h-6 flex items-center justify-center"
                >
                  {active ? (
                    <span className="relative w-5 h-5 flex items-center justify-center">
                      <svg className="w-5 h-5 -rotate-90" viewBox="0 0 24 24" aria-hidden="true">
                        <circle
                          cx="12"
                          cy="12"
                          r="9"
                          fill="none"
                          stroke="currentColor"
                          strokeOpacity="0.2"
                          strokeWidth="1.5"
                        />
                        <motion.circle
                          key={`${story.id}-${paused ? "p" : "r"}`}
                          cx="12"
                          cy="12"
                          r="9"
                          fill="none"
                          stroke="#DA291C"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeDasharray="56.55"
                          initial={{ strokeDashoffset: paused ? 0 : 56.55 }}
                          animate={{ strokeDashoffset: 0 }}
                          transition={{
                            duration: paused ? 0.15 : AUTO_ADVANCE_SECONDS,
                            ease: "linear"
                          }}
                        />
                      </svg>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DA291C] absolute" />
                    </span>
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-900/75 dark:bg-white/65 hover:bg-[#DA291C] transition-colors block" />
                  )}
                </button>
              );
            })}
          </div>

          <span className="w-12 sm:w-16 md:w-24 h-px bg-zinc-900/75 dark:bg-white/40" />

          <button
            type="button"
            onClick={() => setShowArchive(true)}
            className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-zinc-900 dark:text-white hover:text-[#DA291C] transition whitespace-nowrap"
          >
            VIEW ALL NEWS
          </button>

          <Link
            href="/blog"
            className="px-3.5 py-1.5 bg-[#DA291C] hover:bg-[#FF2800] text-white text-[10px] font-bold tracking-[0.18em] uppercase transition whitespace-nowrap"
          >
            BLOG (30 GUIDES)
          </Link>
        </div>
      </div>

      {/* Single Dispatch Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Nexora Dispatch Story"
          onClick={() => setActiveArticle(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.28, ease: FERRARI_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0D0D0D] text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/15 shadow-2xl"
          >
            <div className="relative h-56 sm:h-64 bg-zinc-900">
              <img
                src={activeArticle.image}
                alt={activeArticle.headline.replace(/\n/g, " ")}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <button
                type="button"
                aria-label="Close briefing"
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 w-9 h-9 bg-black/70 text-white flex items-center justify-center hover:bg-[#DA291C] transition"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#DA291C] uppercase">
                  {activeArticle.tag} &bull; {activeArticle.date}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white mt-1">
                  {activeArticle.headline.replace(/\n/g, " ")}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              {activeArticle.fullText.map((para, i) => (
                <p key={i} className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {para}
                </p>
              ))}

              <div className="pt-4 border-t border-zinc-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const model = activeArticle.inquiryModel;
                    setActiveArticle(null);
                    openInquiryModal(model);
                  }}
                  className="px-6 py-3 bg-[#DA291C] hover:bg-[#b82015] text-white text-[10px] font-bold tracking-[0.18em] uppercase transition"
                >
                  REQUEST STOCK ALLOCATION
                </button>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="px-5 py-3 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.18em] uppercase hover:border-[#DA291C] transition"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* VIEW ALL NEWS Archive Modal */}
      {showArchive && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="All Nexora News Dispatches"
          onClick={() => setShowArchive(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.28, ease: FERRARI_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0D0D0D] text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/15 p-6 sm:p-8 shadow-2xl space-y-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-white/10 pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                  <Newspaper className="w-3.5 h-3.5" />
                  NEXORA JAPAN NEWSROOM
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide mt-1">
                  ALL STOCK &amp; EXPORT DISPATCHES
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close newsroom"
                onClick={() => setShowArchive(false)}
                className="w-9 h-9 border border-zinc-300 dark:border-white/20 flex items-center justify-center hover:border-[#DA291C] hover:text-[#DA291C] transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {dispatches.map((story, idx) => (
                <article
                  key={story.id}
                  className="border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-black/40 overflow-hidden flex flex-col"
                >
                  <div className="relative h-40 bg-zinc-900">
                    <img
                      src={story.image}
                      alt={story.headline.replace(/\n/g, " ")}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 text-white text-[9px] font-bold tracking-[0.18em] uppercase inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#DA291C]" />
                      {story.date}
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-[10px] font-semibold tracking-[0.18em] text-[#DA291C] uppercase">
                        {story.tag}
                      </span>
                      <h4 className="font-display text-xl font-bold uppercase tracking-wide mt-1">
                        {story.headline.replace(/\n/g, " ")}
                      </h4>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 line-clamp-3">
                        {story.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowArchive(false);
                        handleDotSelect(idx);
                        setActiveArticle(story);
                      }}
                      className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] uppercase text-[#DA291C] hover:underline"
                    >
                      READ FULL DISPATCH <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </motion.section>
  );
}
