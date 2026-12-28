"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ChevronDown,
  ChevronRight,
  Eye,
  MessageSquare,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  SlidersHorizontal
} from "lucide-react";
import { BRANDS } from "@/data/nexoraData";
import {
  type BodyStyleTag,
  ensureCsvCatalogLoaded,
  getCarDetailHref,
  getCarsForSelectedModel,
  isCsvCatalogAsyncBrand,
  isCsvCatalogLoaded,
  MAKER_MODELS,
  type MakerModelEntry,
  modelImageKey
} from "@/data/makerModelsData";
import { BrandEmblem, NexoraCrest } from "./BrandCrest";
import { CarPhotoFrame } from "./CarPhotoFrame";
import { useApp } from "./AppContext";
import { Footer } from "./Footer";
import { VehicleModal } from "./VehicleModal";
import { AuthAndPortal } from "./AuthAndPortal";

type SortMode = "newest" | "price-asc" | "price-desc" | "mileage-asc";
const CAR_PAGE_SIZE = 18;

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
    vehicles,
    modelImages
  } = useApp();

  const activeBrand = BRANDS.find((b) => b.slug === slug) || BRANDS[0];
  const brandModels: MakerModelEntry[] = useMemo(() => {
    const raw: MakerModelEntry[] = MAKER_MODELS[activeBrand.id] || [
      {
        name: `${activeBrand.name.toUpperCase()} SERIES`,
        lotsCount: "120",
        bodyType: "LUXURY SEDANS",
        bodyStyle: "Sedan",
        chassisPrefix: "RHD-JP",
        engineSample: "Japan Domestic Powertrain",
        transmissionSample: "Automatic / Manual",
        driveSample: "2WD / 4WD",
        baseFobUsd: 24500,
        image: ""
      }
    ];
    return raw.map((m) => ({
      ...m,
      image: modelImages[modelImageKey(activeBrand.id, m.name)] || m.image
    }));
  }, [activeBrand.id, activeBrand.name, modelImages]);

  // 7-slice fan-out deck populated from brand models
  const fanDeck = useMemo(
    () => Array.from({ length: 7 }, (_, i) => brandModels[i % brandModels.length]),
    [brandModels]
  );

  const [fanIndex, setFanIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [selectedModelName, setSelectedModelName] = useState<string | null>(null);
  const [modelSearch, setModelSearch] = useState("");
  const [letterFilter, setLetterFilter] = useState<string>("ALL");
  const [bodyFilter, setBodyFilter] = useState<string>("ALL");
  const [styleFilter, setStyleFilter] = useState<string>("ALL");
  const [gradeFilter, setGradeFilter] = useState<string>("ALL");
  const [sortMode, setSortMode] = useState<SortMode>("newest");
  const [carPage, setCarPage] = useState(1);
  const [csvRev, setCsvRev] = useState(0);
  const [csvLoading, setCsvLoading] = useState(
    () => isCsvCatalogAsyncBrand(activeBrand.id) && !isCsvCatalogLoaded(activeBrand.id)
  );
  const resultsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isCsvCatalogAsyncBrand(activeBrand.id) || isCsvCatalogLoaded(activeBrand.id)) {
      setCsvLoading(false);
      return;
    }
    let cancelled = false;
    setCsvLoading(true);
    ensureCsvCatalogLoaded(activeBrand.id).finally(() => {
      if (!cancelled) {
        setCsvLoading(false);
        setCsvRev((r) => r + 1);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeBrand.id]);

  useEffect(() => {
    setFanIndex(0);
    setSelectedModelName(null);
    setModelSearch("");
    setLetterFilter("ALL");
    setBodyFilter("ALL");
    setStyleFilter("ALL");
    setGradeFilter("ALL");
    setCarPage(1);
  }, [slug]);

  useEffect(() => {
    if (!playing || fanDeck.length === 0) return;
    const timer = window.setInterval(() => {
      setFanIndex((prev) => (prev + 1) % fanDeck.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [playing, fanDeck.length]);

  const fanCurrent = fanDeck[fanIndex % fanDeck.length];
  const offsets = [-3, -2, -1, 0, 1, 2, 3];

  const letters = useMemo(() => {
    const set = new Set<string>();
    brandModels.forEach((m) => {
      const ch = m.name.trim()[0]?.toUpperCase();
      if (ch) set.add(ch);
    });
    return ["ALL", ...Array.from(set).sort()];
  }, [brandModels]);

  const availableStyles = useMemo(() => {
    const set = new Set<BodyStyleTag>();
    brandModels.forEach((m) => set.add(m.bodyStyle));
    return ["ALL", ...Array.from(set)];
  }, [brandModels]);

  const filteredModels = useMemo(() => {
    const q = modelSearch.trim().toLowerCase();
    return brandModels.filter((m) => {
      const searchOk = !q || m.name.toLowerCase().includes(q) || m.chassisPrefix.toLowerCase().includes(q);
      const letterOk = letterFilter === "ALL" || m.name.toUpperCase().startsWith(letterFilter);
      const bodyOk = bodyFilter === "ALL" || m.bodyType === bodyFilter;
      const styleOk = styleFilter === "ALL" || m.bodyStyle === styleFilter;
      return searchOk && letterOk && bodyOk && styleOk;
    });
  }, [brandModels, modelSearch, letterFilter, bodyFilter, styleFilter]);

  const selectedModel = useMemo(
    () => brandModels.find((m) => m.name === selectedModelName) || null,
    [brandModels, selectedModelName]
  );

  const selectedModelCars = useMemo(() => {
    if (!selectedModel) return [];
    const list = getCarsForSelectedModel(
      activeBrand.name,
      selectedModel,
      vehicles,
      selectedModel.image,
      modelImages
    ).filter((car) => {
      if (gradeFilter !== "ALL" && car.grade !== gradeFilter) return false;
      return true;
    });
    return [...list].sort((a, b) => {
      if (sortMode === "price-asc") return (a.fobUsd || 999999) - (b.fobUsd || 999999);
      if (sortMode === "price-desc") return b.fobUsd - a.fobUsd;
      if (sortMode === "mileage-asc") return a.mileageKm - b.mileageKm;
      return b.year - a.year;
    });
  }, [selectedModel, activeBrand.name, vehicles, modelImages, gradeFilter, sortMode, csvRev]);

  const totalCarPages = Math.max(1, Math.ceil(selectedModelCars.length / CAR_PAGE_SIZE));
  const safeCarPage = Math.min(carPage, totalCarPages);
  const pagedModelCars = useMemo(
    () => selectedModelCars.slice((safeCarPage - 1) * CAR_PAGE_SIZE, safeCarPage * CAR_PAGE_SIZE),
    [selectedModelCars, safeCarPage]
  );

  const handleSelectModel = (modelName: string) => {
    setSelectedModelName(modelName);
    setGradeFilter("ALL");
    setCarPage(1);
    window.setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Translucent Ferrari-Style Floating Header */}
      <header className="fixed top-0 inset-x-0 z-50 h-16 px-4 sm:px-8 flex items-center justify-between gap-2 sm:gap-4 bg-gradient-to-b from-zinc-800/85 to-zinc-700/20 backdrop-blur-md text-white">
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span className="flex flex-col gap-1 w-4">
              <span className="h-[1.5px] bg-white w-full" />
              <span className="h-[1.5px] bg-white w-full" />
              <span className="h-[1.5px] bg-white w-full" />
            </span>
            <NexoraCrest className="w-9 h-6 shrink-0" />
            <span className="leading-tight">
              <strong className="block text-[11px] font-bold tracking-[0.12em]">NEXORA</strong>
              <small className="block text-[8px] sm:text-[9px] tracking-[0.12em] opacity-85">YOKOHAMA</small>
            </span>
          </Link>
          <span className="hidden sm:block w-px h-6 bg-white/35" />
          <div className="hidden sm:block leading-tight min-w-0">
            <strong className="block text-[11px] font-bold tracking-[0.14em] uppercase truncate">
              {activeBrand.name}
            </strong>
            <small className="block text-[9px] tracking-[0.14em] opacity-85">
              {activeBrand.count === "READY STOCK" || activeBrand.count === "AUCTION LOTS"
                ? "DIRECT EXPORT INVENTORY"
                : `${activeBrand.count} STOCK UNITS`}
            </small>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <select
            value={activeBrand.slug}
            onChange={(e) => router.push(`/brands/${e.target.value}`)}
            aria-label="Switch Brand"
            className="bg-black/45 border border-white/30 px-2 sm:px-2.5 py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-wider text-white outline-none max-w-[120px] sm:max-w-none"
          >
            {BRANDS.map((b) => (
              <option key={b.id} value={b.slug} className="bg-zinc-900">
                {b.name.toUpperCase()}
              </option>
            ))}
          </select>

          <div className="hidden sm:inline-flex border border-white/30">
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
                selectedModel ? `${activeBrand.name} ${selectedModel.name}` : `${activeBrand.name} — Ready Export Stock`
              )
            }
            className="px-3 py-1.5 bg-[#DA291C] hover:bg-[#b82015] text-[10px] font-semibold tracking-[0.14em] uppercase transition whitespace-nowrap"
          >
            REQUEST CAR
          </button>
        </div>
      </header>

      {/* FERRARI "THE GREATEST HITS" INSPIRED WHITE-TO-BLACK DISSOLVE FAN-OUT STAGE */}
      <section
        aria-label={`${activeBrand.name} Greatest Hits Showcase`}
        className="relative min-h-[100svh] pt-20 pb-16 sm:pt-24 sm:pb-20 px-4 flex flex-col items-center justify-between overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f6f6f8_42%,#d8dadf_55%,#92959d_66%,#484a50_76%,#1e1f23_86%,#0a0a0c_94%,#000000_100%)]"
      >
        {/* Top Centered Emblem Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-white border border-black/10 shadow-md text-[9px] sm:text-[10px] font-bold tracking-[0.18em] text-zinc-900">
          <BrandEmblem id={activeBrand.id} className="w-7 h-4 sm:w-8 sm:h-5" />
          <span>
            {activeBrand.name.toUpperCase()} &bull;{" "}
            {activeBrand.count === "READY STOCK" || activeBrand.count === "AUCTION LOTS"
              ? activeBrand.origin
              : `${activeBrand.count} STOCK UNITS`}
          </span>
        </div>

        {/* 7-Slice Symmetrical Perspective Fan-Out Stage */}
        <div className="relative w-full max-w-[1240px] h-[clamp(210px,36vh,350px)] flex items-center justify-center my-2 sm:my-4">
          {offsets.map((offset) => {
            const idx = (fanIndex + offset + fanDeck.length) % fanDeck.length;
            const item = fanDeck[idx];
            const depth = Math.abs(offset);
            const sizeClass =
              depth === 0
                ? "w-[228px] sm:w-[clamp(280px,36vw,470px)] h-[175px] sm:h-[clamp(210px,34vh,320px)] z-20 border-b-[3px] border-[#DA291C] shadow-[0_32px_72px_rgba(0,0,0,0.45)]"
                : depth === 1
                  ? "w-[52px] sm:w-[126px] h-[135px] sm:h-[230px] z-10 -mx-2 sm:-mx-2.5"
                  : depth === 2
                    ? "hidden sm:block w-[96px] h-[176px] z-[5] -mx-2 opacity-90"
                    : "hidden lg:block w-[72px] h-[132px] z-[1] -mx-1.5 opacity-80";

            return (
              <button
                key={`${item.name}-${offset}`}
                type="button"
                onClick={() => (depth === 0 ? handleSelectModel(item.name) : setFanIndex(idx))}
                aria-label={depth === 0 ? `View ${item.name} vehicles` : `Focus ${item.name}`}
                className={`relative overflow-hidden bg-zinc-950 shadow-2xl shrink-0 transition-all duration-300 hover:-translate-y-1.5 ${sizeClass}`}
              >
                <CarPhotoFrame
                  src={item.image}
                  alt={`${activeBrand.name} ${item.name}`}
                  compact={depth > 0}
                  className="w-full h-full object-cover"
                />
                {depth === 0 && (
                  <>
                    <span className="absolute left-2.5 bottom-2.5 sm:left-3 sm:bottom-3 bg-black/85 text-white px-2.5 py-1 text-[9px] sm:text-[10px] font-bold tracking-[0.14em] border-l-2 border-[#DA291C]">
                      {item.chassisPrefix} &bull; ({item.lotsCount} UNITS)
                    </span>
                    <span className="hidden sm:inline-block absolute right-3 top-3 bg-black/75 text-white/90 px-2 py-0.5 text-[9px] tracking-[0.14em] uppercase">
                      CLICK TO VIEW CARS
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Transport Controls (SkipBack | Play/Pause | SkipForward) */}
        <div className="flex items-center justify-center gap-8 sm:gap-9 my-1 sm:my-2">
          <button
            type="button"
            onClick={() => setFanIndex((p) => (p - 1 + fanDeck.length) % fanDeck.length)}
            aria-label="Previous featured model"
            className="text-zinc-900 hover:text-[#DA291C] p-1 transition"
          >
            <SkipBack className="w-4 h-4 fill-current" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause showcase" : "Play showcase"}
            className="text-zinc-900 hover:text-[#DA291C] p-1 transition"
          >
            {playing ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
          </button>
          <button
            type="button"
            onClick={() => setFanIndex((p) => (p + 1) % fanDeck.length)}
            aria-label="Next featured model"
            className="text-zinc-900 hover:text-[#DA291C] p-1 transition"
          >
            <SkipForward className="w-4 h-4 fill-current" />
          </button>
        </div>

        {/* Smoky Black Dissolve Hero Caption + Actions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={fanCurrent.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28 }}
            className="relative z-10 flex flex-col items-center text-center gap-2.5 max-w-3xl pt-2 px-2"
          >
            <span className="text-[10px] font-bold tracking-[0.22em] text-[#DA291C] uppercase">
              THE GREATEST HITS &bull; {fanCurrent.bodyType}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[0.06em] uppercase drop-shadow text-white">
              {activeBrand.name.toUpperCase()} &ndash; {fanCurrent.name}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-white/90">
              <span>
                {fanCurrent.chassisPrefix} &bull; {fanCurrent.engineSample}
              </span>
              <span className="text-[#DA291C] font-bold">
                {fanCurrent.baseFobUsd > 0 ? `From ${formatPrice(fanCurrent.baseFobUsd * 0.74)} FOB` : "ASK FOR QUOTE"}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => handleSelectModel(fanCurrent.name)}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#DA291C] hover:bg-[#b82015] text-white text-[10px] font-bold tracking-[0.18em] uppercase transition"
              >
                <span>VIEW {fanCurrent.name} CARS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <a
                href="#maker-models"
                className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] uppercase text-white/90 hover:text-white"
              >
                <span>ALL {brandModels.length} MODELS</span>
                <span className="w-8 h-8 rounded-full border border-white/45 flex items-center justify-center hover:border-[#DA291C] hover:bg-[#DA291C] transition">
                  <ChevronDown className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => openInquiryModal(`${activeBrand.name} — Ready Export Stock`)}
          aria-label="Direct Yokohama Inquiry"
          className="hidden sm:flex absolute right-6 bottom-6 w-12 h-12 rounded-full bg-[#DA291C] hover:bg-[#FF2800] text-white items-center justify-center shadow-xl transition hover:scale-105"
        >
          <MessageSquare className="w-5 h-5" />
        </button>
      </section>

      {/* Main Model Directory + Selected Model Cars */}
      <main id="main-content" className="bg-black text-white max-w-[1380px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        {/* STEP 1: MAKER MODEL LINEUP SELECTOR */}
        <section id="maker-models" className="scroll-mt-20 space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold tracking-[0.22em] text-[#DA291C] uppercase block">
                STEP 1 &bull; BROWSE {activeBrand.name.toUpperCase()} LINEUP
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide mt-1">
                CHOOSE A {activeBrand.name.toUpperCase()} MODEL
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
              Select any model card below to view ready-to-ship dealer stock, verified grades, mileage, and FOB pricing.
            </p>
          </div>

          {/* Search + Category Filter + Alphabet Bar */}
          <div className="bg-[#0B0B0D] border border-white/15 p-4 sm:p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={modelSearch}
                  onChange={(e) => setModelSearch(e.target.value)}
                  placeholder={`Search ${activeBrand.name} models (e.g. ${brandModels[0]?.name || "Model"}, chassis...)`}
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-black border border-white/15 text-white focus:outline-none focus:border-[#DA291C]"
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
                        : "bg-black/40 border-white/15 text-zinc-300 hover:border-[#DA291C]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Body Style Sub-Categories Filter Bar */}
            {availableStyles.length > 2 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-white/10">
                <span className="text-[10px] font-semibold tracking-[0.16em] text-zinc-400 uppercase mr-1.5">
                  BODY TYPE:
                </span>
                {availableStyles.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStyleFilter(st)}
                    className={`px-2.5 py-1 text-[10px] font-bold uppercase border transition ${
                      styleFilter === st
                        ? "bg-white text-black border-white"
                        : "border-white/15 text-zinc-400 hover:border-[#DA291C] hover:text-white"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            )}

            {/* A-Z Alphabet Index Bar */}
            <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-white/10">
              <span className="text-[10px] font-semibold tracking-[0.16em] text-zinc-400 uppercase mr-1.5">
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
                      : "border-white/15 text-zinc-400 hover:border-[#DA291C] hover:text-white"
                  }`}
                >
                  {ltr}
                </button>
              ))}
            </div>
          </div>

          {/* Model Cards Directory Grid */}
          {filteredModels.length === 0 ? (
            <div className="border border-white/15 bg-[#0B0B0D] p-8 text-center space-y-3">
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
                    className={`group text-left border transition overflow-hidden flex flex-col bg-[#0B0B0D] ${
                      isSelected
                        ? "border-[#DA291C] ring-2 ring-[#DA291C]/40 shadow-lg"
                        : "border-white/15 hover:border-[#DA291C]"
                    }`}
                  >
                    <div className="relative h-24 sm:h-28 bg-zinc-900 overflow-hidden">
                      <CarPhotoFrame
                        src={model.image}
                        alt={`${activeBrand.name} ${model.name}`}
                        compact
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 right-2 px-2 py-0.5 bg-black/85 text-white text-[9px] font-mono font-bold">
                        ({model.lotsCount})
                      </span>
                    </div>
                    <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between gap-2">
                      <div>
                        <span className="text-[9px] font-bold tracking-[0.16em] text-[#DA291C] uppercase block">
                          {activeBrand.name}
                        </span>
                        <strong className="font-display text-base sm:text-lg font-semibold uppercase tracking-wide block leading-tight mt-0.5 text-white">
                          {model.name}
                        </strong>
                        <span className="text-[10px] text-zinc-400 block mt-0.5">{model.chassisPrefix}</span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] font-semibold">
                        <span className="text-zinc-400">
                          {model.baseFobUsd > 0 ? `From ${formatPrice(model.baseFobUsd * 0.74)}` : "ASK FOR QUOTE"}
                        </span>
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
              <div className="bg-[#0B0B0D] border border-[#DA291C]/50 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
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
                  <p className="text-xs sm:text-sm text-zinc-400">
                    Showing all inspected {activeBrand.name} {selectedModel.name} ready-stock units (
                    {selectedModel.lotsCount} units staged across Japan &amp; global export yards).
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
                          : "border-white/15 text-zinc-300 hover:border-[#DA291C]"
                      }`}
                    >
                      {g === "ALL" ? "ALL GRADES" : `GRADE ${g}`}
                    </button>
                  ))}

                  <select
                    aria-label="Sort vehicles"
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as SortMode)}
                    className="px-3 py-2 text-[10px] font-bold tracking-[0.12em] uppercase bg-black border border-white/15 text-white"
                  >
                    <option value="newest">SORT: NEWEST YEAR</option>
                    <option value="price-asc">SORT: PRICE LOW–HIGH</option>
                    <option value="price-desc">SORT: PRICE HIGH–LOW</option>
                    <option value="mileage-asc">SORT: LOWEST MILEAGE</option>
                  </select>
                </div>
              </div>

              {/* Matching Cars Grid */}
              {csvLoading && pagedModelCars.length === 0 ? (
                <div className="border border-white/15 bg-[#0E0E10] p-10 text-center text-xs tracking-[0.2em] uppercase text-zinc-400">
                  Loading {activeBrand.name} CSV export stock...
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pagedModelCars.map((car) => {
                  const saved = isSavedInGarage(car.id);
                  const carHref = getCarDetailHref(car, selectedModel.name);
                  return (
                    <article
                      key={car.id}
                      className="bg-[#0E0E10] border border-white/15 flex flex-col overflow-hidden group"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                        <Link href={carHref} className="block w-full h-full">
                          <CarPhotoFrame
                            src={car.image}
                            alt={`${car.year} ${car.title}`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </Link>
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
                        <span className="text-[10px] font-semibold tracking-[0.16em] text-[#DA291C] uppercase">
                          {car.status} &bull; {car.chassis}
                        </span>
                        <Link href={carHref} className="hover:text-[#DA291C] transition">
                          <h3 className="font-display text-2xl font-semibold uppercase mt-1 leading-tight">
                            {car.title.startsWith(String(car.year)) ? car.title : `${car.year} ${car.title}`}
                          </h3>
                        </Link>

                        <div className="grid grid-cols-3 gap-2 my-4 py-3 border-y border-white/10 text-xs">
                          <div>
                            <span className="block text-[9px] text-zinc-500">MILEAGE</span>
                            <strong>
                              {car.mileageKm > 0
                                ? `${car.mileageKm.toLocaleString()} KM`
                                : car.brand === "Isuzu"
                                  ? "YARD VERIFIED"
                                  : "0 KM"}
                            </strong>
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
                              {car.fobUsd > 0 ? formatPrice(car.fobUsd) : "ASK FOR QUOTE"}
                            </span>
                            <span className="block text-[9px] text-zinc-500">
                              {car.fobUsd > 0 ? "FOB STOCK PRICE" : "ASK DESK FOR QUOTE"}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openVehicleModal(car)}
                              className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/20 text-[10px] font-bold tracking-[0.14em] uppercase hover:border-[#DA291C] transition"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              QUICK VIEW
                            </button>
                            <Link
                              href={carHref}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#DA291C] hover:bg-[#b82015] text-white text-[10px] font-bold tracking-[0.14em] uppercase transition"
                            >
                              VIEW DETAILS
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
                </div>
              )}

              {totalCarPages > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10 text-xs">
                  <span className="text-zinc-400">
                    Showing page <strong className="text-white">{safeCarPage}</strong> of{" "}
                    <strong className="text-white">{totalCarPages}</strong> ({selectedModelCars.length} vehicles)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={safeCarPage <= 1}
                      onClick={() => {
                        setCarPage((p) => Math.max(1, p - 1));
                        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className="px-4 py-2 border border-white/20 text-[10px] font-bold uppercase tracking-wider disabled:opacity-40 hover:border-[#DA291C]"
                    >
                      PREVIOUS
                    </button>
                    <button
                      type="button"
                      disabled={safeCarPage >= totalCarPages}
                      onClick={() => {
                        setCarPage((p) => Math.min(totalCarPages, p + 1));
                        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className="px-4 py-2 border border-white/20 text-[10px] font-bold uppercase tracking-wider disabled:opacity-40 hover:border-[#DA291C]"
                    >
                      NEXT
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="border border-dashed border-white/20 bg-[#0B0B0D] p-8 sm:p-10 text-center space-y-4">
              <span className="text-[10px] font-bold tracking-[0.22em] text-[#DA291C] uppercase block">
                STEP 2 &mdash; VIEW MODEL INVENTORY
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-wide">
                CLICK ANY {activeBrand.name.toUpperCase()} MODEL CARD ABOVE
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto">
                Picking a model above immediately displays all available ready-stock units, verified inspection grades,
                mileage, and FOB pricing for that exact {activeBrand.name} model.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {brandModels.slice(0, 5).map((m) => (
                  <button
                    key={m.name}
                    type="button"
                    onClick={() => handleSelectModel(m.name)}
                    className="px-4 py-2 bg-white text-black text-[10px] font-bold tracking-[0.16em] uppercase hover:bg-[#DA291C] hover:text-white transition"
                  >
                    {m.name} ({m.lotsCount})
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>

      {/* All 24 Brands Switcher (White Band Contrast matching Ferrari Museum pages) */}
      <section className="py-12 sm:py-16 bg-white text-zinc-900">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7 sm:mb-8">
            <div>
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                EXPLORE OTHER MARQUES
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.06em] uppercase mt-1">
                ALL {BRANDS.length} JAPAN &amp; IMPORT BRANDS
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openInquiryModal(`${activeBrand.name} — Custom Sourcing`)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#DA291C] text-white text-[10px] font-bold tracking-[0.18em] uppercase"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              CUSTOM STOCK REQUEST
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
            {BRANDS.map((b) => (
              <Link
                key={b.id}
                href={`/brands/${b.slug}`}
                className={`flex items-center gap-2.5 sm:gap-3 p-3 sm:p-3.5 border transition hover:-translate-y-0.5 ${
                  b.id === activeBrand.id ? "border-[#DA291C]" : "border-zinc-200 hover:border-[#DA291C]"
                }`}
              >
                <BrandEmblem id={b.id} className="w-9 h-6 sm:w-11 sm:h-7 shrink-0" />
                <div className="min-w-0">
                  <strong className="block text-xs sm:text-sm uppercase truncate">{b.name}</strong>
                  <small className="text-[11px] text-zinc-500">
                    {b.count === "READY STOCK" || b.count === "AUCTION LOTS" ? "STOCK" : b.count}
                  </small>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <VehicleModal />
      <AuthAndPortal />
    </div>
  );
}
