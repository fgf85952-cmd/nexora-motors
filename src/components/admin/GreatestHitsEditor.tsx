"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, Plus, RotateCcw, Save, Sparkles, Trash2 } from "lucide-react";
import { uploadCarMediaFile } from "@/lib/supabaseCars";
import type { GreatestHitItem } from "@/types";
import { useApp } from "../AppContext";

const STUDIO_PRESET_IMAGES = [
  { label: "GT-R Cockpit", url: "/images/editorial-cockpit.jpg" },
  { label: "GR Supra RZ", url: "/images/hero-supra.jpg" },
  { label: "Land Cruiser 300", url: "/images/hero-landcruiser.jpg" },
  { label: "Lexus LC 500", url: "/images/car-lexus.jpg" },
  { label: "Civic Type R FL5", url: "/images/car-typer.jpg" },
  { label: "Crown RS Hybrid", url: "/images/car-crown.jpg" },
  { label: "Yokohama Pier", url: "/images/editorial-auction.jpg" }
];

function HitSlotCard({
  item,
  index,
  total,
  vehicles,
  onSave,
  onDelete,
  onMove
}: {
  item: GreatestHitItem;
  index: number;
  total: number;
  vehicles: { id: string; year: number; title: string }[];
  onSave: (next: GreatestHitItem) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onMove: (index: number, delta: -1 | 1) => Promise<void>;
}) {
  const [draft, setDraft] = useState<GreatestHitItem>(item);
  const [uploading, setUploading] = useState(false);

  React.useEffect(() => {
    setDraft(item);
  }, [item]);

  const handleFileChange = async (file: File) => {
    setUploading(true);
    try {
      const res = await uploadCarMediaFile(file, "images");
      setDraft((prev) => ({ ...prev, image: res.url }));
    } finally {
      setUploading(false);
    }
  };

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        await onSave(draft);
      }}
      className="border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#0B0B0D] p-4 sm:p-5 space-y-4 flex flex-col justify-between"
    >
      <div className="space-y-3">
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-zinc-200 dark:border-white/10 pb-2.5">
          <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase">
            SLOT #{index + 1}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => onMove(index, -1)}
              aria-label="Move slide earlier"
              className="w-7 h-7 border border-zinc-200 dark:border-white/15 flex items-center justify-center hover:border-[#DA291C] disabled:opacity-35"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={index === total - 1}
              onClick={() => onMove(index, 1)}
              aria-label="Move slide later"
              className="w-7 h-7 border border-zinc-200 dark:border-white/15 flex items-center justify-center hover:border-[#DA291C] disabled:opacity-35"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Live Card Preview mirroring GREATEST HITS */}
        <div className="mx-auto w-[178px] bg-white border-[1.5px] border-[#DA291C] shadow-md overflow-hidden">
          <div className="w-full h-[116px] bg-zinc-900 overflow-hidden">
            <img src={draft.image} alt={draft.title} className="w-full h-full object-cover" />
          </div>
          <div className="px-2 py-2 bg-white text-center">
            <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-zinc-900 block truncate">
              {draft.title || "UNTITLED CAR"}
            </span>
          </div>
        </div>

        <label className="w-full cursor-pointer inline-flex items-center justify-center gap-2 px-3 py-2 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.16em] uppercase hover:border-[#DA291C] transition">
          <ImagePlus className="w-3.5 h-3.5 text-[#DA291C]" />
          {uploading ? "UPLOADING..." : "UPLOAD / CHANGE CAR PIC"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileChange(file);
              e.target.value = "";
            }}
          />
        </label>

        <div className="space-y-2.5 text-xs">
          <div>
            <label className="block text-[9px] font-bold tracking-[0.16em] uppercase text-zinc-500 mb-1">
              BRAND LABEL
            </label>
            <input
              type="text"
              value={draft.brand}
              onChange={(e) => setDraft({ ...draft, brand: e.target.value })}
              placeholder="NISSAN"
              className="w-full bg-zinc-50 dark:bg-black/40 border border-zinc-300 dark:border-white/15 px-3 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block text-[9px] font-bold tracking-[0.16em] uppercase text-zinc-500 mb-1">
              CAR TITLE
            </label>
            <input
              type="text"
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              placeholder="NISSAN GT-R TRACK EDITION"
              className="w-full bg-zinc-50 dark:bg-black/40 border border-zinc-300 dark:border-white/15 px-3 py-2 text-xs uppercase"
            />
          </div>

          <div>
            <label className="block text-[9px] font-bold tracking-[0.16em] uppercase text-zinc-500 mb-1">
              SPEC / GRADE SUBTITLE
            </label>
            <input
              type="text"
              value={draft.subtitle}
              onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
              placeholder="GRADE 4.5 • R35 • VR38 • $86,000 FOB"
              className="w-full bg-zinc-50 dark:bg-black/40 border border-zinc-300 dark:border-white/15 px-3 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block text-[9px] font-bold tracking-[0.16em] uppercase text-zinc-500 mb-1">
              LINK SPEC SHEET CAR (OPTIONAL)
            </label>
            <select
              value={draft.vehicleId || ""}
              onChange={(e) => setDraft({ ...draft, vehicleId: e.target.value || undefined })}
              className="w-full bg-zinc-50 dark:bg-black/40 border border-zinc-300 dark:border-white/15 px-3 py-2 text-xs"
            >
              <option value="">Open Inquiry Modal (Default)</option>
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.year} {v.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-2 border-t border-zinc-200 dark:border-white/10">
        <button
          type="submit"
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#DA291C] hover:bg-[#b82015] text-white text-[10px] font-bold tracking-[0.16em] uppercase transition"
        >
          <Save className="w-3.5 h-3.5" />
          SAVE
        </button>
        <button
          type="button"
          disabled={total <= 1}
          onClick={() => onDelete(item.id)}
          title={total <= 1 ? "At least 1 slide required" : "Remove from Greatest Hits"}
          className="px-3 py-2 border border-red-500/40 text-red-500 hover:bg-red-500 hover:text-white disabled:opacity-35 transition"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </form>
  );
}

export function GreatestHitsEditor() {
  const {
    greatestHits,
    allVehicles,
    formatPrice,
    saveGreatestHit,
    deleteGreatestHit,
    reorderGreatestHits,
    resetGreatestHits,
    showToast
  } = useApp();

  const [newBrand, setNewBrand] = useState("Toyota");
  const [newTitle, setNewTitle] = useState("");
  const [newSubtitle, setNewSubtitle] = useState("GRADE 5A • JAPAN DIRECT IMPORT");
  const [newImage, setNewImage] = useState("/images/hero-supra.jpg");
  const [newVehicleId, setNewVehicleId] = useState("");
  const [uploadingNew, setUploadingNew] = useState(false);

  const handleBatchUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingNew(true);
    try {
      const list = Array.from(files);
      if (list.length === 1) {
        const res = await uploadCarMediaFile(list[0], "images");
        setNewImage(res.url);
        if (!newTitle.trim()) {
          const base = list[0].name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").toUpperCase();
          setNewTitle(base);
        }
        showToast("Car photo uploaded — click ADD CAR PIC to publish into Greatest Hits.");
      } else {
        for (const f of list) {
          const res = await uploadCarMediaFile(f, "images");
          const cleanName = f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").toUpperCase();
          await saveGreatestHit({
            id: `gh-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            brand: newBrand.trim() || "Nexora",
            title: cleanName || "ICONIC JAPAN SPEC",
            subtitle: newSubtitle.trim() || "GRADE 4.5 & 5A • YOKOHAMA DIRECT",
            image: res.url
          });
        }
      }
    } finally {
      setUploadingNew(false);
    }
  };

  const handleAddSingle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      showToast("Please enter a car title first.");
      return;
    }
    await saveGreatestHit({
      id: `gh-${Date.now()}`,
      brand: newBrand.trim() || "Toyota",
      title: newTitle.trim().toUpperCase(),
      subtitle: newSubtitle.trim().toUpperCase() || "GRADE 4.5 & 5A • JAPAN DIRECT",
      image: newImage,
      vehicleId: newVehicleId || undefined
    });
    setNewTitle("");
    setNewVehicleId("");
  };

  const handleMove = async (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= greatestHits.length) return;
    const copy = [...greatestHits];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    await reorderGreatestHits(copy);
  };

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0D] p-5">
        <div>
          <span className="text-[10px] font-bold tracking-[0.22em] text-[#DA291C] uppercase inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            HOMEPAGE SHOWCASE CAROUSEL
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-wide mt-0.5">
            GREATEST HITS CAR PICS MANAGER ({greatestHits.length})
          </h2>
          <p className="text-xs text-zinc-500 mt-1">
            Upload single or multiple car pictures, rename titles &amp; brand tags, change slot order, or replace any photo
            in the Homepage <strong>GREATEST HITS</strong> reel.
          </p>
        </div>
        <button
          type="button"
          onClick={() => resetGreatestHits()}
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.18em] uppercase hover:border-[#DA291C] hover:text-[#DA291C] transition shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          RESET TO DEFAULTS
        </button>
      </div>

      {/* Add / Upload Car Pic Panel */}
      <form
        onSubmit={handleAddSingle}
        className="border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#0B0B0D] p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-white/10 pb-3">
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase">
              ADD OR BATCH UPLOAD
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-wide">
              UPLOAD NEW CAR PIC TO GREATEST HITS
            </h3>
          </div>
          <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 bg-zinc-900 dark:bg-white text-white dark:text-black hover:bg-[#DA291C] dark:hover:bg-[#DA291C] dark:hover:text-white text-[10px] font-bold tracking-[0.18em] uppercase transition">
            <ImagePlus className="w-3.5 h-3.5" />
            {uploadingNew ? "UPLOADING..." : "UPLOAD CAR PIC(S)"}
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                handleBatchUpload(e.target.files);
                e.target.value = "";
              }}
            />
          </label>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-3 space-y-2.5">
            <div className="aspect-[16/11] bg-zinc-900 border border-zinc-300 dark:border-white/15 overflow-hidden">
              <img src={newImage} alt="New Greatest Hits car preview" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {STUDIO_PRESET_IMAGES.map((p) => (
                <button
                  key={p.url}
                  type="button"
                  onClick={() => setNewImage(p.url)}
                  className={`px-2 py-1 text-[9px] font-bold tracking-wider uppercase border transition ${
                    newImage === p.url
                      ? "bg-[#DA291C] text-white border-[#DA291C]"
                      : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-300 hover:border-[#DA291C]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-[10px] font-bold tracking-[0.16em] uppercase text-zinc-500 mb-1">
                QUICK FILL FROM INVENTORY CAR (OPTIONAL)
              </label>
              <select
                value={newVehicleId}
                onChange={(e) => {
                  const id = e.target.value;
                  setNewVehicleId(id);
                  const found = allVehicles.find((v) => v.id === id);
                  if (found) {
                    setNewBrand(found.brand);
                    setNewTitle(found.title);
                    setNewSubtitle(`GRADE ${found.grade} • ${found.chassis} • ${formatPrice(found.fobUsd)} FOB`);
                    setNewImage(found.image);
                  }
                }}
                className="w-full bg-zinc-50 dark:bg-black/40 border border-zinc-300 dark:border-white/15 px-3 py-2.5 text-xs"
              >
                <option value="">— Select existing vehicle to auto-fill —</option>
                {allVehicles.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.year} {v.title} ({v.brand})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold tracking-[0.16em] uppercase text-zinc-500 mb-1">
                BRAND NAME (SHOWN UNDER CARD)
              </label>
              <input
                type="text"
                value={newBrand}
                onChange={(e) => setNewBrand(e.target.value)}
                placeholder="NISSAN / TOYOTA / LEXUS"
                className="w-full bg-zinc-50 dark:bg-black/40 border border-zinc-300 dark:border-white/15 px-3 py-2.5 text-xs"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold tracking-[0.16em] uppercase text-zinc-500 mb-1">
                CAR TITLE
              </label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. 2024 TOYOTA LAND CRUISER 300 ZX"
                className="w-full bg-zinc-50 dark:bg-black/40 border border-zinc-300 dark:border-white/15 px-3 py-2.5 text-xs uppercase"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold tracking-[0.16em] uppercase text-zinc-500 mb-1">
                GRADE &amp; PRICE LINE
              </label>
              <input
                type="text"
                value={newSubtitle}
                onChange={(e) => setNewSubtitle(e.target.value)}
                placeholder="GRADE 5A • FJA300W • $78,900 FOB"
                className="w-full bg-zinc-50 dark:bg-black/40 border border-zinc-300 dark:border-white/15 px-3 py-2.5 text-xs"
              />
            </div>

            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#DA291C] hover:bg-[#b82015] text-white text-[11px] font-bold tracking-[0.18em] uppercase transition"
              >
                <Plus className="w-4 h-4" />
                ADD CAR PIC TO GREATEST HITS
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Existing Carousel Slots */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {greatestHits.map((item, idx) => (
          <HitSlotCard
            key={item.id}
            item={item}
            index={idx}
            total={greatestHits.length}
            vehicles={allVehicles}
            onSave={saveGreatestHit}
            onDelete={deleteGreatestHit}
            onMove={handleMove}
          />
        ))}
      </div>
    </section>
  );
}
