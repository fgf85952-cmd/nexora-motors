"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import { HERO_SLIDES } from "@/data/nexoraData";
import { useApp } from "./AppContext";

const RING_RADIUS = 9;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function HeroSection() {
  const { openInquiryModal } = useApp();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0); // 0 -> 1 synced to slide video duration (5s / 5s / 18s)
  const [elapsedSec, setElapsedSec] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const advancingRef = useRef(false);

  const current = HERO_SLIDES[index];
  const targetSeconds = current.durationSeconds || 5;

  const advanceSlide = useCallback(() => {
    if (advancingRef.current) return;
    advancingRef.current = true;
    setProgress(0);
    setElapsedSec(0);
    setVideoFailed(false);
    setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const selectSlide = (targetIndex: number) => {
    advancingRef.current = false;
    setProgress(0);
    setElapsedSec(0);
    setVideoFailed(false);
    setIndex(targetIndex);
    if (targetIndex === index && videoRef.current) {
      videoRef.current.currentTime = 0;
      if (playing) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  useEffect(() => {
    advancingRef.current = false;
    setProgress(0);
    setElapsedSec(0);
    setVideoFailed(false);
  }, [current.id]);

  // Keep video playback synced to play/pause button
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (playing) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [playing, current.id]);

  // Animate active dot timer ring in exact sync with each video's timing (5s / 5s / 18s)
  useEffect(() => {
    if (!playing) return;

    let rafId = 0;
    let lastTick = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTick) / 1000;
      lastTick = now;

      const vid = videoRef.current;
      if (vid && !videoFailed && Number.isFinite(vid.duration) && vid.duration > 0) {
        const dur = vid.duration;
        const ratio = Math.min(1, Math.max(0, vid.currentTime / dur));
        setProgress(ratio);
        setElapsedSec(Math.min(targetSeconds, Math.floor(vid.currentTime)));
      } else {
        setProgress((prev) => {
          const next = prev + dt / targetSeconds;
          if (next >= 1) {
            advanceSlide();
            return 0;
          }
          setElapsedSec(Math.min(targetSeconds, Math.floor(next * targetSeconds)));
          return next;
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, current.id, videoFailed, targetSeconds, advanceSlide]);

  return (
    <section
      id="hero"
      className="relative h-[100svh] min-h-[600px] max-h-[1040px] bg-black text-white overflow-hidden"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 pointer-events-none"
        >
          <video
            ref={videoRef}
            key={current.video}
            src={current.video}
            poster={current.image}
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={(e) => {
              if (e.currentTarget === videoRef.current) {
                advanceSlide();
              }
            }}
            onError={(e) => {
              if (e.currentTarget === videoRef.current) {
                setVideoFailed(true);
              }
            }}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />

      <div className="relative z-10 max-w-[1380px] mx-auto h-full px-5 sm:px-6 flex flex-col justify-center pt-14 pb-24">
        <motion.div
          key={current.id + "-copy"}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]"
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

      {/* Carousel Controls with Synchronized Circular Timer Ring */}
      <div className="absolute bottom-5 sm:bottom-8 inset-x-0 z-20 max-w-[1380px] mx-auto px-5 sm:px-6">
        <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-3.5 sm:pt-4">
          <div className="flex items-center gap-4 sm:gap-8" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((s, i) => {
              const active = index === i;
              const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);
              const remaining = Math.max(0, s.durationSeconds - elapsedSec);
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectSlide(i)}
                  className={`inline-flex items-center gap-2.5 transition-opacity focus:outline-none focus-visible:ring-1 focus-visible:ring-[#DA291C] ${
                    active ? "opacity-100" : "opacity-55 hover:opacity-100"
                  }`}
                  aria-label={`Slide ${i + 1}: ${s.dotLabel} (${s.durationSeconds}s)`}
                >
                  {active ? (
                    <span className="relative w-6 h-6 flex items-center justify-center shrink-0">
                      <svg className="w-6 h-6 -rotate-90" viewBox="0 0 24 24" aria-hidden="true">
                        <circle
                          cx="12"
                          cy="12"
                          r={RING_RADIUS}
                          fill="none"
                          stroke="white"
                          strokeOpacity="0.28"
                          strokeWidth="1.6"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r={RING_RADIUS}
                          fill="none"
                          stroke="#DA291C"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeDasharray={RING_CIRCUMFERENCE}
                          strokeDashoffset={strokeDashoffset}
                        />
                      </svg>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DA291C] absolute" />
                    </span>
                  ) : (
                    <span className="w-6 h-6 flex items-center justify-center shrink-0">
                      <span className="w-2 h-2 rounded-full border border-white/70 bg-transparent" />
                    </span>
                  )}
                  <span className="hidden md:inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase">
                    <span>{s.dotLabel}</span>
                    <span className={`text-[10px] tabular-nums ${active ? "text-[#DA291C]" : "text-white/45"}`}>
                      {active ? `${remaining}s` : `${s.durationSeconds}s`}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] tabular-nums text-white/65">
              {String(elapsedSec).padStart(2, "0")}s / {String(targetSeconds).padStart(2, "0")}s
            </span>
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
