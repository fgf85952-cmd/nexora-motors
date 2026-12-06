"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, Check, Copy, X } from "lucide-react";
import { PORT_FREIGHT_USD } from "@/data/nexoraData";
import { useApp } from "./AppContext";

export function VehicleModal() {
  const { selectedVehicle, closeVehicleModal, formatPrice, openInquiryModal, toggleGarage, isSavedInGarage, showToast } =
    useApp();
  const [port, setPort] = useState("Karachi / Port Qasim (PK)");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVehicleModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeVehicleModal]);

  const freight = PORT_FREIGHT_USD[port] || 0;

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
          aria-label="Vehicle Auction Sheet Details"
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
              <img
                src={selectedVehicle.image}
                alt={`${selectedVehicle.year} ${selectedVehicle.title}`}
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-5 sm:p-6 bg-[#09090b] border-t border-white/10">
                <h4 className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-[#DA291C] uppercase mb-3 sm:mb-4">
                  VERIFIED JAPAN AUCTION SHEET ({selectedVehicle.auctionHouse} &bull; {selectedVehicle.lotNumber})
                </h4>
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
                <ul className="mt-4 space-y-1.5 text-xs text-zinc-300">
                  {selectedVehicle.notes.map((n) => (
                    <li key={n}>&bull; {n}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col gap-4">
              <span className="text-[10px] font-semibold tracking-[0.2em] text-[#DA291C] uppercase">
                {selectedVehicle.category} &bull; {selectedVehicle.status}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.04em] leading-tight">
                {selectedVehicle.year} {selectedVehicle.title}
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed">{selectedVehicle.description}</p>

              <div className="grid grid-cols-2 gap-3 py-3 border-y border-white/10 text-xs">
                <div>
                  <span className="block text-[9px] tracking-[0.14em] text-zinc-500">CHASSIS</span>
                  <strong>{selectedVehicle.chassis}</strong>
                </div>
                <div>
                  <span className="block text-[9px] tracking-[0.14em] text-zinc-500">ODOMETER</span>
                  <strong>{selectedVehicle.mileageKm.toLocaleString()} KM</strong>
                </div>
                <div>
                  <span className="block text-[9px] tracking-[0.14em] text-zinc-500">ENGINE</span>
                  <strong>{selectedVehicle.engine}</strong>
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
                  LANDED CIF / FOB DESTINATION ESTIMATOR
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
                  <span className="text-[10px] tracking-[0.12em] text-zinc-400">EST. TOTAL (VEHICLE + FREIGHT)</span>
                  <span className="font-display text-xl sm:text-2xl font-bold shrink-0">
                    {formatPrice(selectedVehicle.fobUsd + freight)}
                  </span>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const target = `${selectedVehicle.year} ${selectedVehicle.title} (${selectedVehicle.lotNumber}) — ${port}`;
                    closeVehicleModal();
                    openInquiryModal(target);
                  }}
                  className="flex-1 min-w-[180px] py-3 px-4 text-[11px] font-semibold tracking-[0.16em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition"
                >
                  RESERVE / REQUEST VIDEO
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
