"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, Check, Copy, ExternalLink, Film, MapPin, MessageCircle, X } from "lucide-react";
import { PORT_FREIGHT_USD } from "@/data/nexoraData";
import { getCarDetailHref } from "@/data/makerModelsData";
import { CarPhotoFrame } from "./CarPhotoFrame";
import { useApp } from "./AppContext";
import { getVehiclePriceCaption } from "@/lib/inventoryCsv";
import { useCarGallery } from "@/lib/useCarGallery";

export function VehicleModal() {
  const {
    selectedVehicle,
    closeVehicleModal,
    formatPrice,
    openInquiryModal,
    toggleGarage,
    isSavedInGarage,
    showToast,
    contactWhatsapp
  } = useApp();
  const [port, setPort] = useState("Karachi / Port Qasim (PK)");
  const [activePhotoUrl, setActivePhotoUrl] = useState<string>("");
  const [showVideo, setShowVideo] = useState(false);

  const rawGallery = useCarGallery(selectedVehicle);
  const [failedGalleryUrls, setFailedGalleryUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (selectedVehicle) {
      setActivePhotoUrl(selectedVehicle.image);
      setShowVideo(false);
      setFailedGalleryUrls({});
    }
  }, [selectedVehicle]);

  const gallery = useMemo(() => {
    if (rawGallery.length <= 1) return rawGallery;
    const healthy = rawGallery.filter((item) => !failedGalleryUrls[item.url]);
    return healthy.length > 0 ? healthy : [rawGallery[0]];
  }, [rawGallery, failedGalleryUrls]);

  const markGalleryUrlFailed = React.useCallback((url?: string) => {
    if (!url) return;
    setFailedGalleryUrls((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVehicleModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeVehicleModal]);

  const freight = PORT_FREIGHT_USD[port] || 0;
  const whatsappDigits = contactWhatsapp.replace(/\D/g, "");
  const waHref = selectedVehicle
    ? (() => {
        const priceLabel = selectedVehicle.fobUsd > 0 ? formatPrice(selectedVehicle.fobUsd) : "Ask for Quote";
        const msg = `Hello Nexora Motors, I am interested in ${selectedVehicle.year} ${selectedVehicle.title} (${selectedVehicle.lotNumber}, ${getVehiclePriceCaption(selectedVehicle)}: ${priceLabel}, Port: ${port}).`;
        return whatsappDigits
          ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(msg)}`
          : `https://wa.me/?text=${encodeURIComponent(msg)}`;
      })()
    : "https://wa.me/";

  return (
    <AnimatePresence>
      {selectedVehicle && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeVehicleModal}
          className="fixed inset-0 z-[1200] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Vehicle Inspection Report Details"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#111113] text-white border border-white/15 grid grid-cols-1 lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={closeVehicleModal}
              aria-label="Close vehicle modal"
              className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center bg-black/70 text-white/85 hover:text-[#DA291C]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="lg:col-span-7 bg-black flex flex-col">
              <div className="relative">
                {showVideo && selectedVehicle.videoUrl ? (
                  <video
                    src={selectedVehicle.videoUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full aspect-[16/10] bg-black object-contain"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] bg-zinc-950 overflow-hidden">
                    <CarPhotoFrame
                      src={
                        gallery.some((g) => g.url === activePhotoUrl)
                          ? activePhotoUrl
                          : gallery[0]?.url || selectedVehicle.image
                      }
                      alt={selectedVehicle.imageAlt || `${selectedVehicle.year} ${selectedVehicle.title}`}
                      className="w-full h-full object-cover"
                      onAllFailed={
                        gallery.length > 1 ? () => markGalleryUrlFailed(activePhotoUrl || selectedVehicle.image) : undefined
                      }
                    />
                  </div>
                )}

                {selectedVehicle.videoUrl && (
                  <button
                    type="button"
                    onClick={() => setShowVideo((p) => !p)}
                    className="absolute bottom-3 left-3 px-3 py-1.5 bg-black/85 hover:bg-[#DA291C] border border-white/25 text-[10px] font-bold tracking-[0.14em] uppercase inline-flex items-center gap-1.5 transition"
                  >
                    <Film className="w-3.5 h-3.5" />
                    {showVideo ? "VIEW PHOTOS" : "PLAY CAR VIDEO"}
                  </button>
                )}
              </div>

              {/* Multi-Angle Gallery Strip */}
              {gallery.length > 1 && (
                <div className="flex gap-2 p-2.5 bg-[#09090b] border-t border-white/10 overflow-x-auto">
                  {gallery.map((item) => {
                    const active = !showVideo && (activePhotoUrl || selectedVehicle.image) === item.url;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setShowVideo(false);
                          setActivePhotoUrl(item.url);
                        }}
                        className={`relative w-20 h-14 shrink-0 overflow-hidden border transition ${
                          active ? "border-[#DA291C] ring-1 ring-[#DA291C]" : "border-white/15 opacity-70 hover:opacity-100"
                        }`}
                      >
                        <CarPhotoFrame
                          src={item.url}
                          alt={item.alt || item.slot}
                          compact
                          className="w-full h-full object-cover"
                          onAllFailed={gallery.length > 1 ? () => markGalleryUrlFailed(item.url) : undefined}
                        />
                        <span className="absolute inset-x-0 bottom-0 bg-black/75 text-[8px] font-bold uppercase text-center py-0.5 truncate px-1">
                          {item.slot}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="p-5 sm:p-6 bg-[#09090b] border-t border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
                  <h4 className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-[#DA291C] uppercase">
                    VERIFIED STOCK REPORT ({selectedVehicle.auctionHouse} &bull; {selectedVehicle.lotNumber})
                  </h4>
                  {selectedVehicle.auctionSheetUrl && (
                    <a
                      href={selectedVehicle.auctionSheetUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-zinc-300 hover:text-[#DA291C]"
                    >
                      VIEW SHEET <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                  <div className="border border-white/15 p-2">
                    <span className="block text-[9px] tracking-widest text-zinc-400">OVERALL</span>
                    <strong className="font-display text-xl sm:text-2xl">{selectedVehicle.grade}</strong>
                  </div>
                  <div className="border border-white/15 p-2">
                    <span className="block text-[9px] tracking-widest text-zinc-400">EXTERIOR</span>
                    <strong className="font-display text-xl sm:text-2xl">{selectedVehicle.exteriorGrade}</strong>
                  </div>
                  <div className="border border-white/15 p-2">
                    <span className="block text-[9px] tracking-widest text-zinc-400">INTERIOR</span>
                    <strong className="font-display text-xl sm:text-2xl">{selectedVehicle.interiorGrade}</strong>
                  </div>
                  <div className="border border-white/15 p-2">
                    <span className="block text-[9px] tracking-widest text-zinc-400">JEVIC KM</span>
                    <strong className="font-display text-xl sm:text-2xl">PASS</strong>
                  </div>
                </div>

                {selectedVehicle.notes.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-xs text-zinc-300">
                    {selectedVehicle.notes.map((n) => (
                      <li key={n}>&bull; {n}</li>
                    ))}
                  </ul>
                )}

                {selectedVehicle.features && selectedVehicle.features.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <span className="block text-[9px] tracking-[0.16em] text-zinc-500 uppercase mb-2">
                      EQUIPPED FEATURES ({selectedVehicle.features.length})
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedVehicle.features.map((f) => (
                        <span
                          key={f}
                          className="px-2 py-1 text-[10px] bg-white/5 border border-white/10 text-zinc-200"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#DA291C] uppercase">
                  {selectedVehicle.category} &bull; {selectedVehicle.status}
                </span>
                {selectedVehicle.condition && (
                  <span className="px-2 py-0.5 bg-white/10 text-[9px] font-bold uppercase tracking-wider">
                    {selectedVehicle.condition}
                  </span>
                )}
                {selectedVehicle.negotiable && (
                  <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[9px] font-bold uppercase">
                    NEGOTIABLE
                  </span>
                )}
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.04em] leading-tight">
                {selectedVehicle.year} {selectedVehicle.title}
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed">{selectedVehicle.description}</p>

              {(selectedVehicle.city || selectedVehicle.showroomLocation) && (
                <p className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#DA291C] shrink-0" />
                  <span>
                    {selectedVehicle.showroomLocation || selectedVehicle.city}
                    {selectedVehicle.importStatus ? ` • ${selectedVehicle.importStatus}` : ""}
                  </span>
                </p>
              )}

              <div className="grid grid-cols-2 gap-3 py-3 border-y border-white/10 text-xs">
                <div>
                  <span className="block text-[9px] tracking-[0.14em] text-zinc-500">CHASSIS / STOCK</span>
                  <strong>{selectedVehicle.chassis}</strong>
                </div>
                <div>
                  <span className="block text-[9px] tracking-[0.14em] text-zinc-500">ODOMETER</span>
                  <strong>
                    {selectedVehicle.mileageKm > 0
                      ? `${selectedVehicle.mileageKm.toLocaleString()} KM`
                      : selectedVehicle.brand === "Isuzu"
                        ? "YARD VERIFIED"
                        : "0 KM"}
                  </strong>
                </div>
                <div>
                  <span className="block text-[9px] tracking-[0.14em] text-zinc-500">ENGINE / FUEL</span>
                  <strong>
                    {selectedVehicle.engine}
                    {selectedVehicle.fuelType ? ` (${selectedVehicle.fuelType})` : ""}
                  </strong>
                </div>
                <div>
                  <span className="block text-[9px] tracking-[0.14em] text-zinc-500">DRIVE / TRANS</span>
                  <strong>
                    {selectedVehicle.drive} / {selectedVehicle.transmission}
                  </strong>
                </div>
              </div>

              <div className="p-4 bg-[#18181b] border border-white/10">
                <label className="block text-[10px] tracking-[0.16em] text-zinc-400 uppercase mb-1.5">
                  {selectedVehicle.tags?.includes("SBT TOTAL PRICE")
                    ? "SBT SOURCE TOTAL PRICE"
                    : "LANDED CIF / FOB DESTINATION ESTIMATOR"}
                </label>
                <select
                  value={port}
                  onChange={(e) => setPort(e.target.value)}
                  className="w-full bg-black border border-white/15 px-3 py-2 text-xs text-white outline-none focus:border-[#DA291C]"
                >
                  {Object.keys(PORT_FREIGHT_USD).map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                <div className="flex items-baseline justify-between mt-3 gap-2">
                  <span className="text-[10px] tracking-[0.12em] text-zinc-400">
                    {selectedVehicle.tags?.includes("SBT TOTAL PRICE")
                      ? "SOURCE TOTAL PRICE"
                      : "EST. TOTAL (VEHICLE + FREIGHT)"}
                  </span>
                  <span className="font-display text-xl sm:text-2xl font-bold shrink-0">
                    {selectedVehicle.fobUsd > 0
                      ? formatPrice(
                          selectedVehicle.fobUsd +
                            (selectedVehicle.tags?.includes("SBT TOTAL PRICE") ? 0 : freight)
                        )
                      : "ASK FOR QUOTE"}
                  </span>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 bg-[#25D366] hover:bg-[#1fb857] text-black font-bold text-[11px] tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  WHATSAPP DESK{contactWhatsapp ? ` · ${contactWhatsapp}` : " NOW"}
                </a>
                <Link
                  href={getCarDetailHref(selectedVehicle)}
                  onClick={closeVehicleModal}
                  className="flex-1 min-w-[140px] py-3 px-4 text-center text-[11px] font-semibold tracking-[0.16em] uppercase border border-white/30 hover:border-[#DA291C] text-white transition"
                >
                  FULL CAR PAGE
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    const target = `${selectedVehicle.year} ${selectedVehicle.title} (${selectedVehicle.lotNumber}) — ${port}`;
                    closeVehicleModal();
                    openInquiryModal(target);
                  }}
                  className="flex-1 min-w-[160px] py-3 px-4 text-[11px] font-semibold tracking-[0.16em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition"
                >
                  RESERVE STOCK
                </button>
                <button
                  type="button"
                  onClick={() => toggleGarage(selectedVehicle.id)}
                  className="py-3 px-3.5 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase border border-white/30 hover:border-white transition"
                >
                  {isSavedInGarage(selectedVehicle.id) ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                  {isSavedInGarage(selectedVehicle.id) ? "SAVED" : "GARAGE"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard
                      ?.writeText(`${selectedVehicle.year} ${selectedVehicle.title} | ${selectedVehicle.lotNumber}`)
                      .catch(() => {});
                    showToast(`Copied ${selectedVehicle.lotNumber} reference.`);
                  }}
                  className="py-3 px-3 inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.14em] uppercase border border-white/30 hover:border-white transition"
                  aria-label="Copy Lot Reference"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
