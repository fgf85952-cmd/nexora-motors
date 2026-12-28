"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bookmark, Check, Search } from "lucide-react";
import { BRANDS } from "@/data/nexoraData";
import { getCarDetailHref } from "@/data/makerModelsData";
import { CarPhotoFrame } from "./CarPhotoFrame";
import { useApp } from "./AppContext";
import { EditorialHorizontalTrack } from "./EditorialHorizontalTrack";
import { getVehiclePriceCaption } from "@/lib/inventoryCsv";

const CATEGORIES = ["ALL", "JDM SPORTS", "LUXURY SEDANS", "SUV & 4X4"] as const;

export function InventorySection() {
  const { formatPrice, openVehicleModal, toggleGarage, isSavedInGarage, openInquiryModal, vehicles } = useApp();
  const [category, setCategory] = useState<string>("ALL");
  const [brand, setBrand] = useState<string>("ALL");
  const [grade, setGrade] = useState<string>("ALL");
  const [search, setSearch] = useState("");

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
              VERIFIED READY EXPORT STOCK
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.06em] uppercase mt-1">
              JAPANESE STOCK &amp; RANGE
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Every stock unit includes original Japanese Export Certificate, JEVIC odometer verification, and 180-point yard inspection report.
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
              <option value="ALL">ALL {BRANDS.length} BRANDS</option>
              {BRANDS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name.toUpperCase()}
                </option>
              ))}
            </select>

            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              aria-label="Filter by inspection grade"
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
              No ready-yard stock matches your filter. Request a custom stock allocation directly from our Yokohama export desk.
            </p>
            <button
              type="button"
              onClick={() => openInquiryModal(brand !== "ALL" ? `${brand} — Ready Export Stock` : "")}
              className="mt-5 px-6 py-3 text-xs font-semibold tracking-[0.18em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition"
            >
              START CUSTOM STOCK ORDER
            </button>
          </div>
        ) : (
          <EditorialHorizontalTrack
            label={`SHOWING ${filtered.length} VERIFIED UNITS • DRAG OR SWIPE →`}
            ariaLabel="Japanese stock inventory"
          >
              {filtered.map((v, i) => {
                const saved = isSavedInGarage(v.id);
                const carHref = getCarDetailHref(v);
                return (
                  <motion.article
                    key={v.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(i, 4) * 0.05 }}
                    className="group w-[84vw] sm:w-[340px] md:w-[375px] lg:w-[400px] shrink-0 snap-start bg-white dark:bg-[#111113] border border-zinc-200 dark:border-white/15 flex flex-col hover:border-[#DA291C]/60 transition-all"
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
          </EditorialHorizontalTrack>
        )}
      </div>
    </section>
  );
}
