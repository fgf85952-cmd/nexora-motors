"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Film,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Ship
} from "lucide-react";
import { BRANDS, PORT_FREIGHT_USD } from "@/data/nexoraData";
import {
  ensureCsvCatalogLoaded,
  findVehicleById,
  getCarDetailHref,
  getCarsForSelectedModel,
  isCsvCatalogLoaded,
  MAKER_MODELS,
  modelImageKey
} from "@/data/makerModelsData";
import type { CarMediaItem, Vehicle } from "@/types";
import { useApp } from "./AppContext";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { VehicleModal } from "./VehicleModal";
import { AuthAndPortal } from "./AuthAndPortal";
import { CarPhotoFrame } from "./CarPhotoFrame";
import { getVehiclePriceCaption } from "@/lib/inventoryCsv";
import { useCarGallery } from "@/lib/useCarGallery";

export function CarDetailClient() {
  const searchParams = useSearchParams();
  const idParam = searchParams.get("id") || "";
  const modelParam = searchParams.get("model") || "";
  const asyncBrandKey = useMemo(() => {
    const lower = idParam.trim().toLowerCase();
    for (const prefix of [
      "toyota-",
      "honda-",
      "nissan-",
      "mazda-",
      "mitsubishi-",
      "daihatsu-",
      "hyundai-",
      "mercedes-",
      "citroen-",
      "hino-",
      "ford-",
      "land-rover-"
    ]) {
      if (lower.startsWith(prefix)) return prefix.slice(0, -1);
    }
    return "";
  }, [idParam]);
  const [csvRev, setCsvRev] = useState(0);
  const [csvLoading, setCsvLoading] = useState(
    () => Boolean(asyncBrandKey && !isCsvCatalogLoaded(asyncBrandKey))
  );

  useEffect(() => {
    if (!asyncBrandKey || isCsvCatalogLoaded(asyncBrandKey)) {
      setCsvLoading(false);
      return;
    }
    let cancelled = false;
    setCsvLoading(true);
    ensureCsvCatalogLoaded(asyncBrandKey).finally(() => {
      if (!cancelled) {
        setCsvLoading(false);
        setCsvRev((r) => r + 1);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [asyncBrandKey]);

  const {
    allVehicles,
    vehicles,
    modelImages,
    currency,
    setCurrency,
    formatPrice,
    toggleGarage,
    isSavedInGarage,
    openInquiryModal,
    showToast,
    contactWhatsapp
  } = useApp();

  const vehicle = useMemo(() => {
    if (idParam) {
      const hit = findVehicleById(idParam, allVehicles, modelImages);
      if (hit) return hit;
    }
    if (csvLoading) return null;
    return vehicles[0] || allVehicles[0] || null;
  }, [idParam, allVehicles, vehicles, modelImages, csvRev, csvLoading]);

  const rawGallery = useCarGallery(vehicle);
  const [failedGalleryUrls, setFailedGalleryUrls] = useState<Record<string, boolean>>({});

  const [photoIdx, setPhotoIdx] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [port, setPort] = useState("Karachi / Port Qasim (PK)");

  useEffect(() => {
    setPhotoIdx(0);
    setShowVideo(false);
    setFailedGalleryUrls({});
  }, [vehicle?.id]);

  const gallery = useMemo(() => {
    if (rawGallery.length <= 1) return rawGallery;
    const healthy = rawGallery.filter((item) => !failedGalleryUrls[item.url]);
    return healthy.length > 0 ? healthy : [rawGallery[0]];
  }, [rawGallery, failedGalleryUrls]);

  const markGalleryUrlFailed = React.useCallback((url?: string) => {
    if (!url) return;
    setFailedGalleryUrls((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  }, []);

  const relatedCars = useMemo<Vehicle[]>(() => {
    if (!vehicle) return [];
    const brandModels = MAKER_MODELS[vehicle.brand] || [];
    const matchedModel =
      brandModels.find((m) => m.name.toUpperCase() === (modelParam || vehicle.model || "").toUpperCase()) ||
      brandModels[0];

    if (matchedModel) {
      const pool = getCarsForSelectedModel(
        vehicle.brand,
        matchedModel,
        vehicles,
        modelImages[modelImageKey(vehicle.brand, matchedModel.name)] || matchedModel.image,
        modelImages
      );
      const others = pool.filter((item) => item.id !== vehicle.id);
      if (others.length > 0) return others.slice(0, 6);
    }

    return vehicles.filter((v) => v.id !== vehicle.id).slice(0, 6);
  }, [vehicle, modelParam, vehicles, modelImages, csvRev]);

  if (!vehicle) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen pt-28 pb-20 px-5 bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white">
          <div className="max-w-2xl mx-auto border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#0B0B0D] p-10 text-center space-y-4">
            <h1 className="font-display text-3xl font-bold uppercase">
              {csvLoading ? "LOADING VEHICLE..." : "VEHICLE NOT FOUND"}
            </h1>
            <p className="text-sm text-zinc-500">
              {csvLoading
                ? "Fetching verified export inspection record..."
                : "This stock unit may have been sold or removed. Explore our live ready-export inventory below."}
            </p>
            <Link
              href="/#collection"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#DA291C] text-white text-xs font-bold tracking-[0.18em] uppercase"
            >
              <ArrowLeft className="w-4 h-4" />
              BROWSE READY STOCK
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const brandObj = BRANDS.find((b) => b.name.toLowerCase() === vehicle.brand.toLowerCase());
  const brandSlug = brandObj?.slug || vehicle.brand.toLowerCase().replace(/\s+/g, "-");
  const safePhotoIdx = gallery.length > 0 ? Math.min(photoIdx, gallery.length - 1) : 0;
  const activeMedia = gallery[safePhotoIdx];
  const freight = PORT_FREIGHT_USD[port] ?? 1850;
  const basePriceUsd = vehicle.sellingPrice && vehicle.sellingPrice > 0 ? vehicle.sellingPrice : vehicle.fobUsd;
  const saved = isSavedInGarage(vehicle.id);

  const whatsappDigits = contactWhatsapp.replace(/\D/g, "");
  const pageUrl = typeof window !== "undefined" ? window.location.href : "";
  const priceText = basePriceUsd > 0 ? formatPrice(basePriceUsd) : "Ask for Quote";
  const waMessage = [
    `Hello Nexora Motors, I am interested in this ready-stock vehicle:`,
    `• Vehicle: ${vehicle.year} ${vehicle.title}`,
    `• Stock ID: ${vehicle.lotNumber}${vehicle.stockId ? ` (${vehicle.stockId})` : ""}`,
    `• Chassis: ${vehicle.chassis}`,
    `• Yard: ${vehicle.auctionHouse}`,
    `• ${getVehiclePriceCaption(vehicle)}: ${priceText}`,
    `• Destination Port: ${port}`,
    pageUrl ? `• Listing: ${pageUrl}` : ""
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(waMessage)}`
    : `https://wa.me/?text=${encodeURIComponent(waMessage)}`;

  const specs = [
    { label: "STOCK ID", value: vehicle.stockId || vehicle.lotNumber },
    { label: "CHASSIS CODE", value: vehicle.chassis },
    { label: "MFG YEAR", value: String(vehicle.year) },
    { label: "REG. YEAR", value: vehicle.registrationYear ? String(vehicle.registrationYear) : String(vehicle.year) },
    {
      label: "MILEAGE",
      value:
        vehicle.mileageKm > 0
          ? `${vehicle.mileageKm.toLocaleString()} KM`
          : vehicle.brand === "Isuzu"
            ? "Yard Verified"
            : "0 KM"
    },
    { label: "ENGINE / CC", value: vehicle.engineCc || vehicle.engine },
    { label: "TRANSMISSION", value: vehicle.transmission },
    { label: "FUEL TYPE", value: vehicle.fuelType || "Petrol / Export" },
    { label: "BODY TYPE", value: vehicle.bodyType || vehicle.category },
    { label: "DRIVETRAIN", value: vehicle.drive },
    { label: "EXTERIOR COLOR", value: vehicle.color },
    { label: "CONDITION GRADE", value: `Grade ${vehicle.grade} (${vehicle.exteriorGrade} / ${vehicle.interiorGrade})` },
    { label: "YARD LOCATION", value: vehicle.showroomLocation || vehicle.auctionHouse },
    { label: "STATUS", value: vehicle.importStatus || vehicle.status }
  ];

  const handleCopyShare = () => {
    const shareText = `${vehicle.year} ${vehicle.title} | ${vehicle.lotNumber} | ${pageUrl}`;
    navigator.clipboard?.writeText(shareText).catch(() => {});
    showToast(`Copied ${vehicle.lotNumber} link & stock details.`);
  };

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="min-h-screen pt-20 sm:pt-24 pb-24 bg-zinc-50 text-zinc-900 dark:bg-[#050505] dark:text-white transition-colors"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
          {/* Top Breadcrumb + Quick Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-white/10 pb-4">
            <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-zinc-500 dark:text-zinc-400">
              <Link href="/" className="hover:text-[#DA291C] transition">
                HOME
              </Link>
              <span>/</span>
              <Link href={`/brands/${brandSlug}`} className="hover:text-[#DA291C] transition">
                {vehicle.brand.toUpperCase()}
              </Link>
              {vehicle.model && (
                <>
                  <span>/</span>
                  <span className="text-zinc-800 dark:text-zinc-200">{vehicle.model.toUpperCase()}</span>
                </>
              )}
              <span>/</span>
              <span className="text-[#DA291C] font-bold">{vehicle.lotNumber}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/brands/${brandSlug}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.14em] uppercase hover:border-[#DA291C] transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                BACK TO {vehicle.brand.toUpperCase()}
              </Link>

              <div className="inline-flex border border-zinc-300 dark:border-white/20 bg-white dark:bg-black/40">
                {(["USD", "PKR", "JPY"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`px-2.5 py-1.5 text-[10px] font-bold tracking-wider transition ${
                      currency === code ? "bg-[#DA291C] text-white" : "hover:text-[#DA291C]"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Primary Two-Column Showcase */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-start">
            {/* LEFT: Multi-Angle Media Gallery & Specs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-black border border-zinc-200 dark:border-white/15 overflow-hidden">
                <div className="relative aspect-[16/10] bg-zinc-950 overflow-hidden">
                  {showVideo && vehicle.videoUrl ? (
                    <video
                      src={vehicle.videoUrl}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full bg-black object-contain"
                    />
                  ) : (
                    <CarPhotoFrame
                      src={activeMedia?.url || vehicle.image}
                      alt={activeMedia?.alt || `${vehicle.year} ${vehicle.title}`}
                      className="w-full h-full object-cover"
                      onAllFailed={
                        gallery.length > 1 && activeMedia?.url ? () => markGalleryUrlFailed(activeMedia.url) : undefined
                      }
                    />
                  )}

                  <span className="absolute top-3 left-3 bg-black/85 text-white px-3 py-1 text-[10px] font-bold tracking-[0.16em] border-l-2 border-[#DA291C] uppercase">
                    GRADE {vehicle.grade} {vehicle.exteriorGrade} &bull; {vehicle.lotNumber}
                  </span>

                  {gallery.length > 0 && !showVideo && (
                    <span className="absolute top-3 right-3 bg-black/80 text-white px-2.5 py-1 text-[10px] font-mono tracking-wider">
                      {String(safePhotoIdx + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
                    </span>
                  )}

                  {gallery.length > 1 && !showVideo && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous photo"
                        onClick={() => setPhotoIdx((p) => (p - 1 + gallery.length) % gallery.length)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/75 hover:bg-[#DA291C] text-white border border-white/25 flex items-center justify-center transition"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next photo"
                        onClick={() => setPhotoIdx((p) => (p + 1) % gallery.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/75 hover:bg-[#DA291C] text-white border border-white/25 flex items-center justify-center transition"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  {vehicle.videoUrl && (
                    <button
                      type="button"
                      onClick={() => setShowVideo((p) => !p)}
                      className="absolute bottom-3 left-3 px-3 py-1.5 bg-black/85 hover:bg-[#DA291C] text-white border border-white/25 text-[10px] font-bold tracking-[0.14em] uppercase inline-flex items-center gap-1.5 transition"
                    >
                      <Film className="w-3.5 h-3.5" />
                      {showVideo ? "VIEW PHOTOS" : "PLAY CAR VIDEO"}
                    </button>
                  )}
                </div>

                {/* Thumbnail Strip */}
                {gallery.length > 1 && (
                  <div className="flex gap-2 p-3 bg-[#09090b] border-t border-white/10 overflow-x-auto">
                    {gallery.map((item, idx) => {
                      const active = !showVideo && idx === safePhotoIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setShowVideo(false);
                            setPhotoIdx(idx);
                          }}
                          className={`relative w-20 h-14 shrink-0 overflow-hidden border transition ${
                            active
                              ? "border-[#DA291C] ring-1 ring-[#DA291C]"
                              : "border-white/15 opacity-70 hover:opacity-100"
                          }`}
                        >
                          <CarPhotoFrame
                            src={item.url}
                            alt={item.alt || item.slot}
                            compact
                            className="w-full h-full object-cover"
                            onAllFailed={gallery.length > 1 ? () => markGalleryUrlFailed(item.url) : undefined}
                          />
                          <span className="absolute inset-x-0 bottom-0 bg-black/75 text-[8px] font-bold uppercase text-white text-center py-0.5 truncate px-1">
                            {item.slot}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Specifications Table */}
              <div className="bg-white dark:bg-[#0B0B0D] border border-zinc-200 dark:border-white/15 p-5 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-white/10 pb-3">
                  <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">
                    VEHICLE SPECIFICATIONS &amp; CONDITION
                  </h2>
                  {vehicle.auctionSheetUrl && (
                    <a
                      href={vehicle.auctionSheetUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] uppercase text-[#DA291C] hover:underline"
                    >
                      VIEW INSPECTION SHEET <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {specs.map((row) => (
                    <div
                      key={row.label}
                      className="p-3 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/10"
                    >
                      <span className="block text-[9px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
                        {row.label}
                      </span>
                      <strong className="mt-1 block text-xs sm:text-sm uppercase break-words">{row.value}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description, Highlights & Features Checklist */}
              <div className="bg-white dark:bg-[#0B0B0D] border border-zinc-200 dark:border-white/15 p-5 sm:p-7 space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-semibold uppercase tracking-wide mb-2">
                    YARD REPORT &amp; DESCRIPTION
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {vehicle.description}
                  </p>
                </div>

                {vehicle.notes && vehicle.notes.length > 0 && (
                  <div className="space-y-2 border-t border-zinc-200 dark:border-white/10 pt-4">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-[#DA291C] uppercase block">
                      INSPECTION HIGHLIGHTS
                    </span>
                    <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                      {vehicle.notes.map((n) => (
                        <li key={n} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#DA291C] shrink-0 mt-0.5" />
                          <span>{n}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {vehicle.features && vehicle.features.length > 0 && (
                  <div className="space-y-2.5 border-t border-zinc-200 dark:border-white/10 pt-4">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-[#DA291C] uppercase block">
                      FACTORY FEATURES &amp; EQUIPMENT
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {vehicle.features.map((feat) => (
                        <span
                          key={feat}
                          className="px-3 py-1.5 bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/15 text-[11px] font-semibold"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT: Purchase, CIF Estimator & Direct WhatsApp Panel */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <div className="bg-white dark:bg-[#0B0B0D] border border-zinc-200 dark:border-white/15 p-5 sm:p-7 space-y-5 shadow-xl">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 bg-[#DA291C] text-white text-[10px] font-bold tracking-[0.16em] uppercase">
                      {vehicle.status}
                    </span>
                    {vehicle.negotiable && (
                      <span className="px-2.5 py-1 border border-emerald-500/40 text-emerald-500 text-[10px] font-bold tracking-[0.14em] uppercase">
                        NEGOTIABLE
                      </span>
                    )}
                  </div>

                  <span className="block text-[10px] font-semibold tracking-[0.18em] text-zinc-500 uppercase pt-1">
                    {vehicle.brand} &bull; {vehicle.auctionHouse} &bull; {vehicle.lotNumber}
                  </span>

                  <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[0.04em] leading-tight">
                    {vehicle.year} {vehicle.title}
                  </h1>

                  {vehicle.variant && (
                    <p className="text-xs font-semibold tracking-[0.14em] text-zinc-500 uppercase">
                      {vehicle.variant}
                    </p>
                  )}
                </div>

                {/* FOB Price Box */}
                <div className="p-4 bg-zinc-50 dark:bg-black/60 border border-zinc-200 dark:border-white/15">
                  <span className="block text-[10px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
                    {getVehiclePriceCaption(vehicle)} ({vehicle.auctionHouse})
                  </span>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="font-display text-4xl font-bold text-[#DA291C]">
                      {basePriceUsd > 0 ? formatPrice(basePriceUsd) : "ASK FOR QUOTE"}
                    </span>
                    {vehicle.originalPrice && vehicle.originalPrice > basePriceUsd && basePriceUsd > 0 && (
                      <span className="text-sm line-through text-zinc-500">
                        {formatPrice(vehicle.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Port & CIF Landed Price Estimator */}
                <div className="p-4 bg-zinc-50 dark:bg-black/40 border border-zinc-200 dark:border-white/10 space-y-3">
                  <label className="block">
                    <span className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-zinc-500 uppercase mb-2">
                      <Ship className="w-3.5 h-3.5 text-[#DA291C]" />
                      DESTINATION PORT &amp; CIF ESTIMATE
                    </span>
                    <select
                      value={port}
                      onChange={(e) => setPort(e.target.value)}
                      className="w-full bg-white dark:bg-[#111113] border border-zinc-300 dark:border-white/15 px-3 py-2.5 text-xs font-semibold outline-none focus:border-[#DA291C]"
                    >
                      {Object.keys(PORT_FREIGHT_USD).map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="space-y-1.5 text-xs pt-2 border-t border-zinc-200 dark:border-white/10">
                    <div className="flex justify-between text-zinc-500">
                      <span>Est. Marine Freight &amp; Inspection</span>
                      <strong>{formatPrice(freight)}</strong>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 pt-1">
                      <span className="text-[10px] font-bold tracking-[0.14em] uppercase">
                        EST. TOTAL CIF PRICE
                      </span>
                      <span className="font-display text-2xl font-bold text-zinc-900 dark:text-white">
                        {basePriceUsd > 0 ? formatPrice(basePriceUsd + freight) : "ASK FOR QUOTE"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Primary CTAs including Dedicated WhatsApp Button */}
                <div className="space-y-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 bg-[#25D366] hover:bg-[#1fb857] text-black font-bold text-xs tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2 transition shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    CHAT ON WHATSAPP{contactWhatsapp ? ` · ${contactWhatsapp}` : " NOW"}
                  </a>

                  <button
                    type="button"
                    onClick={() => openInquiryModal(`${vehicle.year} ${vehicle.title} (${vehicle.lotNumber}) — ${port}`)}
                    className="w-full py-3.5 px-4 bg-[#DA291C] hover:bg-[#b82015] text-white text-xs font-bold tracking-[0.18em] uppercase transition"
                  >
                    RESERVE STOCK / GET PROFORMA INVOICE
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => toggleGarage(vehicle.id)}
                      className={`py-2.5 px-3 inline-flex items-center justify-center gap-1.5 text-[10px] font-bold tracking-[0.14em] uppercase border transition ${
                        saved
                          ? "border-[#DA291C] bg-[#DA291C]/15 text-[#DA291C]"
                          : "border-zinc-300 dark:border-white/25 hover:border-[#DA291C]"
                      }`}
                    >
                      {saved ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                      {saved ? "SAVED IN GARAGE" : "SAVE TO GARAGE"}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyShare}
                      className="py-2.5 px-3 inline-flex items-center justify-center gap-1.5 text-[10px] font-bold tracking-[0.14em] uppercase border border-zinc-300 dark:border-white/25 hover:border-[#DA291C] transition"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      COPY STOCK LINK
                    </button>
                  </div>
                </div>

                {/* Verification Assurances */}
                <div className="pt-3 border-t border-zinc-200 dark:border-white/10 space-y-2 text-[11px] text-zinc-500">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#DA291C] shrink-0" />
                    <span>JEVIC odometer &amp; radiation clearance prior to vessel loading</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#DA291C] shrink-0" />
                    <span>Direct DHL dispatch of Bill of Lading &amp; Japan Export Certificate</span>
                  </div>
                </div>
              </div>
            </aside>
          </section>

          {/* Related Vehicles */}
          {relatedCars.length > 0 && (
            <section className="pt-6 border-t border-zinc-200 dark:border-white/10 space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase">
                    MORE READY STOCK
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-wide mt-1">
                    SIMILAR {vehicle.brand.toUpperCase()} UNITS
                  </h2>
                </div>
                <Link
                  href={`/brands/${brandSlug}`}
                  className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#DA291C] hover:underline"
                >
                  VIEW ALL {vehicle.brand.toUpperCase()} &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {relatedCars.map((rel) => (
                  <Link
                    key={rel.id}
                    href={getCarDetailHref(rel, modelParam || vehicle.model)}
                    className="group bg-white dark:bg-[#0E0E10] border border-zinc-200 dark:border-white/15 overflow-hidden hover:border-[#DA291C] transition flex flex-col"
                  >
                    <div className="relative aspect-[16/10] bg-zinc-900 overflow-hidden">
                      <CarPhotoFrame
                        src={rel.image}
                        alt={`${rel.year} ${rel.title}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2.5 left-2.5 bg-black/85 text-white px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase border-l-2 border-[#DA291C]">
                        GRADE {rel.grade}
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 bg-black/80 text-zinc-200 px-2 py-0.5 text-[9px]">
                        {rel.lotNumber}
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                      <div>
                        <span className="text-[9px] font-semibold tracking-[0.16em] text-[#DA291C] uppercase">
                          {rel.auctionHouse} &bull; {rel.mileageKm.toLocaleString()} KM
                        </span>
                        <h3 className="font-display text-xl font-semibold uppercase mt-0.5">
                          {rel.year} {rel.title}
                        </h3>
                      </div>
                      <span className="font-display text-2xl font-bold text-[#DA291C]">
                        {rel.fobUsd > 0 ? formatPrice(rel.fobUsd) : "ASK FOR QUOTE"}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Floating Quick WhatsApp Action on Car Detail Page */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp about this vehicle"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 bg-[#25D366] hover:bg-[#1fb857] text-black font-bold text-[11px] tracking-[0.14em] uppercase rounded-full shadow-2xl transition hover:scale-105"
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          <span className="hidden sm:inline">WHATSAPP DESK</span>
        </a>
      </main>
      <Footer />
      <VehicleModal />
      <AuthAndPortal />
    </>
  );
}
