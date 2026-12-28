"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Bookmark,
  Check,
  ChevronRight,
  Compass,
  Lock,
  ShieldCheck,
  Sparkles,
  Warehouse
} from "lucide-react";
import { getCarDetailHref } from "@/data/makerModelsData";
import { BRANDS } from "@/data/nexoraData";
import { getVehiclePriceCaption } from "@/lib/inventoryCsv";
import { useApp } from "./AppContext";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { VehicleModal } from "./VehicleModal";
import { AuthAndPortal } from "./AuthAndPortal";
import { CarPhotoFrame } from "./CarPhotoFrame";

const ATELIER_PILLARS = [
  {
    code: "01 / PROVENANCE",
    title: "GRADE 5A & 4.5A SELECTION",
    desc: "Only original-paint, verified-history Japanese domestic and collector imports qualify for the Atelier roster—no accident repairs or odometer discrepancies.",
    icon: Award
  },
  {
    code: "02 / METROLOGY",
    title: "MICRON & ECU DOSSIER",
    desc: "Ultrasonic clear-coat readings across all body panels, OBD-II telemetry logs, and JEVIC inspection certificates prepared before embarkation.",
    icon: ShieldCheck
  },
  {
    code: "03 / ENCLOSURE",
    title: "CONTAINER & WHITE-GLOVE RORO",
    desc: "Choose climate-protected 20ft/40ft container lashing or dedicated upper-deck Ro-Ro loading out of Yokohama Daikoku Pier.",
    icon: Lock
  },
  {
    code: "04 / ALLOCATION",
    title: "TAILOR-MADE SOURCING",
    desc: "Specify exact chassis code, exterior hue, trim grade, and mileage ceiling—our Yokohama curators locate off-market dealer allocations directly.",
    icon: Sparkles
  }
];

const CURATED_PROGRAMS = [
  {
    id: "jdm-icons",
    eyebrow: "PROGRAM I • MOTORSPORT & HOMOLOGATION",
    title: "HERITAGE JDM & TRACK ICONS",
    summary:
      "Low-mileage Civic Type R FL5/FK8, Toyota GR Supra RZ, Nissan GT-R R35, and collector manual transmissions inspected in dry storage bays.",
    specs: ["Grade 4.5A – 5A Standard", "OEM Unmodified Paint Check", "Container Strapping Available"],
    topic: "Atelier Program: Heritage JDM & Motorsport Allocation",
    brands: [
      { label: "Honda Japan", href: "/brands/honda" },
      { label: "Toyota Japan", href: "/brands/toyota" },
      { label: "Nissan Japan", href: "/brands/nissan" }
    ]
  },
  {
    id: "executive-atelier",
    eyebrow: "PROGRAM II • CHAUFFEUR & GRAND TOURERS",
    title: "FLAGSHIP SALOONS & V8 COUPES",
    summary:
      "Executive-configured Lexus LC 500, LS 500h, Toyota Crown RS, and right-hand-drive European flagship trims maintained under full dealer service records.",
    specs: ["Interior Grade A Verification", "Hybrid Cell & Air-Suspension Scan", "VIP Clearing Briefing"],
    topic: "Atelier Program: Executive Flagship Saloon Allocation",
    brands: [
      { label: "Lexus Japan", href: "/brands/lexus" },
      { label: "Mercedes-Benz", href: "/brands/mercedes-benz" },
      { label: "BMW Japan", href: "/brands/bmw" }
    ]
  },
  {
    id: "expedition-4x4",
    eyebrow: "PROGRAM III • FLAGSHIP OFF-ROAD",
    title: "LAND CRUISER & EXPEDITION 4X4",
    summary:
      "Deliver-ready Toyota Land Cruiser 300 ZX, LX 600, Range Rover, and G-Class units staged with corrosion-free underbody documentation.",
    specs: ["Underbody Lift 4K Video", "Full Diff-Lock & Hydraulics Test", "Priority Port Qasim & Jebel Ali Ro-Ro"],
    topic: "Atelier Program: Land Cruiser & Flagship 4x4 Allocation",
    brands: [
      { label: "Toyota 4x4", href: "/brands/toyota" },
      { label: "Land Rover", href: "/brands/land-rover" },
      { label: "Jeep Stock", href: "/brands/jeep" }
    ]
  }
];

const CATEGORIES = ["ALL", "JDM SPORTS", "LUXURY SEDANS", "SUV & 4X4"] as const;

export function AtelierEditionsClient() {
  const {
    vehicles,
    currency,
    setCurrency,
    formatPrice,
    openVehicleModal,
    openInquiryModal,
    toggleGarage,
    isSavedInGarage
  } = useApp();

  const [category, setCategory] = useState<string>("ALL");

  const curatedVehicles = useMemo(() => {
    const base = [...vehicles].sort((a, b) => {
      const featDelta = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      if (featDelta !== 0) return featDelta;
      return Number(b.grade === "5") - Number(a.grade === "5");
    });
    if (category === "ALL") return base;
    return base.filter((v) => v.category === category);
  }, [vehicles, category]);

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="min-h-screen pt-16 sm:pt-[76px] pb-20 bg-zinc-50 text-zinc-900 dark:bg-[#050505] dark:text-white transition-colors"
      >
        {/* Crimson Noir Atelier Hero */}
        <section className="relative bg-[#160606] text-white border-b border-white/15 overflow-hidden">
          <img
            src="/images/editorial-cockpit.jpg"
            alt="Nexora Atelier Collector Cockpit Detail"
            className="absolute inset-0 w-full h-full object-cover opacity-45 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#110303] via-[#2b0505]/85 to-[#6b0d09]/45" />

          <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-6 py-14 sm:py-24 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-zinc-300 uppercase">
                <Link href="/" className="hover:text-white transition">
                  HOME
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-[#DA291C]" />
                <span className="text-[#DA291C]">COLLECTIONS</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#DA291C]" />
                <span className="text-white">ATELIER EDITIONS</span>
              </div>

              <div className="inline-flex border border-white/25 bg-black/55">
                {(["USD", "PKR", "JPY"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] transition ${
                      currency === code ? "bg-[#DA291C] text-white" : "text-white/75 hover:text-white"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-w-3xl space-y-4">
              <span className="inline-block text-[10px] sm:text-xs font-semibold tracking-[0.24em] text-[#DA291C] uppercase">
                NEXORA BESPOKE COLLECTOR DIVISION &bull; YOKOHAMA
              </span>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-bold uppercase tracking-[0.04em] leading-[0.95]">
                NEXORA ATELIER EDITIONS
              </h1>
              <p className="text-xs sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                Hand-curated Japanese domestic collector vehicles, low-mileage Type R &amp; GR icons, and flagship V8
                saloons vetted through micron paint logs, original export dossiers, and private container logistics.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#atelier-roster"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition"
              >
                VIEW CURATED ALLOCATIONS <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => openInquiryModal("Nexora Atelier Grade 5A Collector Allocation")}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase border border-white/35 hover:border-white text-white transition"
              >
                REQUEST BESPOKE SEARCH
              </button>
              <Link
                href="/stock-bay"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-zinc-300 hover:text-white transition"
              >
                <Warehouse className="w-4 h-4 text-[#DA291C]" />
                DEALER STOCK BAY
              </Link>
            </div>
          </div>
        </section>

        {/* Four Atelier Standards */}
        <section className="bg-white dark:bg-[#0c0c0e] border-b border-zinc-200 dark:border-white/10 py-14 sm:py-18">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                  ATELIER BENCHMARKS
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.06em] uppercase mt-1">
                  COMMISSIONING &amp; INSPECTION STANDARDS
                </h2>
              </div>
              <p className="max-w-md text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                Every Atelier-designated chassis completes a four-stage mechanical, cosmetic, and provenance audit at
                our Daikoku Pier bay before pricing is released.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ATELIER_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.code}
                    className="p-6 bg-zinc-50 dark:bg-[#121215] border border-zinc-200 dark:border-white/10 flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold tracking-[0.18em] text-[#DA291C]">
                        {pillar.code}
                      </span>
                      <Icon className="w-4 h-4 text-[#DA291C]" />
                    </div>
                    <h3 className="font-display text-xl font-semibold tracking-[0.04em] uppercase">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Curated Collector Allocations Grid */}
        <section id="atelier-roster" className="py-16 sm:py-20">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                  READY FOR COLLECTOR DISPATCH
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.05em] uppercase mt-1">
                  ATELIER ROSTER &amp; FLAGSHIPS
                </h2>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Atelier Categories">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-2 text-[10px] font-semibold tracking-[0.15em] uppercase border transition ${
                      category === cat
                        ? "border-[#DA291C] bg-[#DA291C] text-white"
                        : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-300 hover:border-[#DA291C]"
                    }`}
                  >
                    {cat === "ALL" ? "ALL EDITIONS" : cat}
                  </button>
                ))}
              </div>
            </div>

            {curatedVehicles.length === 0 ? (
              <div className="text-center py-14 px-6 border border-dashed border-zinc-300 dark:border-white/20">
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  No Atelier units currently match this segment. Our Yokohama specialists source off-market allocations on request.
                </p>
                <button
                  type="button"
                  onClick={() => openInquiryModal(`Atelier ${category} Allocation Request`)}
                  className="mt-5 px-6 py-3 text-xs font-semibold tracking-[0.18em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition"
                >
                  COMMISSION CUSTOM UNIT
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {curatedVehicles.map((v, i) => {
                  const saved = isSavedInGarage(v.id);
                  const carHref = getCarDetailHref(v);
                  return (
                    <motion.article
                      key={v.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: Math.min(i, 5) * 0.04 }}
                      className="group bg-white dark:bg-[#111113] border border-zinc-200 dark:border-white/15 flex flex-col hover:border-[#DA291C]/70 transition-all"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                        <Link href={carHref} className="block w-full h-full">
                          <CarPhotoFrame
                            src={v.image}
                            alt={v.title.startsWith(String(v.year)) ? v.title : `${v.year} ${v.title}`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </Link>
                        <span className="absolute top-3 left-3 bg-black/85 text-white px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] border-l-2 border-[#DA291C]">
                          GRADE {v.grade} {v.exteriorGrade}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleGarage(v.id)}
                          className={`absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 text-[9px] font-semibold tracking-[0.14em] uppercase border transition ${
                            saved
                              ? "bg-[#DA291C] border-[#DA291C] text-white"
                              : "bg-black/80 border-white/25 text-white hover:bg-[#DA291C] hover:border-[#DA291C]"
                          }`}
                        >
                          {saved ? <Check className="w-3 h-3" /> : <Bookmark className="w-3 h-3" />}
                          {saved ? "SAVED" : "GARAGE"}
                        </button>
                        <span className="absolute bottom-3 right-3 bg-black/80 text-zinc-200 px-2 py-0.5 text-[9px] font-semibold tracking-[0.14em]">
                          {v.status}
                        </span>
                      </div>

                      <div className="p-5 sm:p-6 flex flex-col flex-1">
                        <span className="text-[10px] font-semibold tracking-[0.16em] text-[#DA291C] uppercase">
                          {v.category} &bull; {v.auctionHouse}
                        </span>
                        <Link href={carHref} className="hover:text-[#DA291C] transition">
                          <h3 className="font-display text-2xl font-semibold tracking-[0.04em] uppercase mt-1">
                            {v.title.startsWith(String(v.year)) ? v.title : `${v.year} ${v.title}`}
                          </h3>
                        </Link>

                        <div className="grid grid-cols-3 gap-2 my-4 py-3 border-y border-zinc-200 dark:border-white/10 text-xs">
                          <div>
                            <span className="block text-[9px] tracking-[0.14em] text-zinc-500">MILEAGE</span>
                            <strong className="mt-0.5 block">{v.mileageKm.toLocaleString()} KM</strong>
                          </div>
                          <div>
                            <span className="block text-[9px] tracking-[0.14em] text-zinc-500">CHASSIS</span>
                            <strong className="mt-0.5 block truncate">{v.chassis.split("•")[0].trim()}</strong>
                          </div>
                          <div>
                            <span className="block text-[9px] tracking-[0.14em] text-zinc-500">EXT / INT</span>
                            <strong className="mt-0.5 block">
                              {v.exteriorGrade} / {v.interiorGrade}
                            </strong>
                          </div>
                        </div>

                        <div className="mt-auto flex items-center justify-between gap-3">
                          <div>
                            <span className="font-display text-2xl font-bold tracking-[0.04em]">
                              {v.fobUsd > 0 ? formatPrice(v.fobUsd) : "ASK FOR QUOTE"}
                            </span>
                            <span className="block text-[9px] tracking-[0.14em] text-zinc-500">
                              {getVehiclePriceCaption(v)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => openVehicleModal(v)}
                              className="text-[10px] font-semibold tracking-[0.14em] uppercase text-zinc-500 hover:text-[#DA291C] transition"
                            >
                              QUICK VIEW
                            </button>
                            <Link
                              href={carHref}
                              className="group/btn inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase"
                            >
                              <span>DETAILS</span>
                              <span className="w-8 h-8 rounded-full border border-zinc-400 dark:border-white/35 flex items-center justify-center group-hover/btn:bg-[#DA291C] group-hover/btn:border-[#DA291C] group-hover/btn:text-white transition">
                                <ArrowRight className="w-3.5 h-3.5" />
                              </span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Tailor-Made Allocation Programs */}
        <section className="py-16 bg-zinc-950 text-white border-y border-white/10">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                  BESPOKE PROGRAMS
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.06em] uppercase mt-1">
                  COMMISSION YOUR SPECIFICATION
                </h2>
              </div>
              <p className="max-w-md text-xs sm:text-sm text-zinc-400">
                Select a specialized collector track below to submit your exact chassis, grade, and shipping container brief.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {CURATED_PROGRAMS.map((prog) => (
                <div
                  key={prog.id}
                  className="bg-[#111114] border border-white/15 p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#DA291C]/70 transition"
                >
                  <div className="space-y-4">
                    <span className="text-[10px] font-semibold tracking-[0.18em] text-[#DA291C] uppercase block">
                      {prog.eyebrow}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.04em] uppercase">
                      {prog.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{prog.summary}</p>
                    <ul className="space-y-2 pt-2 border-t border-white/10 text-xs text-zinc-300">
                      {prog.specs.map((s) => (
                        <li key={s} className="flex items-center gap-2">
                          <Compass className="w-3.5 h-3.5 text-[#DA291C] shrink-0" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4 pt-3 border-t border-white/10">
                    <div className="flex flex-wrap gap-2">
                      {prog.brands.map((b) => (
                        <Link
                          key={b.href}
                          href={b.href}
                          className="px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase border border-white/20 hover:border-[#DA291C] text-zinc-200 transition"
                        >
                          {b.label}
                        </Link>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => openInquiryModal(prog.topic)}
                      className="w-full py-3 text-[11px] font-semibold tracking-[0.18em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition"
                    >
                      REQUEST THIS ALLOCATION
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cross-Navigation Strip */}
        <section className="max-w-[1380px] mx-auto px-5 sm:px-6 pt-14">
          <div className="p-7 sm:p-10 bg-white dark:bg-[#101012] border border-zinc-200 dark:border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                READY FOR IMMEDIATE DISPATCH
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.05em] uppercase">
                NEED MULTI-MAKER YARD ACCESS OR COMMERCIAL STOCK?
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                Inspect all {BRANDS.length} verified global brand bays staged across Yokohama, Kobe, Osaka, and Incheon inside our Verified Dealer Stock Bay.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/stock-bay"
                className="px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition inline-flex items-center gap-2"
              >
                OPEN STOCK BAY <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/how-to-buy"
                className="px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase border border-zinc-300 dark:border-white/25 hover:border-[#DA291C] transition"
              >
                HOW TO BUY GUIDE
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <VehicleModal />
      <AuthAndPortal />
    </>
  );
}
