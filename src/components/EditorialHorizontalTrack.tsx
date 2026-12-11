"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface EditorialHorizontalTrackProps {
  label: string;
  children: React.ReactNode;
  ariaLabel?: string;
  infiniteLoop?: boolean;
}

export function EditorialHorizontalTrack({
  label,
  children,
  ariaLabel = "Horizontal scrollable items",
  infiniteLoop = false
}: EditorialHorizontalTrackProps) {
  const trackId = useId();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const group0Ref = useRef<HTMLDivElement | null>(null);
  const group1Ref = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const didDragRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragScrollLeftRef = useRef(0);
  const wrapTimerRef = useRef<number | null>(null);
  const initializedLoopRef = useRef(false);

  const [thumbWidthPct, setThumbWidthPct] = useState(45);
  const [thumbLeftPct, setThumbLeftPct] = useState(0);
  const [canPrev, setCanPrev] = useState(infiniteLoop);
  const [canNext, setCanNext] = useState(infiniteLoop);

  const getLoopPeriod = useCallback(() => {
    const g0 = group0Ref.current;
    const g1 = group1Ref.current;
    if (!g0 || !g1) return 0;
    return Math.max(0, g1.offsetLeft - g0.offsetLeft);
  }, []);

  const normalizeLoopPosition = useCallback(() => {
    if (!infiniteLoop) return;
    const el = trackRef.current;
    const period = getLoopPeriod();
    if (!el || period <= 0) return;

    if (el.scrollLeft < period * 0.45) {
      el.scrollLeft += period;
      if (draggingRef.current) dragScrollLeftRef.current += period;
    } else if (el.scrollLeft > period * 1.55) {
      el.scrollLeft -= period;
      if (draggingRef.current) dragScrollLeftRef.current -= period;
    }
  }, [infiniteLoop, getLoopPeriod]);

  const syncScrollMetrics = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    if (infiniteLoop) {
      const period = getLoopPeriod();
      if (period > 0) {
        const rel = (((el.scrollLeft - period) % period) + period) % period;
        const ratio = Math.min(100, Math.max(18, (el.clientWidth / period) * 100));
        setThumbWidthPct(ratio);
        setThumbLeftPct((rel / period) * (100 - ratio));
        setCanPrev(true);
        setCanNext(true);
      }
      return;
    }

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);
    if (maxScroll <= 2) {
      setThumbWidthPct(100);
      setThumbLeftPct(0);
      setCanPrev(false);
      setCanNext(false);
      return;
    }
    const ratio = Math.min(100, Math.max(18, (clientWidth / scrollWidth) * 100));
    const progress = scrollLeft / maxScroll;
    setThumbWidthPct(ratio);
    setThumbLeftPct(progress * (100 - ratio));
    setCanPrev(scrollLeft > 4);
    setCanNext(scrollLeft < maxScroll - 4);
  }, [infiniteLoop, getLoopPeriod]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    if (infiniteLoop && !initializedLoopRef.current) {
      const period = getLoopPeriod();
      if (period > 0) {
        el.scrollLeft = period;
        initializedLoopRef.current = true;
      }
    }

    syncScrollMetrics();
    const ro = new ResizeObserver(() => {
      if (infiniteLoop && !initializedLoopRef.current) {
        const period = getLoopPeriod();
        if (period > 0) {
          el.scrollLeft = period;
          initializedLoopRef.current = true;
        }
      }
      syncScrollMetrics();
    });
    ro.observe(el);
    window.addEventListener("resize", syncScrollMetrics);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncScrollMetrics);
      if (wrapTimerRef.current !== null) {
        window.clearTimeout(wrapTimerRef.current);
      }
    };
  }, [syncScrollMetrics, children, infiniteLoop, getLoopPeriod]);

  const handleScroll = () => {
    syncScrollMetrics();
    if (!infiniteLoop) return;
    if (wrapTimerRef.current !== null) {
      window.clearTimeout(wrapTimerRef.current);
    }
    wrapTimerRef.current = window.setTimeout(() => {
      normalizeLoopPosition();
      syncScrollMetrics();
    }, 95);
  };

  const scrollByStep = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    if (infiniteLoop) {
      normalizeLoopPosition();
    }
    const step = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const handleRailClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    const rail = railRef.current;
    if (!el || !rail) return;
    const rect = rail.getBoundingClientRect();
    const clickRatio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    if (infiniteLoop) {
      const period = getLoopPeriod();
      if (period > 0) {
        el.scrollTo({ left: period + clickRatio * Math.max(0, period - el.clientWidth * 0.25), behavior: "smooth" });
        return;
      }
    }
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    el.scrollTo({ left: clickRatio * maxScroll, behavior: "smooth" });
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-zinc-500 dark:text-zinc-400">
          {label}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!canPrev}
            onClick={() => scrollByStep(-1)}
            aria-label={`Previous ${ariaLabel}`}
            className="w-9 h-9 border border-zinc-300 dark:border-white/20 bg-white dark:bg-[#111113] flex items-center justify-center hover:border-[#DA291C] hover:text-[#DA291C] disabled:opacity-35 disabled:pointer-events-none transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={!canNext}
            onClick={() => scrollByStep(1)}
            aria-label={`Next ${ariaLabel}`}
            className="w-9 h-9 border border-zinc-300 dark:border-white/20 bg-white dark:bg-[#111113] flex items-center justify-center hover:border-[#DA291C] hover:text-[#DA291C] disabled:opacity-35 disabled:pointer-events-none transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Horizontal Cards Track (No native ugly scrollbar, mouse-drag + touch swipe enabled) */}
      <div
        id={trackId}
        ref={trackRef}
        role="region"
        aria-label={ariaLabel}
        onScroll={handleScroll}
        onMouseDown={(e) => {
          const el = trackRef.current;
          if (!el) return;
          draggingRef.current = true;
          didDragRef.current = false;
          dragStartXRef.current = e.pageX;
          dragScrollLeftRef.current = el.scrollLeft;
        }}
        onMouseMove={(e) => {
          const el = trackRef.current;
          if (!draggingRef.current || !el) return;
          const dx = e.pageX - dragStartXRef.current;
          if (Math.abs(dx) > 6) {
            didDragRef.current = true;
          }
          el.scrollLeft = dragScrollLeftRef.current - dx;
          if (infiniteLoop) {
            normalizeLoopPosition();
          }
        }}
        onMouseUp={() => {
          draggingRef.current = false;
        }}
        onMouseLeave={() => {
          draggingRef.current = false;
        }}
        onClickCapture={(e) => {
          if (didDragRef.current) {
            e.preventDefault();
            e.stopPropagation();
            didDragRef.current = false;
          }
        }}
        className={`no-scrollbar flex gap-5 sm:gap-6 overflow-x-auto pb-3 cursor-grab active:cursor-grabbing select-none ${
          infiniteLoop ? "" : "snap-x snap-mandatory"
        }`}
      >
        {infiniteLoop ? (
          <>
            <div ref={group0Ref} aria-hidden="true" className="flex gap-5 sm:gap-6 shrink-0">
              {children}
            </div>
            <div ref={group1Ref} className="flex gap-5 sm:gap-6 shrink-0">
              {children}
            </div>
            <div aria-hidden="true" className="flex gap-5 sm:gap-6 shrink-0">
              {children}
            </div>
          </>
        ) : (
          children
        )}
      </div>

      {/* Ferrari Magazine Style Minimalist Horizontal Progress Rail */}
      <div
        ref={railRef}
        onClick={handleRailClick}
        role="scrollbar"
        aria-controls={trackId}
        aria-valuenow={Math.round(thumbLeftPct)}
        aria-valuemin={0}
        aria-valuemax={100}
        title="Click anywhere along bar to jump"
        className="relative h-4 flex items-center cursor-pointer group/rail"
      >
        <div className="w-full h-[1px] bg-zinc-300 dark:bg-white/20 relative">
          <div
            style={{
              width: `${thumbWidthPct}%`,
              left: `${thumbLeftPct}%`
            }}
            className="absolute top-1/2 -translate-y-1/2 h-[2px] bg-zinc-950 dark:bg-white group-hover/rail:bg-[#DA291C] transition-[left,width,background-color] duration-150 ease-out"
          />
        </div>
      </div>
    </div>
  );
}
