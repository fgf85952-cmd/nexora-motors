"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Anchor,
  ArrowRight,
  Bookmark,
  Check,
  ChevronRight,
  FileCheck2,
  Globe2,
  Search,
  ShieldCheck,
  Ship,
  Sparkles
} from "lucide-react";
import { BRANDS } from "@/data/nexoraData";
import { getCarDetailHref } from "@/data/makerModelsData";
import { getVehiclePriceCaption } from "@/lib/inventoryCsv";
import { useApp } from "./AppContext";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { VehicleModal } from "./VehicleModal";
import { AuthAndPortal } from "./AuthAndPortal";
import { CarPhotoFrame } from "./CarPhotoFrame";

interface YardHub {
  id: string;
  name: string;
  code: string;
  region: string;
  leadTime: string;
  shippingLines: string;
  focus: string;
  capabilities: string[];
}

const YARD_HUBS: YardHub[] = [
  {
    id: "yokohama",
    name: "YOKOHAMA DAIKOKU PIER",
    code: "YOK-D1",
    region: "Kanto Export Flagship",
    leadTime: "7–10 Days Vessel Staging",
    shippingLines: "Weekly Ro-Ro to Karachi, Dubai, UK, East Africa",
    focus: "Flagship Japanese domestic stock, Grade 4.5–5A collector vehicles, and primary JEVIC odometer & radiation clearance lane.",
    capabilities: [
      "Same-day 4K cold-start & underbody bay videos",
      "Certified JEVIC & Radiation contamination check",
      "20ft / 40ft container stuffing & Ro-Ro pier berth"
    ]
  },
  {
    id: "kobe-osaka",
    name: "OSAKA & KOBE TERMINAL",
    code: "UKB-OSA",
    region: "Kansai Dealer Pool",
    leadTime: "8–12 Days Vessel Staging",
    shippingLines: "Direct Kansai Ro-Ro to Port Qasim & Jebel Ali",
    focus: "High-volume Kansai franchise dealer trade-ins, Land Cruisers, hybrid executive sedans, and right-hand-drive European imports.",
    capabilities: [
      "HAA Kobe & USS Osaka stock consolidation",
      "Digital paint-micron logs prior to pier gate-in",
      "Priority MLIT export deregistration desk"
    ]
  },
  {
    id: "nagoya-kyushu",
    name: "NAGOYA & KYUSHU BAY",
    code: "NGO-KYU",
    region: "Chubu Manufacturing Hub",
    leadTime: "9–14 Days Vessel Staging",
    shippingLines: "Bi-weekly Ro-Ro & feeder transfer to Yokohama",
    focus: "Toyota / Lexus factory-region stock, Isuzu commercial chassis, and Rust-free southern Kyushu compact hatchbacks & kei vans.",
    capabilities: [
      "Rust-free southern chassis verification",
      "Commercial truck & cab chassis export handling",
      "Direct coastal transfer to Yokohama loading"
    ]
  },
  {
    id: "incheon-sg",
    name: "INCHEON & SINGAPORE",
    code: "INC-SIN",
    region: "Global Sourcing Corridors",
    leadTime: "10–15 Days Vessel Staging",
    shippingLines: "Container & feeder sailings to MENA, South Asia, Africa",
    focus: "Korean domestic Hyundai / Kia inventory alongside Singapore & European RHD luxury allocations integrated into one Proforma flow.",
    capabilities: [
      "30,798+ verified Hyundai & Korea stock catalog",
      "Multi-currency USD / PKR / JPY settlement desk",
      "Consolidated spare parts & container loading"
    ]
  }
];

const ORIGINS = ["ALL", "Japan", "Germany", "USA", "UK", "South Korea", "Sweden", "Italy", "France"] as const;

export function DealerStockBayClient() {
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

  const [activeYardId, setActiveYardId] = useState<string>("yokohama");
  const [brandFilter, setBrandFilter] = useState<string>("ALL");
  const [gradeFilter, setGradeFilter] = useState<string>("ALL");
  const [search, setSearch] = useState<string>("");
  const [originFilter, setOriginFilter] = useState<string>("ALL");

  const activeYard = YARD_HUBS.find((y) => y.id === activeYardId) || YARD_HUBS[0];

  const totalCatalogCount = useMemo(() => {
    return BRANDS.reduce((sum, b) => {
      const parsed = Number(b.count.replace(/,/g, ""));
      return sum + (Number.isFinite(parsed) ? parsed : 0);
    }, 0);
  }, []);

  const filteredStock = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vehicles.filter((v) => {
      const brandOk = brandFilter === "ALL" || v.brand.toLowerCase() === brandFilter.toLowerCase();
      const gradeOk = gradeFilter === "ALL" || v.grade === gradeFilter;
      const searchOk =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.chassis.toLowerCase().includes(q) ||
        v.brand.toLowerCase().includes(q) ||
        v.auctionHouse.toLowerCase().includes(q);
      return brandOk && gradeOk && searchOk;
    });
  }, [vehicles, brandFilter, gradeFilter, search]);

  const filteredBrands = useMemo(() => {
    if (originFilter === "ALL") return BRANDS;
    return BRANDS.filter((b) => b.origin.toLowerCase() === originFilter.toLowerCase());
  }, [originFilter]);

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="min-h-screen pt-16 sm:pt-[76px] pb-20 bg-zinc-50 text-zinc-900 dark:bg-[#050505] dark:text-white transition-colors"
      >
        {/* Yokohama & Global Yards Hero */}
        <section className="relative bg-[#0d0c0a] text-white border-b border-white/15 overflow-hidden">
          <img
            src="/images/editorial-auction.jpg"
            alt="Yokohama and global ready-export staging bay"
            className="absolute inset-0 w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-[#18120c]/60" />

          <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-6 py-14 sm:py-24 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-zinc-300 uppercase">
                <Link href="/" className="hover:text-white transition">
                  HOME
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-[#DA291C]" />
                <span className="text-[#DA291C]">YOKOHAMA &amp; GLOBAL YARDS</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#DA291C]" />
                <span className="text-white">VERIFIED DEALER STOCK BAY</span>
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
                DIRECT PORT STAGING &bull; {BRANDS.length} MAKERS &bull; JEVIC VERIFIED
              </span>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-bold uppercase tracking-[0.04em] leading-[0.95]">
                VERIFIED DEALER STOCK BAY
              </h1>
              <p className="text-xs sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                Live access to staged dealer inventory across Yokohama Daikoku Pier, Kobe, Osaka, Nagoya, Incheon, and
                Singapore—backed by {totalCatalogCount.toLocaleString()}+ tracked maker records and direct Proforma export.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4">
              <div className="bg-black/65 border border-white/15 px-4 py-3.5">
                <span className="text-[10px] tracking-[0.16em] text-zinc-400 uppercase block">TRACKED UNITS</span>
                <strong className="font-display text-2xl sm:text-3xl font-bold tracking-[0.04em]">
                  {totalCatalogCount.toLocaleString()}+
                </strong>
              </div>
              <div className="bg-black/65 border border-white/15 px-4 py-3.5">
                <span className="text-[10px] tracking-[0.16em] text-zinc-400 uppercase block">BRAND BAYS</span>
                <strong className="font-display text-2xl sm:text-3xl font-bold tracking-[0.04em]">
                  {BRANDS.length} MAKERS
                </strong>
              </div>
              <div className="bg-black/65 border border-white/15 px-4 py-3.5">
                <span className="text-[10px] tracking-[0.16em] text-zinc-400 uppercase block">YARD AUDIT</span>
                <strong className="font-display text-2xl sm:text-3xl font-bold tracking-[0.04em]">
                  180-POINT JEVIC
                </strong>
              </div>
              <div className="bg-black/65 border border-white/15 px-4 py-3.5">
                <span className="text-[10px] tracking-[0.16em] text-zinc-400 uppercase block">VESSEL BERTHS</span>
                <strong className="font-display text-2xl sm:text-3xl font-bold tracking-[0.04em]">
                  WEEKLY RO-RO
                </strong>
              </div>
            </div>
          </div>
        </section>

        {/* Global Staging Yard Selector */}
        <section className="bg-white dark:bg-[#0c0c0e] border-b border-zinc-200 dark:border-white/10 py-14 sm:py-18">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                  PORT HUB ARCHITECTURE
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.05em] uppercase mt-1">
                  STAGING YARDS &amp; LOADING TERMINALS
                </h2>
              </div>
              <Link
                href="/how-to-buy"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#DA291C] hover:underline"
              >
                VIEW SHIPPING &amp; WIRE PROCESS <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {YARD_HUBS.map((yard) => {
                  const isActive = yard.id === activeYard.id;
                  return (
                    <button
                      key={yard.id}
                      type="button"
                      onClick={() => setActiveYardId(yard.id)}
                      className={`text-left p-5 border transition ${
                        isActive
                          ? "bg-[#DA291C]/10 border-[#DA291C] dark:bg-[#DA291C]/15"
                          : "bg-zinc-50 dark:bg-[#121215] border-zinc-200 dark:border-white/10 hover:border-[#DA291C]/50"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.18em]">
                        <span className="text-[#DA291C]">{yard.code}</span>
                        <span className="text-zinc-500 uppercase">{yard.region}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold tracking-[0.05em] uppercase mt-1">
                        {yard.name}
                      </h3>
                      <span className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 block">
                        {yard.leadTime}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 bg-zinc-50 dark:bg-[#121215] border border-zinc-200 dark:border-white/15 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-white/10 pb-4">
                    <div>
                      <span className="text-[10px] font-semibold tracking-[0.2em] text-[#DA291C] uppercase">
                        ACTIVE TERMINAL DOSSIER &bull; {activeYard.code}
                      </span>
                      <h3 className="font-display text-3xl font-bold tracking-[0.04em] uppercase mt-1">
                        {activeYard.name}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold tracking-[0.15em] uppercase bg-black text-white border border-white/15">
                      <Anchor className="w-3.5 h-3.5 text-[#DA291C]" />
                      {activeYard.leadTime}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {activeYard.focus}
                  </p>

                  <div className="p-4 bg-white dark:bg-black/50 border border-zinc-200 dark:border-white/10 flex items-start gap-3">
                    <Ship className="w-4 h-4 text-[#DA291C] shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <span className="block text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
                        PRIMARY VESSEL CORRIDOR
                      </span>
                      <strong className="mt-0.5 block text-zinc-900 dark:text-white">{activeYard.shippingLines}</strong>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                    {activeYard.capabilities.map((cap) => (
                      <li key={cap} className="flex items-center gap-2.5">
                        <FileCheck2 className="w-4 h-4 text-[#DA291C] shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openInquiryModal(`${activeYard.name} — Yard Stock Sheet & Export Inquiry`)}
                    className="px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition"
                  >
                    REQUEST {activeYard.code} STOCK SHEET
                  </button>
                  <a
                    href="#bay-inventory"
                    className="px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase border border-zinc-300 dark:border-white/25 hover:border-[#DA291C] transition"
                  >
                    BROWSE LIVE BAY UNITS
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Verified Yard Inventory */}
        <section id="bay-inventory" className="py-16 sm:py-20 border-b border-zinc-200 dark:border-white/10">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                  READY FOR PORT BOOKING
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.05em] uppercase mt-1">
                  LIVE YARD BAY UNITS
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5">
                <select
                  value={brandFilter}
                  onChange={(e) => setBrandFilter(e.target.value)}
                  aria-label="Filter stock bay by brand"
                  className="bg-white dark:bg-[#111113] border border-zinc-300 dark:border-white/15 px-3.5 py-2.5 text-xs tracking-wider outline-none focus:border-[#DA291C]"
                >
                  <option value="ALL">ALL BRANDS</option>
                  {BRANDS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name.toUpperCase()}
                    </option>
                  ))}
                </select>

                <select
                  value={gradeFilter}
                  onChange={(e) => setGradeFilter(e.target.value)}
                  aria-label="Filter stock bay by grade"
                  className="bg-white dark:bg-[#111113] border border-zinc-300 dark:border-white/15 px-3.5 py-2.5 text-xs tracking-wider outline-none focus:border-[#DA291C]"
                >
                  <option value="ALL">ALL GRADES</option>
                  <option value="5">GRADE 5A</option>
                  <option value="4.5">GRADE 4.5</option>
                  <option value="4">GRADE 4.0</option>
                </select>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Chassis, model, yard..."
                    aria-label="Search yard stock bay"
                    className="w-full sm:w-52 bg-white dark:bg-[#111113] border border-zinc-300 dark:border-white/15 pl-8 pr-3 py-2.5 text-xs tracking-wider outline-none focus:border-[#DA291C]"
                  />
                </div>
              </div>
            </div>

            {filteredStock.length === 0 ? (
              <div className="text-center py-14 px-5 border border-dashed border-zinc-300 dark:border-white/20">
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto">
                  No direct-bay showcase units match this filter. Open the maker showroom below to browse full CSV
                  inventory or send a custom dealer yard request.
                </p>
                <button
                  type="button"
                  onClick={() => openInquiryModal(`Dealer Stock Bay Search: ${brandFilter !== "ALL" ? brandFilter : search}`)}
                  className="mt-5 px-6 py-3 text-xs font-semibold tracking-[0.18em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition"
                >
                  REQUEST DIRECT YARD SOURCING
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredStock.map((v, i) => {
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

        {/* 24 Global Maker Stock Bays */}
        <section className="py-16 sm:py-20 bg-white dark:bg-[#0c0c0e] border-b border-zinc-200 dark:border-white/10">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                  DIRECT MAKER SHOWROOMS
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.05em] uppercase mt-1">
                  {BRANDS.length} VERIFIED BRAND STOCK BAYS
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter brands by origin">
                {ORIGINS.map((origin) => (
                  <button
                    key={origin}
                    type="button"
                    onClick={() => setOriginFilter(origin)}
                    className={`px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase border transition ${
                      originFilter === origin
                        ? "border-[#DA291C] bg-[#DA291C] text-white"
                        : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-300 hover:border-[#DA291C]"
                    }`}
                  >
                    {origin}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredBrands.map((b) => (
                <Link
                  key={b.id}
                  href={`/brands/${b.slug}`}
                  className="group p-5 bg-zinc-50 dark:bg-[#121215] border border-zinc-200 dark:border-white/10 hover:border-[#DA291C] transition flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[9px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
                      <Globe2 className="w-3 h-3 text-[#DA291C]" />
                      <span>{b.origin}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold tracking-[0.04em] uppercase mt-1 group-hover:text-[#DA291C] transition">
                      {b.name}
                    </h3>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      {b.count} verified units
                    </span>
                  </div>
                  <span className="w-9 h-9 rounded-full border border-zinc-300 dark:border-white/25 flex items-center justify-center group-hover:bg-[#DA291C] group-hover:border-[#DA291C] group-hover:text-white transition shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Dealer & Atelier Bottom CTA */}
        <section className="max-w-[1380px] mx-auto px-5 sm:px-6 pt-14">
          <div className="p-7 sm:p-10 bg-zinc-950 text-white border border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                <ShieldCheck className="w-4 h-4" />
                SHOWROOM &amp; DEALER PARTNER DESK
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.05em] uppercase">
                BULK CONTAINER SLOTS &amp; COLLECTOR ALLOCATIONS
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400">
                Reserve 3+ monthly units at wholesale dealer rate, or step up to our Grade 5A Nexora Atelier Editions.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openInquiryModal("Showroom Dealer Yard Allocation (3+ Units)")}
                className="px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition"
              >
                DEALER FLEET DESK
              </button>
              <Link
                href="/atelier"
                className="px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase border border-white/25 hover:border-[#DA291C] text-white transition inline-flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#DA291C]" />
                ATELIER EDITIONS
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
