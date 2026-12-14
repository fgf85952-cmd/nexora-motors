"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { useApp } from "./AppContext";

const EXTRA_GALLERY = [
  { id: "gal-1", brand: "YOKOHAMA PIER", title: "YOKOHAMA PIER YARD", image: "/images/editorial-auction.jpg" },
  { id: "gal-2", brand: "TOYOTA", title: "GR SUPRA DB02 COCKPIT", image: "/images/editorial-cockpit.jpg" },
  { id: "gal-3", brand: "TOYOTA", title: "LAND CRUISER 300 ZX", image: "/images/hero-landcruiser.jpg" },
  { id: "gal-4", brand: "LEXUS", title: "LEXUS LC 500 V8", image: "/images/car-lexus.jpg" },
  { id: "gal-5", brand: "HONDA", title: "CIVIC TYPE R FL5", image: "/images/car-typer.jpg" },
  { id: "gal-6", brand: "TOYOTA", title: "CROWN RS HYBRID", image: "/images/car-crown.jpg" },
  { id: "gal-7", brand: "TOYOTA", title: "GR SUPRA RZ STUDIO", image: "/images/hero-supra.jpg" }
];

interface MosaicCardConfig {
  id: string;
  eyebrow: string;
  title: string;
  ctaLabel: string;
  image: string;
  alt: string;
  overlayGradient: string;
  bgClass: string;
  href?: string;
  inquiryTopic?: string;
}

const ROW_1_LEFT_CARD: MosaicCardConfig = {
  id: "atelier-editions",
  eyebrow: "Collections",
  title: "NEXORA ATELIER EDITIONS",
  ctaLabel: "DISCOVER",
  image: "/images/editorial-cockpit.jpg",
  alt: "Nexora Collector JDM Cockpit Detail",
  overlayGradient: "from-[#6b0d09]/55 via-[#3d0605]/50 to-[#110303]/95",
  bgClass: "bg-[#1b0807]",
  inquiryTopic: "Nexora Atelier Grade 5A Collector Allocation"
};

const ADDITIONAL_MOSAIC_CARDS: MosaicCardConfig[] = [
  {
    id: "uss-tokyo-floor",
    eyebrow: "Yokohama & Global Yards",
    title: "VERIFIED DEALER STOCK BAY",
    ctaLabel: "DISCOVER",
    image: "/images/editorial-auction.jpg",
    alt: "Yokohama and global ready-export staging yard",
    overlayGradient: "from-zinc-900/45 via-[#18120c]/55 to-black/95",
    bgClass: "bg-[#12100d]",
    inquiryTopic: "Yokohama Ready-Stock Yard & Direct Export Inquiry"
  },
  {
    id: "daikoku-roro",
    eyebrow: "4x4 & Export Flagships",
    title: "LAND CRUISER & RO-RO",
    ctaLabel: "EXPLORE",
    image: "/images/hero-landcruiser.jpg",
    alt: "Grade 5A Toyota Land Cruiser 300 ZX ready for Yokohama Ro-Ro shipment",
    overlayGradient: "from-[#0a1929]/50 via-[#07111d]/55 to-black/95",
    bgClass: "bg-[#081018]",
    href: "/brands/toyota"
  },
  {
    id: "jdm-track-icons",
    eyebrow: "Type R & Performance",
    title: "HOMOLOGATED JDM ICONS",
    ctaLabel: "DISCOVER",
    image: "/images/car-typer.jpg",
    alt: "Honda Civic Type R FL5 Championship White Japan Spec",
    overlayGradient: "from-[#4d0909]/45 via-[#1d0707]/50 to-black/95",
    bgClass: "bg-[#140707]",
    href: "/brands/honda"
  },
  {
    id: "executive-saloons",
    eyebrow: "Chauffeur & V8 Flagships",
    title: "CROWN & LEXUS SALOONS",
    ctaLabel: "EXPLORE",
    image: "/images/car-crown.jpg",
    alt: "Toyota Crown RS and Lexus Executive Japanese domestic flagships",
    overlayGradient: "from-zinc-900/40 via-[#0d1218]/55 to-black/95",
    bgClass: "bg-[#0d1014]",
    href: "/brands/lexus"
  }
];

function MosaicSpotlightCard({
  card,
  onInquiry
}: {
  card: MosaicCardConfig;
  onInquiry: (topic: string) => void;
}) {
  const ctaContent = (
    <>
      <span>{card.ctaLabel}</span>
      <span className="w-9 h-9 rounded-full border border-white/55 flex items-center justify-center group-hover/btn:bg-[#DA291C] group-hover/btn:border-[#DA291C] transition-colors">
        <ChevronRight className="w-4 h-4" />
      </span>
    </>
  );

  return (
    <div
      className={`relative min-h-[430px] sm:min-h-[500px] lg:min-h-[560px] flex flex-col justify-end items-center text-center p-8 sm:p-12 overflow-hidden group ${card.bgClass}`}
    >
      <img
        src={card.image}
        alt={card.alt}
        className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-700"
      />
      <div className={`absolute inset-0 bg-gradient-to-b ${card.overlayGradient}`} />

      <div className="relative z-10 max-w-md space-y-2.5">
        <span className="text-xs sm:text-sm font-medium tracking-wide text-white/90 block">
          {card.eyebrow}
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold uppercase tracking-[0.04em] text-white leading-none">
          {card.title}
        </h2>
        <div className="pt-3">
          {card.href ? (
            <Link
              href={card.href}
              className="inline-flex items-center gap-3.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-white group/btn"
            >
              {ctaContent}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => onInquiry(card.inquiryTopic || card.title)}
              className="inline-flex items-center gap-3.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-white group/btn"
            >
              {ctaContent}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function SplitShowcaseSection() {
  const { vehicles, greatestHits, openVehicleModal, openInquiryModal } = useApp();
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  const slides = React.useMemo(() => {
    const source = greatestHits.length > 0 ? greatestHits : EXTRA_GALLERY.map((g) => ({
      ...g,
      subtitle: "JAPAN DIRECT EXPORT STOCK",
      vehicleId: undefined
    }));
    return source.map((g, i) => ({
      id: g.id,
      brand: g.brand,
      title: g.title,
      subtitle: g.subtitle,
      image: g.image,
      vehicle:
        (g.vehicleId ? vehicles.find((v) => v.id === g.vehicleId) : undefined) ||
        vehicles[i % Math.max(vehicles.length, 1)] ||
        null
    }));
  }, [greatestHits, vehicles]);

  useEffect(() => {
    if (!playing || slides.length === 0) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [playing, slides.length]);

  const safeIdx = activeIdx % Math.max(slides.length, 1);
  const activeSlide = slides[safeIdx];
  const offsets = [-3, -2, -1, 0, 1, 2, 3];

  const prevSlide = () => {
    setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setActiveIdx((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      id="collections-showcase"
      aria-label="Nexora Collector Editions, Greatest Hits, and Export Galleries"
      className="w-full grid grid-cols-1 lg:grid-cols-2 border-t border-zinc-200 dark:border-white/10 overflow-hidden"
    >
      {/* Row 1 Left: Crimson Noir Bespoke Feature Card */}
      <MosaicSpotlightCard card={ROW_1_LEFT_CARD} onInquiry={openInquiryModal} />

      {/* Row 1 Right: Browse-by-Make Style Silver Studio Reel — GREATEST HITS */}
      <div className="relative min-h-[430px] sm:min-h-[500px] lg:min-h-[560px] flex flex-col justify-between items-center text-center py-10 sm:py-12 px-4 sm:px-6 overflow-hidden bg-gradient-to-b from-white via-[#f5f5f7] to-[#e4e5e9] dark:from-zinc-100 dark:via-[#ececef] dark:to-[#d8d9de] text-zinc-900">
        {/* Top Eyebrow Strip matching Browse by Make */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2 max-w-[600px]">
          <div className="text-left">
            <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase block">
              NEXORA JAPAN ICONIC STOCK
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.06em] uppercase text-zinc-900">
              GREATEST HITS
            </h2>
          </div>
          <span className="text-[9px] font-bold tracking-[0.16em] text-zinc-600 border border-zinc-300 bg-white/80 px-3 py-1.5 uppercase">
            GRADE 4.5 &amp; 5A
          </span>
        </div>

        {/* Symmetrical 7-Slot Centered Infinite Reel + Edge Mask */}
        <div className="flex flex-col items-center w-full my-2">
          <div className="w-full max-w-[640px] px-1 flex items-center justify-center gap-2 sm:gap-3 py-2 overflow-hidden reel-edge-mask">
            {offsets.map((offset) => {
              const idx = (safeIdx + offset + slides.length) % slides.length;
              const slide = slides[idx];
              const abs = Math.abs(offset);
              const isCenter = offset === 0;
              const responsiveVisibility =
                abs === 3 ? "hidden xl:flex" : abs === 2 ? "hidden sm:flex" : "flex";

              return isCenter ? (
                <button
                  key={`${slide.id}-${offset}`}
                  type="button"
                  onClick={() => {
                    if (slide.vehicle) {
                      openVehicleModal(slide.vehicle);
                    } else {
                      openInquiryModal(slide.title);
                    }
                  }}
                  aria-label={`Inspect ${slide.title}`}
                  className="w-[152px] sm:w-[178px] h-[142px] sm:h-[162px] bg-white border-[1.5px] border-[#DA291C] shadow-[0_18px_42px_rgba(0,0,0,0.14)] flex flex-col overflow-hidden shrink-0 transition-transform hover:-translate-y-1 text-left"
                >
                  <div className="w-full h-[106px] sm:h-[122px] overflow-hidden bg-zinc-900">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 px-2 flex items-center justify-center bg-white">
                    <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-zinc-900 truncate w-full text-center">
                      {slide.title}
                    </span>
                  </div>
                </button>
              ) : (
                <button
                  key={`${slide.id}-${offset}`}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Select ${slide.title}`}
                  className={`${responsiveVisibility} w-[88px] sm:w-[116px] h-[94px] sm:h-[118px] bg-white border border-black/10 shadow-[0_10px_28px_rgba(0,0,0,0.06)] flex-col overflow-hidden shrink-0 opacity-70 scale-95 hover:opacity-100 transition`}
                >
                  <div className="w-full h-[68px] sm:h-[88px] overflow-hidden bg-zinc-900">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 px-1.5 flex items-center justify-center bg-white">
                    <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.1em] uppercase text-zinc-800 truncate w-full text-center">
                      {slide.brand}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Transport Controls */}
          <div className="flex items-center justify-center gap-6 sm:gap-7 my-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous iconic vehicle"
              className="w-9 h-9 inline-flex items-center justify-center text-zinc-900 hover:text-[#DA291C] border border-transparent focus-visible:border-amber-500 transition"
            >
              <SkipBack className="w-4 h-4 fill-current" />
            </button>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause showcase reel" : "Play showcase reel"}
              className="w-9 h-9 inline-flex items-center justify-center text-zinc-900 hover:text-[#DA291C] transition"
            >
              {playing ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next iconic vehicle"
              className="w-9 h-9 inline-flex items-center justify-center text-zinc-900 hover:text-[#DA291C] border border-transparent focus-visible:border-amber-500 transition"
            >
              <SkipForward className="w-4 h-4 fill-current" />
            </button>
          </div>
        </div>

        {/* Active Spotlight Details + CTA Row matching Browse by Make */}
        {activeSlide && (
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center w-full"
          >
            <span className="text-[10px] font-semibold tracking-[0.2em] text-[#DA291C] uppercase">
              {activeSlide.subtitle}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.06em] uppercase mt-0.5 text-zinc-900">
              {activeSlide.title}
            </h3>

            <div className="mt-4 flex flex-col sm:flex-row justify-center gap-2.5 w-full max-w-sm sm:max-w-none">
              <button
                type="button"
                onClick={() => {
                  if (activeSlide.vehicle) {
                    openVehicleModal(activeSlide.vehicle);
                  } else {
                    openInquiryModal(activeSlide.title);
                  }
                }}
                className="px-5 py-2.5 text-[10px] font-semibold tracking-[0.18em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition"
              >
                DISCOVER SPEC SHEET
              </button>
              <button
                type="button"
                onClick={() => openInquiryModal(`${activeSlide.title} — Ready Export Stock`)}
                className="px-5 py-2.5 text-[10px] font-semibold tracking-[0.18em] uppercase border border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white transition"
              >
                REQUEST STOCK QUOTE
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Rows 2 & 3: 4 Additional Twin Mosaic Showcase Cards */}
      {ADDITIONAL_MOSAIC_CARDS.map((card) => (
        <MosaicSpotlightCard key={card.id} card={card} onInquiry={openInquiryModal} />
      ))}
    </section>
  );
}
