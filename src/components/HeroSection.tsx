"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import { HERO_SLIDES } from "@/data/nexoraData";
import { useApp } from "./AppContext";

export function HeroSection() {
  const { openInquiryModal } = useApp();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => clearInterval(timer);
  }, [playing]);

  const current = HERO_SLIDES[index];

  return (
    <section
      id="hero"
      className="relative h-[100svh] min-h-[600px] max-h-[1040px] bg-black text-white overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${current.image})` }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />

      <div className="relative z-10 max-w-[1380px] mx-auto h-full px-5 sm:px-6 flex flex-col justify-center pt-14 pb-24">
        <motion.div
          key={current.id + "-copy"}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] sm:tracking-[0.26em] text-[#DA291C] uppercase mb-3 sm:mb-4">
            {current.eyebrow}
          </span>
          <h2 className="font-display text-4xl xs:text-5xl sm:text-7xl lg:text-[6.2rem] font-bold leading-[0.95] tracking-[0.04em] uppercase whitespace-pre-line max-w-3xl">
            {current.title}
          </h2>
          <p className="mt-4 sm:mt-5 max-w-xl text-xs sm:text-base font-light text-white/80 leading-relaxed">
            {current.description}
          </p>

          <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-5 sm:gap-8">
            <a
              href={current.ctaTarget}
              className="group inline-flex items-center gap-3 text-[11px] sm:text-xs font-semibold tracking-[0.18em] sm:tracking-[0.2em] uppercase"
            >
              <span>{current.ctaLabel}</span>
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/45 flex items-center justify-center group-hover:bg-[#DA291C] group-hover:border-[#DA291C] group-hover:translate-x-1 transition-all">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => openInquiryModal()}
              className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-white/75 hover:text-white border-b border-white/30 hover:border-[#DA291C] pb-1 transition"
            >
              REQUEST AUCTION ACCESS
            </button>
          </div>
        </motion.div>
      </div>

      {/* Carousel Controls */}
      <div className="absolute bottom-5 sm:bottom-8 inset-x-0 z-20 max-w-[1380px] mx-auto px-5 sm:px-6">
        <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-3.5 sm:pt-4">
          <div className="flex items-center gap-4 sm:gap-8" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`inline-flex items-center gap-2.5 transition-opacity ${
                  index === i ? "opacity-100" : "opacity-55 hover:opacity-100"
                }`}
                aria-label={`Slide ${i + 1}`}
              >
                <span
                  className={`w-3 h-3 rounded-full border relative flex items-center justify-center ${
                    index === i ? "border-[#DA291C]" : "border-white/70"
                  }`}
                >
                  {index === i && <span className="w-1.5 h-1.5 rounded-full bg-[#DA291C]" />}
                </span>
                <span className="hidden md:inline text-[11px] font-semibold tracking-[0.16em] uppercase">
                  {s.dotLabel}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              className="w-8 h-8 rounded-full border border-white/35 flex items-center justify-center hover:border-[#DA291C] hover:text-[#DA291C] transition"
            >
              {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </button>
            <span className="text-xs tracking-[0.18em] text-white/65">
              <strong className="text-white">0{index + 1}</strong> / 0{HERO_SLIDES.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
