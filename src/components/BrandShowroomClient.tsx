"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ChevronRight,
  Eye,
  MessageSquare,
  Search,
  SlidersHorizontal
} from "lucide-react";
import { BRANDS } from "@/data/nexoraData";
import { getCarsForSelectedModel, MAKER_MODELS, type MakerModelEntry } from "@/data/makerModelsData";
import { BrandEmblem } from "./BrandCrest";
import { useApp } from "./AppContext";
import { Footer } from "./Footer";
import { VehicleModal } from "./VehicleModal";
import { AuthAndPortal } from "./AuthAndPortal";

type SortMode = "newest" | "price-asc" | "price-desc" | "mileage-asc";

export function BrandShowroomClient({ slug }: { slug: string }) {
  const router = useRouter();
  const {
    currency,
    setCurrency,
    formatPrice,
    openInquiryModal,
    openVehicleModal,
    toggleGarage,
    isSavedInGarage,
    vehicles
  } = useApp();

  const activeBrand = BRANDS.find((b) => b.slug === slug) || BRANDS[0];
  const brandModels: MakerModelEntry[] = useMemo(
    () =>
      MAKER_MODELS[activeBrand.id] || [
        {
          name: `${activeBrand.name.toUpperCase()} SERIES`,
          lotsCount: "120",
          bodyType: "LUXURY SEDANS",
          chassisPrefix: "RHD-JP",
          engineSample: "Japan Domestic Powertrain",
          transmissionSample: "Automatic / Manual",
          driveSample: "2WD / 4WD",
          baseFobUsd: 24500,
          image: "/images/car-crown.jpg"
        }
      ],
    [activeBrand.id, activeBrand.name]
  );

  // Reset selected model when brand slug changes
  const [selectedModelName, setSelectedModelName] = useState<string | null>(null);
  const [modelSearch, setModelSearch] = useState("");
  const [letterFilter, setLetterFilter] = useState<string>("ALL");
  const [bodyFilter, setBodyFilter] = useState<string>("ALL");
  const [gradeFilter, setGradeFilter] = useState<string>("ALL");
  const [sortMode, setSortMode] = useState<SortMode>("newest");
  const resultsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setSelectedModelName(null);
    setModelSearch("");
    setLetterFilter("ALL");
    setBodyFilter("ALL");
    setGradeFilter("ALL");
  }, [slug]);

  const letters = useMemo(() => {
    const set = new Set<string>();
    brandModels.forEach((m) => {
      const ch = m.name.trim()[0]?.toUpperCase();
      if (ch) set.add(ch);
    });
    return ["ALL", ...Array.from(set).sort()];
  }, [brandModels]);

  const filteredModels = useMemo(() => {
    const q = modelSearch.trim().toLowerCase();
    return brandModels.filter((m) => {
      const searchOk = !q || m.name.toLowerCase().includes(q) || m.chassisPrefix.toLowerCase().includes(q);
      const letterOk = letterFilter === "ALL" || m.name.toUpperCase().startsWith(letterFilter);
      const bodyOk = bodyFilter === "ALL" || m.bodyType === bodyFilter;
      return searchOk && letterOk && bodyOk;
    });
  }, [brandModels, modelSearch, letterFilter, bodyFilter]);

  const selectedModel = useMemo(
    () => brandModels.find((m) => m.name === selectedModelName) || null,
    [brandModels, selectedModelName]
  );

  const selectedModelCars = useMemo(() => {
    if (!selectedModel) return [];
    const list = getCarsForSelectedModel(activeBrand.name, selectedModel, vehicles).filter((car) => {
      if (gradeFilter !== "ALL" && car.grade !== gradeFilter) return false;
      return true;
    });
    return [...list].sort((a, b) => {
      if (sortMode === "price-asc") return a.fobUsd - b.fobUsd;
      if (sortMode === "price-desc") return b.fobUsd - a.fobUsd;
      if (sortMode === "mileage-asc") return a.mileageKm - b.mileageKm;
      return b.year - a.year;
    });
  }, [selectedModel, activeBrand.name, vehicles, gradeFilter, sortMode]);

  const handleSelectModel = (modelName: string) => {
    setSelectedModelName(modelName);
    setGradeFilter("ALL");
    window.setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#050505] dark:text-white overflow-x-hidden">
      {/* Sticky Maker Navigation Header */}
      <header className="fixed top-0 inset-x-0 z-50 h-16 px-4 sm:px-8 flex items-center justify-between gap-2 sm:gap-4 bg-black/90 backdrop-blur-md text-white border-b border-white/10">
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span className="flex flex-col gap-1 w-4">
              <span className="h-[1.5px] bg-white w-full" />
              <span className="h-[1.5px] bg-white w-full" />
              <span className="h-[1.5px] bg-white w-full" />
            </span>
            <span className="leading-tight">
              <strong className="block text-[11px] font-bold tracking-[0.12em]">NEXORA</strong>
              <small className="block text-[8px] sm:text-[9px] tracking-[0.12em] opacity-85">YOKOHAMA</small>
            </span>
          </Link>
          <span className="hidden sm:block w-px h-6 bg-white/30" />
          <div className="hidden sm:block leading-tight min-w-0">
            <strong className="block text-[11px] font-bold tracking-[0.14em] uppercase truncate">
              {activeBrand.name}
            </strong>
            <small className="block text-[9px] tracking-[0.14em] opacity-80">
              {activeBrand.count === "AUCTION LOTS" ? "DIRECT AUCTIONS" : `${activeBrand.count} AUCTION LOTS`}
            </small>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <select
            value={activeBrand.slug}
            onChange={(e) => router.push(`/brands/${e.target.value}`)}
            aria-label="Switch Brand"
            className="bg-zinc-900 border border-white/25 px-2 sm:px-2.5 py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-wider text-white outline-none max-w-[125px] sm:max-w-none"
          >
            {BRANDS.map((b) => (
              <option key={b.id} value={b.slug} className="bg-zinc-900">
                {b.name.toUpperCase()}
              </option>
            ))}
          </select>

          <div className="hidden sm:inline-flex border border-white/25">
            {(["USD", "PKR", "JPY"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                className={`px-2 py-1 text-[10px] font-semibold tracking-wider ${
                  currency === c ? "bg-white text-black" : "text-white/80"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <Link href="/#brands" className="hidden md:inline text-[10px] font-semibold tracking-[0.14em] uppercase">
            ALL BRANDS
          </Link>
          <button
            type="button"
            onClick={() =>
              openInquiryModal(
                selectedModel ? `${activeBrand.name} ${selectedModel.name}` : `${activeBrand.name} — Live Japan Auction`
              )
            }
            className="px-3 py-1.5 bg-[#DA291C] hover:bg-[#b82015] text-[10px] font-semibold tracking-[0.14em] uppercase transition whitespace-nowrap"
          >
            REQUEST CAR
          </button>
        </div>
      </header>

      {/* Maker Intro Banner */}
      <section className="pt-20 sm:pt-24 pb-8 bg-gradient-to-b from-white via-[#f5f5f7] to-[#e4e5e9] dark:from-[#0c0c0e] dark:via-[#09090b] dark:to-[#050505] border-b border-zinc-200 dark:border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white border border-black/10 shadow-md flex items-center justify-center p-2.5 shrink-0">
              <BrandEmblem id={activeBrand.id} className="w-full h-full" />
            </div>
            <div>
              <span className="text-[10px] font-bold tracking-[0.22em] text-[#DA291C] uppercase block">
                {activeBrand.origin} &bull; STEP 1: CHOOSE MODEL
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[0.04em] mt-0.5">
                {activeBrand.name.toUpperCase()} MODEL LINEUP
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-2xl">
                Select any {activeBrand.name} model card below to view all available Japan auction &amp; Yokohama yard
                vehicles for that model.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="px-4 py-2.5 bg-white dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 text-xs">
              <span className="text-[9px] tracking-[0.16em] text-zinc-500 uppercase block">MODELS AVAILABLE</span>
              <strong className="font-display text-lg uppercase">{brandModels.length} MODELS</strong>
            </div>
            <div className="px-4 py-2.5 bg-white dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 text-xs">
              <span className="text-[9px] tracking-[0.16em] text-zinc-500 uppercase block">TOTAL AUCTION LOTS</span>
              <strong className="font-display text-lg uppercase text-[#DA291C]">
                {activeBrand.count === "AUCTION LOTS" ? "LIVE LOTS" : activeBrand.count}
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* Main Workspace */}
      <main id="main-content" className="max-w-[1380px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
        {/* STEP 1: MAKER MODEL LINEUP SELECTOR (SBT Japan Style) */}
        <section id="maker-models" className="space-y-5">
          {/* Search + Category Filter + Alphabet Bar */}
          <div className="bg-white dark:bg-[#0B0B0B] border border-zinc-200 dark:border-white/10 p-4 sm:p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={modelSearch}
                  onChange={(e) => setModelSearch(e.target.value)}
                  placeholder={`Search ${activeBrand.name} models (e.g. ${brandModels[0]?.name || "Model"}, chassis...)`}
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 focus:outline-none focus:border-[#DA291C]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(["ALL", "JDM SPORTS", "LUXURY SEDANS", "SUV & 4X4"] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setBodyFilter(cat)}
                    className={`px-3 py-2 text-[10px] font-bold tracking-[0.14em] uppercase border transition ${
                      bodyFilter === cat
                        ? "bg-[#DA291C] text-white border-[#DA291C]"
                        : "bg-zinc-50 dark:bg-black/40 border-zinc-200 dark:border-white/10 hover:border-[#DA291C]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* A-Z Alphabet Index Bar matching SBT Maker Lineup */}
            <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-zinc-200 dark:border-white/10">
              <span className="text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase mr-1.5">
                A–Z INDEX:
              </span>
              {letters.map((ltr) => (
                <button
                  key={ltr}
                  type="button"
                  onClick={() => setLetterFilter(ltr)}
                  className={`min-w-[28px] h-7 px-2 text-[10px] font-bold uppercase border transition ${
                    letterFilter === ltr
                      ? "bg-[#DA291C] text-white border-[#DA291C]"
                      : "border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:border-[#DA291C] hover:text-[#DA291C]"
                  }`}
                >
                  {ltr}
                </button>
              ))}
            </div>
          </div>

          {/* Model Cards Directory Grid */}
          {filteredModels.length === 0 ? (
            <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-8 text-center space-y-3">
              <p className="font-display text-2xl uppercase">NO MATCHING {activeBrand.name} MODELS</p>
              <button
                type="button"
                onClick={() => {
                  setModelSearch("");
                  setLetterFilter("ALL");
                  setBodyFilter("ALL");
                }}
                className="px-5 py-2.5 bg-[#DA291C] text-white text-[10px] font-bold tracking-[0.16em] uppercase"
              >
                RESET MODEL FILTERS
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
              {filteredModels.map((model) => {
                const isSelected = selectedModelName === model.name;
                return (
                  <button
                    key={model.name}
                    type="button"
                    onClick={() => handleSelectModel(model.name)}
                    className={`group text-left border transition overflow-hidden flex flex-col bg-white dark:bg-[#0B0B0B] ${
                      isSelected
                        ? "border-[#DA291C] ring-2 ring-[#DA291C]/30 shadow-lg"
                        : "border-zinc-200 dark:border-white/10 hover:border-[#DA291C]"
                    }`}
                  >
                    <div className="relative h-24 sm:h-28 bg-zinc-900 overflow-hidden">
                      <img
                        src={model.image}
                        alt={`${activeBrand.name} ${model.name}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 right-2 px-2 py-0.5 bg-black/80 text-white text-[9px] font-mono font-bold">
                        ({model.lotsCount})
                      </span>
                    </div>
                    <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between gap-2">
                      <div>
                        <span className="text-[9px] font-bold tracking-[0.16em] text-[#DA291C] uppercase block">
                          {activeBrand.name}
                        </span>
                        <strong className="font-display text-base sm:text-lg font-semibold uppercase tracking-wide block leading-tight mt-0.5">
                          {model.name}
                        </strong>
                        <span className="text-[10px] text-zinc-500 block mt-0.5">{model.chassisPrefix}</span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-zinc-200/80 dark:border-white/10 text-[10px] font-semibold">
                        <span className="text-zinc-600 dark:text-zinc-400">From {formatPrice(model.baseFobUsd * 0.74)}</span>
                        <span className="inline-flex items-center gap-0.5 text-[#DA291C] uppercase tracking-wider">
                          CARS <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* STEP 2: SELECTED MODEL INVENTORY (ALL CARS FOR CHOSEN MODEL) */}
        <section ref={resultsRef} id="selected-model-inventory" className="scroll-mt-24 space-y-6">
          {selectedModel ? (
            <>
              <div className="bg-white dark:bg-[#0B0B0B] border border-[#DA291C]/40 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setSelectedModelName(null)}
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] uppercase text-[#DA291C] hover:underline"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    ALL {activeBrand.name.toUpperCase()} MODELS
                  </button>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide">
                      {activeBrand.name.toUpperCase()} {selectedModel.name}
                    </h2>
                    <span className="px-2.5 py-1 bg-[#DA291C] text-white text-[10px] font-bold tracking-[0.16em] uppercase">
                      {selectedModelCars.length} VEHICLES FOUND
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                    Showing all inspected {activeBrand.name} {selectedModel.name} lots ({selectedModel.lotsCount} live
                    total pool across USS / TAA / HAA Japan).
                  </p>
                </div>

                {/* Grade Filter & Sort Bar */}
                <div className="flex flex-wrap items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#DA291C] hidden sm:block" />
                  {(["ALL", "5", "4.5", "4"] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGradeFilter(g)}
                      className={`px-3 py-2 text-[10px] font-bold tracking-[0.14em] uppercase border transition ${
                        gradeFilter === g
                          ? "bg-[#DA291C] text-white border-[#DA291C]"
                          : "border-zinc-300 dark:border-white/15 hover:border-[#DA291C]"
                      }`}
                    >
                      {g === "ALL" ? "ALL GRADES" : `GRADE ${g}`}
                    </button>
                  ))}

                  <select
                    aria-label="Sort vehicles"
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as SortMode)}
                    className="px-3 py-2 text-[10px] font-bold tracking-[0.12em] uppercase bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/15"
                  >
                    <option value="newest">SORT: NEWEST YEAR</option>
                    <option value="price-asc">SORT: PRICE LOW–HIGH</option>
                    <option value="price-desc">SORT: PRICE HIGH–LOW</option>
                    <option value="mileage-asc">SORT: LOWEST MILEAGE</option>
                  </select>
                </div>
              </div>

              {/* Matching Cars Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {selectedModelCars.map((car) => {
                  const saved = isSavedInGarage(car.id);
                  return (
                    <article
                      key={car.id}
                      className="bg-white dark:bg-[#0E0E10] border border-zinc-200 dark:border-white/15 flex flex-col overflow-hidden group"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                        <img
                          src={car.image}
                          alt={`${car.year} ${car.title}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 bg-black/85 text-white px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] border-l-2 border-[#DA291C]">
                          GRADE {car.grade}
                          {car.exteriorGrade}
                        </span>
                        <span className="absolute bottom-3 right-3 bg-black/80 px-2 py-0.5 text-[9px] tracking-[0.14em] text-zinc-200">
                          {car.auctionHouse} &bull; {car.lotNumber}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleGarage(car.id)}
                          aria-label={saved ? `Remove ${car.title} from garage` : `Save ${car.title} to garage`}
                          className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center border transition ${
                            saved
                              ? "bg-[#DA291C] border-[#DA291C] text-white"
                              : "bg-black/70 border-white/25 text-white hover:border-[#DA291C]"
                          }`}
                        >
                          <Bookmark className="w-4 h-4 fill-current" />
                        </button>
                      </div>

                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold tracking-[0.16em] text-[#DA291C] uppercase">
                            {car.status} &bull; {car.chassis}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl font-semibold uppercase mt-1 leading-tight">
                          {car.year} {car.title}
                        </h3>

                        <div className="grid grid-cols-3 gap-2 my-4 py-3 border-y border-zinc-200 dark:border-white/10 text-xs">
                          <div>
                            <span className="block text-[9px] text-zinc-500">MILEAGE</span>
                            <strong>{car.mileageKm.toLocaleString()} KM</strong>
                          </div>
                          <div>
                            <span className="block text-[9px] text-zinc-500">ENGINE</span>
                            <strong className="truncate block">{car.engine.split(" ").slice(0, 2).join(" ")}</strong>
                          </div>
                          <div>
                            <span className="block text-[9px] text-zinc-500">TRANS</span>
                            <strong className="truncate block">{car.transmission.split(" ")[0]}</strong>
                          </div>
                        </div>

                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <span className="font-display text-2xl font-bold text-[#DA291C]">
                              {formatPrice(car.fobUsd)}
                            </span>
                            <span className="block text-[9px] text-zinc-500">EST. FOB YOKOHAMA</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openVehicleModal(car)}
                              className="inline-flex items-center gap-1.5 px-3 py-2 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.14em] uppercase hover:border-[#DA291C] transition"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              SPEC SHEET
                            </button>
                            <button
                              type="button"
                              onClick={() => openInquiryModal(`${car.year} ${car.title} (${car.lotNumber})`)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#DA291C] hover:bg-[#b82015] text-white text-[10px] font-bold tracking-[0.14em] uppercase transition"
                            >
                              BID
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="border border-dashed border-zinc-300 dark:border-white/20 bg-white dark:bg-[#0B0B0B] p-8 sm:p-10 text-center space-y-4">
              <span className="text-[10px] font-bold tracking-[0.22em] text-[#DA291C] uppercase block">
                STEP 2 &mdash; VIEW MODEL INVENTORY
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-wide">
                CLICK ANY {activeBrand.name.toUpperCase()} MODEL CARD ABOVE
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
                Picking a model above immediately displays all available auction units, verified grades, mileage,
                translated auction sheets, and FOB pricing for that exact {activeBrand.name} model.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {brandModels.slice(0, 5).map((m) => (
                  <button
                    key={m.name}
                    type="button"
                    onClick={() => handleSelectModel(m.name)}
                    className="px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-black text-[10px] font-bold tracking-[0.16em] uppercase hover:bg-[#DA291C] dark:hover:bg-[#DA291C] dark:hover:text-white transition"
                  >
                    {m.name} ({m.lotsCount})
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* All 24 Brands Switcher */}
        <section className="pt-8 border-t border-zinc-200 dark:border-white/10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                EXPLORE OTHER MAKERS
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.06em] uppercase mt-1">
                ALL 24 JAPAN &amp; IMPORT BRANDS
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openInquiryModal(`${activeBrand.name} — Custom Sourcing`)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#DA291C] text-white text-[10px] font-bold tracking-[0.18em] uppercase"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              CUSTOM AUCTION REQUEST
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
            {BRANDS.map((b) => (
              <Link
                key={b.id}
                href={`/brands/${b.slug}`}
                className={`flex items-center gap-2.5 sm:gap-3 p-3 sm:p-3.5 bg-white dark:bg-[#0B0B0B] border transition hover:-translate-y-0.5 ${
                  b.id === activeBrand.id ? "border-[#DA291C]" : "border-zinc-200 dark:border-white/10 hover:border-[#DA291C]"
                }`}
              >
                <BrandEmblem id={b.id} className="w-9 h-6 sm:w-11 sm:h-7 shrink-0" />
                <div className="min-w-0">
                  <strong className="block text-xs sm:text-sm uppercase truncate">{b.name}</strong>
                  <small className="text-[11px] text-zinc-500">{b.count === "AUCTION LOTS" ? "LIVE" : b.count}</small>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <VehicleModal />
      <AuthAndPortal />
    </div>
  );
}
