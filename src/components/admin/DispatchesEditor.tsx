"use client";

import React, { useState } from "react";
import { ImagePlus, RotateCcw, Save } from "lucide-react";
import { uploadCarMediaFile } from "@/lib/supabaseCars";
import type { NewsDispatchItem } from "@/types";
import { useApp } from "../AppContext";

const PRESET_IMAGES = [
  { label: "GR Supra Studio", value: "/images/hero-supra.jpg" },
  { label: "Land Cruiser 300 ZX", value: "/images/hero-landcruiser.jpg" },
  { label: "Lexus LC 500 Studio", value: "/images/car-lexus.jpg" },
  { label: "Civic Type R FL5", value: "/images/car-typer.jpg" },
  { label: "Toyota Crown RS", value: "/images/car-crown.jpg" },
  { label: "Yokohama Pier Yard", value: "/images/editorial-auction.jpg" },
  { label: "JDM Cockpit Detail", value: "/images/editorial-cockpit.jpg" }
];

function DispatchSlideCard({
  slide,
  index,
  onSave
}: {
  slide: NewsDispatchItem;
  index: number;
  onSave: (id: string, next: NewsDispatchItem) => void;
}) {
  const [draft, setDraft] = useState<NewsDispatchItem>(slide);
  const [fullTextInput, setFullTextInput] = useState(slide.fullText.join("\n\n"));
  const [uploading, setUploading] = useState(false);

  React.useEffect(() => {
    setDraft(slide);
    setFullTextInput(slide.fullText.join("\n\n"));
  }, [slide]);

  const handleImageUpload = async (file: File) => {
    setUploading(true);
    try {
      const res = await uploadCarMediaFile(file, "images");
      setDraft((prev) => ({ ...prev, image: res.url }));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const paragraphs = fullTextInput
      .split(/\n\s*\n|\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    onSave(draft.id, {
      ...draft,
      fullText: paragraphs.length > 0 ? paragraphs : [draft.summary]
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#0B0B0D] p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase">
            DISPATCH SLIDE 0{index + 1}
          </span>
          <h3 className="font-display text-2xl font-semibold uppercase tracking-wide">
            {draft.plateKicker} &bull; {draft.platePrimary} {draft.plateAccent}
          </h3>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#DA291C] hover:bg-[#b82015] text-white text-[10px] font-bold tracking-[0.18em] uppercase transition"
        >
          <Save className="w-3.5 h-3.5" />
          SAVE SLIDE 0{index + 1}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Picture Preview + Upload + Presets */}
        <div className="lg:col-span-4 space-y-3">
          <div className="relative aspect-[4/4.2] bg-[#191919] border border-zinc-200 dark:border-white/15 overflow-hidden">
            <img
              src={draft.image}
              alt={`${draft.platePrimary} preview`}
              className="w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-black/85" />
            <div className="absolute top-3 left-4 right-4 flex justify-between text-[9px] tracking-[0.18em] text-white/70 uppercase">
              <span>YOKOHAMA DISPATCH</span>
              <span>{draft.date}</span>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center px-5 select-none">
              <div className="w-full max-w-[190px] text-left">
                <span className="font-serif italic text-sm text-white/95 block mb-1">{draft.plateKicker}</span>
                <div className="w-full h-[1px] bg-white/80 mb-2" />
                <div className="flex items-baseline gap-2 font-display text-2xl font-bold tracking-[0.14em] uppercase">
                  <span className="text-zinc-100">{draft.platePrimary}</span>
                  <span className="text-[#EAB308]">{draft.plateAccent}</span>
                </div>
              </div>
            </div>
          </div>

          <label className="w-full cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.16em] uppercase hover:border-[#DA291C] transition">
            <ImagePlus className="w-3.5 h-3.5 text-[#DA291C]" />
            {uploading ? "UPLOADING IMAGE..." : "UPLOAD NEW SLIDE PIC"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImageUpload(file);
                e.target.value = "";
              }}
            />
          </label>

          <div>
            <label className="block text-[9px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
              OR SELECT STUDIO PRESET
            </label>
            <select
              value={PRESET_IMAGES.some((p) => p.value === draft.image) ? draft.image : ""}
              onChange={(e) => {
                if (e.target.value) setDraft((prev) => ({ ...prev, image: e.target.value }));
              }}
              className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/15"
            >
              <option value="">Custom Uploaded Image</option>
              {PRESET_IMAGES.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Right: All Text Fields */}
        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                TOP EYEBROW TAG
              </label>
              <input
                type="text"
                value={draft.tag}
                onChange={(e) => setDraft({ ...draft, tag: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">DATE STAMP</label>
              <input
                type="text"
                value={draft.date}
                onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                PLATE SMALL TEXT
              </label>
              <input
                type="text"
                value={draft.plateKicker}
                onChange={(e) => setDraft({ ...draft, plateKicker: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                PLATE PRIMARY WORD
              </label>
              <input
                type="text"
                value={draft.platePrimary}
                onChange={(e) => setDraft({ ...draft, platePrimary: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                PLATE GOLD ACCENT WORD
              </label>
              <input
                type="text"
                value={draft.plateAccent}
                onChange={(e) => setDraft({ ...draft, plateAccent: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
              MAIN HEADLINE (NEW LINE SUPPORTED)
            </label>
            <textarea
              rows={3}
              value={draft.headline}
              onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
            />
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
              SUMMARY PARAGRAPH
            </label>
            <textarea
              rows={3}
              value={draft.summary}
              onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                INQUIRY PREFILL MODEL
              </label>
              <input
                type="text"
                value={draft.inquiryModel}
                onChange={(e) => setDraft({ ...draft, inquiryModel: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                FULL READER BRIEFING (ONE PARAGRAPH PER LINE)
              </label>
              <textarea
                rows={3}
                value={fullTextInput}
                onChange={(e) => setFullTextInput(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

export function DispatchesEditor() {
  const { dispatches, updateDispatch, resetDispatches } = useApp();

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">
            EDITORIAL DISPATCHES &amp; FEATURED SLIDES (4 SLIDES)
          </h2>
          <p className="text-xs text-zinc-500">
            Change the picture, plate label, headline, summary, and full briefing text for all 4 homepage Dispatches
            carousel slides.
          </p>
        </div>

        <button
          type="button"
          onClick={resetDispatches}
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.16em] uppercase hover:border-[#DA291C] hover:text-[#DA291C] transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          RESET ALL 4 SLIDES TO DEFAULT
        </button>
      </div>

      <div className="space-y-5">
        {dispatches.map((slide, idx) => (
          <DispatchSlideCard key={slide.id} slide={slide} index={idx} onSave={updateDispatch} />
        ))}
      </div>
    </section>
  );
}
