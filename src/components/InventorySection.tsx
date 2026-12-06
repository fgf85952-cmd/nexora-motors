"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Bookmark, Check, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { BRANDS } from "@/data/nexoraData";
import { useApp } from "./AppContext";

const CATEGORIES = ["ALL", "JDM SPORTS", "LUXURY SEDANS", "SUV & 4X4"] as const;

export function InventorySection() {
  const { formatPrice, openVehicleModal, toggleGarage, isSavedInGarage, openInquiryModal, vehicles } = useApp();
  const [category, setCategory] = useState<string>("ALL");
  const [brand, setBrand] = useState<string>("ALL");
  const [grade, setGrade] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vehicles.filter((v) => {
      const catOk = category === "ALL" || v.category === category;
      const brandOk = brand === "ALL" || v.brand.toLowerCase() === brand.toLowerCase();
      const gradeOk = grade === "ALL" || v.grade === grade;
      const searchOk =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.chassis.toLowerCase().includes(q) ||
        v.brand.toLowerCase().includes(q) ||
        v.auctionHouse.toLowerCase().includes(q);
      return catOk && brandOk && gradeOk && searchOk;
    });
  }, [vehicles, category, brand, grade, search]);

  return (
    <section
      id="collection"
      className="py-16 sm:py-24 bg-zinc-50 text-zinc-900 dark:bg-black dark:text-white transition-colors"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
          <div>
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
              VERIFIED AUCTION GRADE INVENTORY
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.06em] uppercase mt-1">
              JAPANESE STOCK &amp; RANGE
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Every unit includes original Japanese Export Certificate, JEVIC odometer verification, and translated USS/TAA auction sheet.
          </p>
        </div>

        {/* Mobile-First Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 py-4 border-y border-zinc-200 dark:border-white/15 mb-8 sm:mb-10">
          <div className="flex flex-wrap gap-1.5 sm:gap-2" role="tablist" aria-label="Vehicle Categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 sm:px-4 py-2 sm:py-2.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase border transition ${
                  category === cat
                    ? "border-[#DA291C] bg-[#DA291C]/10 text-[#DA291C] dark:text-white"
                    : "border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                {cat === "ALL" ? "ALL STOCK" : cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              aria-label="Filter by brand"
              className="w-full sm:w-auto bg-white dark:bg-[#111113] border border-zinc-300 dark:border-white/15 px-3.5 py-2.5 text-xs tracking-wider outline-none focus:border-[#DA291C]"
            >
              <option value="ALL">ALL 24 BRANDS</option>
              {BRANDS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name.toUpperCase()}
                </option>
              ))}
            </select>

            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              aria-label="Filter by auction grade"
              className="w-full sm:w-auto bg-white dark:bg-[#111113] border border-zinc-300 dark:border-white/15 px-3.5 py-2.5 text-xs tracking-wider outline-none focus:border-[#DA291C]"
            >
              <option value="ALL">ALL GRADES</option>
              <option value="5">GRADE 5A</option>
              <option value="4.5">GRADE 4.5</option>
              <option value="4">GRADE 4.0</option>
            </select>

            <div className="relative w-full sm:w-auto">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Model or chassis..."
                aria-label="Search inventory"
                className="w-full sm:w-48 bg-white dark:bg-[#111113] border border-zinc-300 dark:border-white/15 pl-8 pr-3 py-2.5 text-xs tracking-wider outline-none focus:border-[#DA291C]"
              />
            </div>
          </div>
        </div>

        {/* Cards Grid — Horizontal Scrollable Carousel Strip */}
        {filtered.length === 0 ? (
          <div className="text-center py-14 px-4 border border-dashed border-zinc-300 dark:border-white/20">
            <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-lg mx-auto">
              No ready-yard stock matches your filter. Request a live auction bid directly from our Yokohama buyers.
            </p>
            <button
              type="button"
              onClick={() => openInquiryModal(brand !== "ALL" ? `${brand} — Live Japan Auction` : "")}
              className="mt-5 px-6 py-3 text-xs font-semibold tracking-[0.18em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition"
            >
              START CUSTOM AUCTION ORDER
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-zinc-500 dark:text-zinc-400">
                SHOWING {filtered.length} VERIFIED UNITS &bull; SWIPE OR SCROLL &rarr;
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollTrack(-1)}
                  aria-label="Scroll inventory left"
                  className="w-9 h-9 border border-zinc-300 dark:border-white/20 bg-white dark:bg-[#111113] flex items-center justify-center hover:border-[#DA291C] hover:text-[#DA291C] transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(1)}
                  aria-label="Scroll inventory right"
                  className="w-9 h-9 border border-zinc-300 dark:border-white/20 bg-white dark:bg-[#111113] flex items-center justify-center hover:border-[#DA291C] hover:text-[#DA291C] transition"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={trackRef}
              className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-5 [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-zinc-200 dark:[&::-webkit-scrollbar-track]:bg-white/10 [&::-webkit-scrollbar-thumb]:bg-[#DA291C]/80"
            >
              {filtered.map((v, i) => {
                const saved = isSavedInGarage(v.id);
                return (
                  <motion.article
                    key={v.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(i, 4) * 0.05 }}
                    className="group w-[84vw] sm:w-[340px] md:w-[375px] lg:w-[400px] shrink-0 snap-start bg-white dark:bg-[#111113] border border-zinc-200 dark:border-white/15 flex flex-col hover:border-[#DA291C]/60 transition-all"
                  >
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                    <img
                      src={v.image}
                      alt={`${v.year} ${v.title}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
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
                    <h3 className="font-display text-2xl font-semibold tracking-[0.04em] uppercase mt-1">
                      {v.year} {v.title}
                    </h3>

                    <div className="grid grid-cols-3 gap-2 my-4 py-3 border-y border-zinc-200 dark:border-white/10 text-xs">
                      <div>
                        <span className="block text-[9px] tracking-[0.14em] text-zinc-500">MILEAGE</span>
                        <strong className="mt-0.5 block">{v.mileageKm.toLocaleString()} KM</strong>
                      </div>
                      <div>
                        <span className="block text-[9px] tracking-[0.14em] text-zinc-500">CHASSIS</span>
                        <strong className="mt-0.5 block">{v.chassis.split("•")[0].trim()}</strong>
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
                          {formatPrice(v.fobUsd)}
                        </span>
                        <span className="block text-[9px] tracking-[0.14em] text-zinc-500">FOB YOKOHAMA</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => openVehicleModal(v)}
                        className="group/btn inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase"
                      >
                        <span>DETAILS</span>
                        <span className="w-8 h-8 rounded-full border border-zinc-400 dark:border-white/35 flex items-center justify-center group-hover/btn:bg-[#DA291C] group-hover/btn:border-[#DA291C] group-hover/btn:text-white transition">
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
