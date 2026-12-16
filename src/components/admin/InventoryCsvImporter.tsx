"use client";

import React, { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, FileUp, Loader2 } from "lucide-react";
import { parseInventoryCsvFiles, type InventoryCsvPreview } from "@/lib/inventoryCsv";
import { useApp } from "@/components/AppContext";

export function InventoryCsvImporter() {
  const { allVehicles, bulkImportVehicles } = useApp();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<InventoryCsvPreview | null>(null);
  const [selectedNames, setSelectedNames] = useState<string[]>([]);
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [importError, setImportError] = useState("");

  const handleFiles = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setSelectedNames(files.map((file) => file.name));
    setPreview(null);
    setImportError("");
    setProgress(0);

    if (files.length === 0) return;

    try {
      const contents = await Promise.all(files.map(async (file) => ({ name: file.name, text: await file.text() })));
      setPreview(parseInventoryCsvFiles(contents, allVehicles));
    } catch (error) {
      setImportError(error instanceof Error ? error.message : String(error));
    }
  };

  const handleImport = async () => {
    if (!preview || preview.errors.length > 0 || preview.vehicles.length === 0) return;
    setImporting(true);
    setImportError("");

    try {
      await bulkImportVehicles(preview.vehicles, (completed) => setProgress(completed));
      setPreview(null);
      setSelectedNames([]);
      if (inputRef.current) inputRef.current.value = "";
    } catch (error) {
      setImportError(error instanceof Error ? error.message : String(error));
    } finally {
      setImporting(false);
    }
  };

  return (
    <section className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4 sm:p-5 space-y-4">
      <div>
        <h3 className="font-display text-lg font-semibold uppercase tracking-wide">IMPORT INVENTORY CSV FILES</h3>
        <p className="text-xs text-zinc-500 mt-1">
          Select one or more inventory exports. Listings are categorized by model and published to the showroom.
        </p>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".csv,text/csv"
        multiple
        onChange={handleFiles}
        disabled={importing}
        aria-label="Choose inventory CSV files"
        className="block w-full text-xs text-zinc-500 file:mr-3 file:border-0 file:bg-[#DA291C] file:px-4 file:py-2.5 file:text-[10px] file:font-bold file:tracking-[0.14em] file:text-white file:uppercase hover:file:bg-[#b82015]"
      />

      {selectedNames.length > 0 && (
        <p className="text-[10px] text-zinc-500 break-words">{selectedNames.join(" • ")}</p>
      )}

      {preview && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[10px]">
            <div className="border border-zinc-200 dark:border-white/10 p-2">
              <strong className="block text-base">{preview.vehicles.length.toLocaleString()}</strong>
              READY TO PUBLISH
            </div>
            <div className="border border-zinc-200 dark:border-white/10 p-2">
              <strong className="block text-base">{preview.categories["JDM SPORTS"].toLocaleString()}</strong>
              JDM SPORTS
            </div>
            <div className="border border-zinc-200 dark:border-white/10 p-2">
              <strong className="block text-base">{preview.categories["LUXURY SEDANS"].toLocaleString()}</strong>
              LUXURY SEDANS
            </div>
            <div className="border border-zinc-200 dark:border-white/10 p-2">
              <strong className="block text-base">{preview.categories["SUV & 4X4"].toLocaleString()}</strong>
              SUV &amp; 4X4
            </div>
            <div className="border border-zinc-200 dark:border-white/10 p-2">
              <strong className="block text-base">
                {preview.missingImages.toLocaleString()} / {preview.missingPrices.toLocaleString()}
              </strong>
              NO IMAGE / PRICE
            </div>
          </div>

          {preview.errors.length > 0 ? (
            <div className="border border-amber-500/40 bg-amber-500/5 p-3 text-xs text-amber-700 dark:text-amber-300">
              <p className="flex items-center gap-2 font-semibold">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {preview.errors.length} rows need attention; nothing will be imported until corrected.
              </p>
              <ul className="mt-2 space-y-1">
                {preview.errors.slice(0, 8).map((error) => (
                  <li key={error}>{error}</li>
                ))}
                {preview.errors.length > 8 && <li>And {preview.errors.length - 8} more errors.</li>}
              </ul>
            </div>
          ) : (
            <p className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              {preview.totalRows.toLocaleString()} rows checked. Missing prices will show as “Ask for Quote”.
            </p>
          )}

          {importError && <p className="text-xs text-red-500 break-words">{importError}</p>}

          {importing && (
            <p className="text-xs text-zinc-500" role="status">
              Publishing {progress.toLocaleString()} / {preview.vehicles.length.toLocaleString()} listings…
            </p>
          )}

          <button
            type="button"
            onClick={handleImport}
            disabled={importing || preview.errors.length > 0 || preview.vehicles.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#DA291C] hover:bg-[#b82015] disabled:opacity-50 disabled:cursor-not-allowed text-white text-[10px] font-bold tracking-[0.14em] uppercase transition"
          >
            {importing ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileUp className="w-4 h-4" />}
            {importing ? "PUBLISHING..." : `PUBLISH ${preview.vehicles.length.toLocaleString()} LISTINGS`}
          </button>
        </div>
      )}
    </section>
  );
}
