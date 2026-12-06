"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Calendar, ChevronLeft, ChevronRight, Newspaper, X } from "lucide-react";
import { useApp } from "./AppContext";

interface NewsStory {
  id: string;
  tag: string;
  date: string;
  headline: string;
  summary: string;
  plateKicker: string;
  platePrimary: string;
  plateAccent: string;
  image: string;
  fullText: string[];
  inquiryModel: string;
}

const AUTO_ADVANCE_SECONDS = 5.5;

const FERRARI_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const NEWS_STORIES: NewsStory[] = [
  {
    id: "supra-rz-final-allocation",
    tag: "AUCTION DISPATCH • TOKYO",
    date: "DEC 2026",
    headline: "NEXORA DB02 RZ:\nFINAL 6-SPEED JDM\nALLOCATION OPEN",
    summary:
      "Hand-picked Grade 5A DB02 GR Supra RZ manual chassis sourced directly from USS Tokyo. Zero accident panels with full Toyota Gazoo Racing service stamps verified in Yokohama.",
    plateKicker: "Nexora",
    platePrimary: "DB02",
    plateAccent: "RZ",
    image: "/images/hero-supra.jpg",
    fullText: [
      "Our Yokohama floor specialists inspected three unmodified Grade 5A DB02 GR Supra RZ units ahead of this week's USS Tokyo premier lane.",
      "Every allocated chassis includes translated original auction sheets, paint-depth micrometer logs across all panels, and priority Ro-Ro vessel loading at Daikoku Pier.",
      "Direct CIF clearance and bill-of-lading courier dispatch are coordinated for Port Qasim (Karachi), Jebel Ali, Southampton, and Mombasa."
    ],
    inquiryModel: "2023 Toyota GR Supra RZ (DB02 Manual)"
  },
  {
    id: "lc300-zx-yokohama-yard",
    tag: "FLAGSHIP 4X4 • YOKOHAMA",
    date: "NOV 2026",
    headline: "LAND CRUISER 300:\nGRADE 5A MODELLISTA\nBATCH READY TO SHIP",
    summary:
      "Seven Precious White Pearl ZX diesels cleared pre-export radiation & JEVIC odometer inspection this morning at our Daikoku-futo staging facility.",
    plateKicker: "Nexora",
    platePrimary: "LC300",
    plateAccent: "ZX",
    image: "/images/hero-landcruiser.jpg",
    fullText: [
      "Demand for untouched Grade 5A Land Cruiser 300 ZX Modellista units continues to accelerate across Pakistan, UAE, and East Africa.",
      "All seven units in our Yokohama staging yard carry under 15,000 verified kilometers, factory cool boxes, rear entertainment packages, and complete smart key sets.",
      "Buyers can reserve a unit outright at published FOB USD rates or schedule a live WhatsApp walkaround inspection from Yokohama port."
    ],
    inquiryModel: "2023 Toyota Land Cruiser 300 ZX Modellista"
  },
  {
    id: "lexus-lc500-kobe",
    tag: "V8 GRAND TOURER • HAA KOBE",
    date: "NOV 2026",
    headline: "LEXUS LC 500 GT:\nLAST NATURALLY\nASPIRATED V8 UNITS",
    summary:
      "Collector-grade S-Package LC 500s featuring factory carbon roof panels and Mark Levinson acoustics, inspected live on the HAA Kobe auction floor.",
    plateKicker: "Nexora",
    platePrimary: "LC500",
    plateAccent: "V8",
    image: "/images/car-lexus.jpg",
    fullText: [
      "Featuring Yamaha-tuned 5.0-liter 2UR-GSE V8 powertrains, clean Grade 4.5+ Lexus LC 500 coupes are becoming scarce at Japanese domestic auctions.",
      "Nexora inspectors conduct cold-start acoustic checks, active spoiler actuators, and carbonweave roof inspections prior to placing any live floor bid.",
      "Original Japanese dealership service booklets and export deregistration certificates travel directly via tracked DHL Express."
    ],
    inquiryModel: "2020 Lexus LC 500 S-Package"
  },
  {
    id: "yokohama-direct-roro",
    tag: "PORT LOGISTICS • DAIKOKU",
    date: "OCT 2026",
    headline: "DAIKOKU PIER EXPRESS:\n22-DAY RO-RO SAILING\nSCHEDULE EXPANDED",
    summary:
      "Additional bi-weekly dedicated car carrier sailings locked from Yokohama Daikoku Pier to Karachi Port Qasim and Dubai Jebel Ali with full marine insurance.",
    plateKicker: "Nexora",
    platePrimary: "PORT",
    plateAccent: "042W",
    image: "/images/editorial-auction.jpg",
    fullText: [
      "Through direct carrier slot allocations at Daikoku Pier, Nexora Motors reduces port dwell time to under 96 hours after Japanese customs clearance.",
      "Every shipment includes real-time milestone updates synced directly inside your verified Nexora Buyer Profile dashboard from hammer fall to destination arrival.",
      "Flat transparent freight rates eliminate hidden port storage or intermediary clearing markups."
    ],
    inquiryModel: "Custom Japan Auction & Ro-Ro Slot Booking"
  }
];

export function EditorialNewsSection() {
  const { openInquiryModal } = useApp();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const [activeArticle, setActiveArticle] = useState<NewsStory | null>(null);
  const [showArchive, setShowArchive] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const current = NEWS_STORIES[index];

  const handleNext = useCallback(() => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % NEWS_STORIES.length);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + NEWS_STORIES.length) % NEWS_STORIES.length);
  }, []);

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
      {/* Desktop Edge Left / Right Navigation Chevrons */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.08, x: -2 }}
        whileTap={{ scale: 0.94 }}
        onClick={handlePrev}
        aria-label="Previous featured story"
        className="hidden md:flex items-center justify-center w-11 h-11 rounded-full absolute left-4 lg:left-10 top-1/2 -translate-y-1/2 z-10 text-zinc-700 dark:text-zinc-300 hover:text-[#DA291C] dark:hover:text-[#DA291C] hover:bg-zinc-100 dark:hover:bg-white/5 transition"
      >
        <ChevronLeft className="w-5 h-5" />
      </motion.button>

      <motion.button
        type="button"
        whileHover={{ scale: 1.08, x: 2 }}
        whileTap={{ scale: 0.94 }}
        onClick={handleNext}
        aria-label="Next featured story"
        className="hidden md:flex items-center justify-center w-11 h-11 rounded-full absolute right-4 lg:right-10 top-1/2 -translate-y-1/2 z-10 text-zinc-700 dark:text-zinc-300 hover:text-[#DA291C] dark:hover:text-[#DA291C] hover:bg-zinc-100 dark:hover:bg-white/5 transition"
      >
        <ChevronRight className="w-5 h-5" />
      </motion.button>

      <div className="max-w-[1060px] mx-auto px-5 sm:px-14">
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center"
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
          {/* Portrait Collector Plate Frame: TOP on Mobile (order-1), RIGHT on Desktop (lg:order-2) */}
          <div className="order-1 lg:order-2 lg:col-span-7 flex justify-center lg:justify-end">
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
                className="w-full max-w-[380px] sm:max-w-[430px] aspect-[4/4.3] sm:aspect-[4/4.65] bg-[#191919] relative overflow-hidden shadow-2xl cursor-pointer group border border-zinc-200 dark:border-white/10"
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

          {/* Editorial Text Column: BELOW on Mobile (order-2), LEFT on Desktop (lg:order-1) */}
          <div className="order-2 lg:order-1 lg:col-span-5 min-h-[220px] sm:min-h-[260px] flex flex-col justify-center">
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

        {/* Bottom Pagination Dots (with Ferrari Red SVG Progress Ring) + Line + VIEW ALL NEWS */}
        <div className="mt-10 sm:mt-16 flex flex-wrap items-center justify-center gap-4 sm:gap-7">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous story"
            className="md:hidden p-2 text-zinc-600 dark:text-zinc-300 hover:text-[#DA291C]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3.5" role="tablist" aria-label="Story pagination">
            {NEWS_STORIES.map((story, idx) => {
              const active = idx === index;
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

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next story"
            className="md:hidden p-2 text-zinc-600 dark:text-zinc-300 hover:text-[#DA291C]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <span className="hidden sm:block w-16 md:w-24 h-px bg-zinc-900/75 dark:bg-white/40" />

          <button
            type="button"
            onClick={() => setShowArchive(true)}
            className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-zinc-900 dark:text-white hover:text-[#DA291C] transition"
          >
            VIEW ALL NEWS
          </button>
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
                  REQUEST AUCTION ALLOCATION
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
                  ALL AUCTION &amp; EXPORT DISPATCHES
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
              {NEWS_STORIES.map((story, idx) => (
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
