"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ImagePlus, Plus, RotateCcw, Search, Trash2 } from "lucide-react";
import { BRANDS } from "@/data/nexoraData";
import { expandCitroenRecord, getCitroenPrimaryImage, getCitroenRecords } from "@/data/citroenCatalogData";
import { expandDaihatsuRecord, getDaihatsuPrimaryImage, getDaihatsuRecords } from "@/data/daihatsuCatalogData";
import { expandFordRecord, getFordPrimaryImage, getFordRecords } from "@/data/fordCatalogData";
import { expandLandRoverRecord, getLandRoverPrimaryImage, getLandRoverRecords } from "@/data/landRoverCatalogData";
import { expandHinoRecord, getHinoPrimaryImage, getHinoRecords } from "@/data/hinoCatalogData";
import { expandHondaRecord, getHondaPrimaryImage, getHondaRecords } from "@/data/hondaCatalogData";
import { expandHyundaiRecord, getHyundaiPrimaryImage, getHyundaiRecords } from "@/data/hyundaiCatalogData";
import { expandIsuzuRecord, getIsuzuPrimaryImage, ISUZU_CSV_RECORDS } from "@/data/isuzuCatalogData";
import { expandJaguarRecord, getJaguarPrimaryImage, JAGUAR_CSV_RECORDS } from "@/data/jaguarCatalogData";
import { expandJeepRecord, getJeepPrimaryImage, JEEP_CSV_RECORDS } from "@/data/jeepCatalogData";
import { expandLexusRecord, getLexusPrimaryImage, LEXUS_CSV_RECORDS } from "@/data/lexusCatalogData";
import { expandMazdaRecord, getMazdaPrimaryImage, getMazdaRecords } from "@/data/mazdaCatalogData";
import { expandMercedesRecord, getMercedesPrimaryImage, getMercedesRecords } from "@/data/mercedesCatalogData";
import { expandMitsubishiRecord, getMitsubishiPrimaryImage, getMitsubishiRecords } from "@/data/mitsubishiCatalogData";
import { expandNissanRecord, getNissanPrimaryImage, getNissanRecords } from "@/data/nissanCatalogData";
import { expandToyotaRecord, getToyotaPrimaryImage, getToyotaRecords } from "@/data/toyotaCatalogData";
import {
  ensureCsvCatalogLoaded,
  isCsvCatalogAsyncBrand,
  isCsvCatalogLoaded,
  MAKER_MODELS,
  modelImageKey,
  stockImageKey,
  type MakerModelEntry
} from "@/data/makerModelsData";
import { uploadCarMediaFile } from "@/lib/supabaseCars";
import type { Vehicle } from "@/types";
import { useApp } from "../AppContext";
import { CarPhotoFrame } from "../CarPhotoFrame";

const MODEL_PAGE_SIZE = 16;
const STOCK_PAGE_SIZE = 12;

export function BrandsCatalogEditor({
  onPrefillUpload
}: {
  onPrefillUpload: (draftVehicle: Vehicle) => void;
}) {
  const { allVehicles, modelImages, updateModelImage, removeModelImage, formatPrice } = useApp();
  const [selectedBrandId, setSelectedBrandId] = useState<string>("Jaguar");
  const [search, setSearch] = useState("");
  const [onlyPending, setOnlyPending] = useState(false);
  const [modelPage, setModelPage] = useState(1);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  // Jaguar individual 585-car stock manager controls
  const [stockSearch, setStockSearch] = useState("");
  const [stockModelFilter, setStockModelFilter] = useState("ALL");
  const [stockPage, setStockPage] = useState(1);

  const activeBrand = BRANDS.find((b) => b.id === selectedBrandId) || BRANDS[0];
  const models = useMemo(() => MAKER_MODELS[activeBrand.id] || [], [activeBrand.id]);
  const [csvRev, setCsvRev] = useState(0);

  useEffect(() => {
    if (!isCsvCatalogAsyncBrand(activeBrand.id) || isCsvCatalogLoaded(activeBrand.id)) return;
    let cancelled = false;
    ensureCsvCatalogLoaded(activeBrand.id).finally(() => {
      if (!cancelled) setCsvRev((r) => r + 1);
    });
    return () => {
      cancelled = true;
    };
  }, [activeBrand.id]);

  const brandPublishedCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const v of allVehicles) {
      if (v.publishStatus === "draft") continue;
      const k = v.brand.toLowerCase();
      map[k] = (map[k] || 0) + 1;
    }
    return map;
  }, [allVehicles]);

  const filteredModels = useMemo(() => {
    const q = search.trim().toLowerCase();
    return models.filter((m) => {
      const mKey = modelImageKey(activeBrand.id, m.name);
      const currentImg = modelImages[mKey] || m.image;
      if (onlyPending && currentImg) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.chassisPrefix.toLowerCase().includes(q) ||
        m.bodyStyle.toLowerCase().includes(q)
      );
    });
  }, [models, search, onlyPending, modelImages, activeBrand.id]);

  const totalModelPages = Math.max(1, Math.ceil(filteredModels.length / MODEL_PAGE_SIZE));
  const safeModelPage = Math.min(modelPage, totalModelPages);
  const pagedModels = useMemo(
    () => filteredModels.slice((safeModelPage - 1) * MODEL_PAGE_SIZE, safeModelPage * MODEL_PAGE_SIZE),
    [filteredModels, safeModelPage]
  );

  // Imported Jaguar (585), Jeep (400), Lexus (3,372), Isuzu (1,756), Toyota (9,905), Honda (29,750), Mercedes (11,789) & Hyundai (30,798) CSV pools
  const csvPool = useMemo(() => {
    const pools: Record<
      string,
      {
        records: { s: string; n: string; m: string; y: number; c: string; l: string; p: number }[];
        getPrimary: (rec: never) => string;
        expand: (rec: never, img?: string) => Vehicle;
        defaultMileage: number;
      }
    > = {
      Jaguar: {
        records: JAGUAR_CSV_RECORDS,
        getPrimary: getJaguarPrimaryImage as (rec: never) => string,
        expand: expandJaguarRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      Jeep: {
        records: JEEP_CSV_RECORDS,
        getPrimary: getJeepPrimaryImage as (rec: never) => string,
        expand: expandJeepRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      Lexus: {
        records: LEXUS_CSV_RECORDS,
        getPrimary: getLexusPrimaryImage as (rec: never) => string,
        expand: expandLexusRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      Isuzu: {
        records: ISUZU_CSV_RECORDS,
        getPrimary: getIsuzuPrimaryImage as (rec: never) => string,
        expand: expandIsuzuRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      Toyota: {
        records: getToyotaRecords(),
        getPrimary: getToyotaPrimaryImage as (rec: never) => string,
        expand: expandToyotaRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      Nissan: {
        records: getNissanRecords(),
        getPrimary: getNissanPrimaryImage as (rec: never) => string,
        expand: expandNissanRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      Mazda: {
        records: getMazdaRecords(),
        getPrimary: getMazdaPrimaryImage as (rec: never) => string,
        expand: expandMazdaRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      Mitsubishi: {
        records: getMitsubishiRecords(),
        getPrimary: getMitsubishiPrimaryImage as (rec: never) => string,
        expand: expandMitsubishiRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      Daihatsu: {
        records: getDaihatsuRecords(),
        getPrimary: getDaihatsuPrimaryImage as (rec: never) => string,
        expand: expandDaihatsuRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      Honda: {
        records: getHondaRecords(),
        getPrimary: getHondaPrimaryImage as (rec: never) => string,
        expand: expandHondaRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      Hyundai: {
        records: getHyundaiRecords(),
        getPrimary: getHyundaiPrimaryImage as (rec: never) => string,
        expand: expandHyundaiRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      Mercedes: {
        records: getMercedesRecords(),
        getPrimary: getMercedesPrimaryImage as (rec: never) => string,
        expand: expandMercedesRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      Citroen: {
        records: getCitroenRecords(),
        getPrimary: getCitroenPrimaryImage as (rec: never) => string,
        expand: expandCitroenRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      Hino: {
        records: getHinoRecords(),
        getPrimary: getHinoPrimaryImage as (rec: never) => string,
        expand: expandHinoRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      Ford: {
        records: getFordRecords(),
        getPrimary: getFordPrimaryImage as (rec: never) => string,
        expand: expandFordRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      },
      "Land Rover": {
        records: getLandRoverRecords(),
        getPrimary: getLandRoverPrimaryImage as (rec: never) => string,
        expand: expandLandRoverRecord as (rec: never, img?: string) => Vehicle,
        defaultMileage: 0
      }
    };
    const cfg = pools[activeBrand.id];
    if (!cfg) return [];
    return cfg.records.map((rec) => {
      const k = "k" in rec && typeof (rec as { k?: number }).k === "number" ? (rec as { k: number }).k : cfg.defaultMileage;
      return {
        s: rec.s,
        n: rec.n,
        m: rec.m,
        y: rec.y,
        k,
        c: rec.c,
        l: rec.l,
        p: rec.p,
        csvPrimary: cfg.getPrimary(rec as never),
        toVehicle: (img?: string) => cfg.expand(rec as never, img)
      };
    });
  }, [activeBrand.id, csvRev]);

  const filteredCsvCars = useMemo(() => {
    if (csvPool.length === 0) return [];
    const q = stockSearch.trim().toLowerCase();
    return csvPool.filter((rec) => {
      if (stockModelFilter !== "ALL" && rec.m !== stockModelFilter) return false;
      if (!q) return true;
      return (
        rec.s.toLowerCase().includes(q) ||
        rec.n.toLowerCase().includes(q) ||
        rec.l.toLowerCase().includes(q) ||
        String(rec.y).includes(q)
      );
    });
  }, [csvPool, stockSearch, stockModelFilter]);

  const totalStockPages = Math.max(1, Math.ceil(filteredCsvCars.length / STOCK_PAGE_SIZE));
  const safeStockPage = Math.min(stockPage, totalStockPages);
  const pagedCsvCars = useMemo(
    () => filteredCsvCars.slice((safeStockPage - 1) * STOCK_PAGE_SIZE, safeStockPage * STOCK_PAGE_SIZE),
    [filteredCsvCars, safeStockPage]
  );

  const handleUploadForModel = async (m: MakerModelEntry, file: File) => {
    const key = modelImageKey(activeBrand.id, m.name);
    setUploadingKey(key);
    try {
      const res = await uploadCarMediaFile(file, "images");
      await updateModelImage(activeBrand.id, m.name, res.url);
    } finally {
      setUploadingKey(null);
    }
  };

  const handleUploadForStock = async (stock: string, modelName: string, file: File) => {
    const key = stockImageKey(stock);
    setUploadingKey(key);
    try {
      const res = await uploadCarMediaFile(file, "images");
      await updateModelImage("stock", stock, res.url);
      if (!modelImages[modelImageKey("Jaguar", modelName)]) {
        // leave model default untouched unless user sets it explicitly
      }
    } finally {
      setUploadingKey(null);
    }
  };

  const buildPrefillFromModel = (m: MakerModelEntry): Vehicle => ({
    id: `veh-${Date.now()}`,
    brand: activeBrand.name,
    category: m.bodyType,
    year: 2023,
    title: `${activeBrand.name.toUpperCase()} ${m.name}`,
    model: m.name,
    chassis: m.chassisPrefix,
    grade: "4.5",
    exteriorGrade: "A",
    interiorGrade: "A",
    mileageKm: 24000,
    engine: m.engineSample,
    transmission: m.transmissionSample,
    drive: m.driveSample,
    color: "Factory Finish",
    auctionHouse: "YOKOHAMA YARD",
    lotNumber: "STK #NEW",
    status: "IN YOKOHAMA YARD",
    fobUsd: m.baseFobUsd,
    sellingPrice: m.baseFobUsd,
    image: modelImages[modelImageKey(activeBrand.id, m.name)] || m.image || "",
    description: `${activeBrand.name} ${m.name} (${m.chassisPrefix}) — ${m.engineSample}, ${m.transmissionSample}.`,
    notes: [`Chassis: ${m.chassisPrefix}`, `Powertrain: ${m.engineSample}`],
    publishStatus: "published"
  });

  return (
    <section className="space-y-6">
      {/* Brand Picker Grid (All 24 Makers) */}
      <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase">
              24 MAKERS &bull; MODEL PIC UPLOADER
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-wide">
              UPLOAD PICS BY BRAND &amp; MODEL
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Select any brand below (e.g. Jaguar with 585 CSV cars, Jeep with 400 CSV cars, or Toyota with 87 models)
              to upload photos per model or publish individual cars to live inventory.
            </p>
          </div>
          <Link
            href={`/brands/${activeBrand.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-zinc-900 dark:bg-white text-white dark:text-black text-[10px] font-bold tracking-[0.18em] uppercase hover:bg-[#DA291C] dark:hover:bg-[#DA291C] dark:hover:text-white transition"
          >
            VIEW {activeBrand.name.toUpperCase()} SHOWROOM
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {BRANDS.map((b) => {
            const active = b.id === activeBrand.id;
            const mCount = (MAKER_MODELS[b.id] || []).length;
            const liveCount = brandPublishedCounts[b.id.toLowerCase()] || 0;
            return (
              <button
                key={b.slug}
                type="button"
                onClick={() => {
                  setSelectedBrandId(b.id);
                  setSearch("");
                  setModelPage(1);
                  setStockSearch("");
                  setStockModelFilter("ALL");
                  setStockPage(1);
                }}
                className={`px-3 py-2 text-[10px] font-bold tracking-[0.12em] uppercase border transition ${
                  active
                    ? "bg-[#DA291C] text-white border-[#DA291C]"
                    : "bg-zinc-50 dark:bg-black/40 border-zinc-200 dark:border-white/10 hover:border-[#DA291C]"
                }`}
              >
                {b.name} (
                {b.id === "Jaguar"
                  ? "585 CARS"
                  : b.id === "Jeep"
                    ? "400 CARS"
                    : b.id === "Lexus"
                      ? "3,372 CARS"
                      : b.id === "Isuzu"
                        ? "1,756 CARS"
                        : b.id === "Toyota"
                          ? `${mCount} MOD • 9,905 CSV`
                          : b.id === "Honda"
                            ? `${mCount} MOD • 2,536 CSV`
                            : b.id === "Mercedes"
                              ? `${mCount} MOD • 11,789 CSV`
                              : b.id === "Hyundai"
                                ? `${mCount} MOD • 30,798 CSV`
                                : `${mCount} MOD${liveCount ? ` • ${liveCount}` : ""}`}
                )
              </button>
            );
          })}
        </div>
      </div>

      {/* Model Filter Controls */}
      <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setModelPage(1);
            }}
            placeholder={`Search ${activeBrand.name} models or chassis...`}
            className="w-full pl-9 pr-3 py-2 text-xs bg-zinc-50 dark:bg-black/40 border border-zinc-300 dark:border-white/15 focus:outline-none focus:border-[#DA291C]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={onlyPending}
              onChange={(e) => {
                setOnlyPending(e.target.checked);
                setModelPage(1);
              }}
              className="accent-[#DA291C]"
            />
            <span className="text-[10px] font-bold tracking-wider uppercase">PENDING PICS ONLY</span>
          </label>
          <span className="text-[10px] font-mono text-zinc-500">
            {filteredModels.length} MODELS IN {activeBrand.name.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Model Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {pagedModels.map((m) => {
          const mKey = modelImageKey(activeBrand.id, m.name);
          const customUrl = modelImages[mKey];
          const displayImg = customUrl || m.image;
          const isUploading = uploadingKey === mKey;

          return (
            <div
              key={m.name}
              className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-32 bg-zinc-950 overflow-hidden">
                  <CarPhotoFrame src={displayImg} alt={`${activeBrand.name} ${m.name}`} compact />
                  <span className="absolute top-2 left-2 px-2 py-0.5 bg-black/80 text-white text-[9px] font-bold uppercase tracking-wider">
                    {m.bodyStyle}
                  </span>
                  <span className="absolute top-2 right-2 px-2 py-0.5 bg-black/80 text-white text-[9px] font-mono">
                    {m.lotsCount} LOTS
                  </span>
                </div>
                <div className="p-3.5 space-y-1">
                  <span className="text-[9px] font-bold tracking-[0.16em] text-[#DA291C] uppercase block">
                    {m.bodyType}
                  </span>
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide">{m.name}</h3>
                  <p className="text-[10px] text-zinc-500 truncate">
                    {m.chassisPrefix} &bull; {m.engineSample}
                  </p>
                </div>
              </div>

              <div className="p-3.5 pt-0 space-y-2">
                <div className="flex items-center gap-1.5">
                  <label className="flex-1 cursor-pointer inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#DA291C] hover:bg-[#b82015] text-white text-[10px] font-bold tracking-[0.14em] uppercase transition">
                    <ImagePlus className="w-3.5 h-3.5" />
                    {isUploading ? "UPLOADING..." : displayImg ? "CHANGE PIC" : "UPLOAD PIC"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleUploadForModel(m, file);
                        e.target.value = "";
                      }}
                    />
                  </label>
                  {customUrl && (
                    <button
                      type="button"
                      onClick={() => removeModelImage(activeBrand.id, m.name)}
                      title="Reset uploaded photo"
                      className="px-2.5 py-2 border border-zinc-300 dark:border-white/20 hover:border-red-500 hover:text-red-500 transition"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onPrefillUpload(buildPrefillFromModel(m))}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.14em] uppercase hover:border-[#DA291C] hover:text-[#DA291C] transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  PUBLISH FULL UNIT
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {totalModelPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
          <span className="text-zinc-500">
            Page <strong>{safeModelPage}</strong> of <strong>{totalModelPages}</strong>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safeModelPage <= 1}
              onClick={() => setModelPage((p) => Math.max(1, p - 1))}
              className="px-4 py-2 border border-zinc-300 dark:border-white/20 text-[10px] font-bold uppercase disabled:opacity-40"
            >
              PREV
            </button>
            <button
              type="button"
              disabled={safeModelPage >= totalModelPages}
              onClick={() => setModelPage((p) => Math.min(totalModelPages, p + 1))}
              className="px-4 py-2 border border-zinc-300 dark:border-white/20 text-[10px] font-bold uppercase disabled:opacity-40"
            >
              NEXT
            </button>
          </div>
        </div>
      )}

      {/* Imported CSV Pool Individual Stock Manager (Jaguar & Jeep) */}
      {csvPool.length > 0 && (
        <div className="border border-[#DA291C]/40 bg-white dark:bg-[#0B0B0B] p-5 sm:p-6 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-zinc-200 dark:border-white/10 pb-4">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase">
                IMPORTED {activeBrand.name.toUpperCase()} CSV POOL ({csvPool.length} VEHICLES)
              </span>
              <h3 className="font-display text-2xl font-semibold uppercase tracking-wide">
                INDIVIDUAL {activeBrand.name.toUpperCase()} STOCK PICS &amp; LISTINGS
              </h3>
              <p className="text-xs text-zinc-500">
                Upload a photo specifically for any Stock ID, or click &ldquo;OPEN WIZARD&rdquo; to attach gallery
                photos &amp; publish as a featured showcase car.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={stockSearch}
                  onChange={(e) => {
                    setStockSearch(e.target.value);
                    setStockPage(1);
                  }}
                  placeholder="Stock ID, year, city..."
                  className="pl-8 pr-3 py-2 text-xs bg-zinc-50 dark:bg-black/40 border border-zinc-300 dark:border-white/15"
                />
              </div>
              <select
                value={stockModelFilter}
                onChange={(e) => {
                  setStockModelFilter(e.target.value);
                  setStockPage(1);
                }}
                aria-label={`Filter ${activeBrand.name} model`}
                className="px-3 py-2 text-xs bg-zinc-50 dark:bg-black/40 border border-zinc-300 dark:border-white/15"
              >
                <option value="ALL">
                  ALL {models.length} MODELS ({csvPool.length})
                </option>
                {models
                  .filter((jm) => csvPool.some((c) => c.m === jm.name.toUpperCase()))
                  .map((jm) => (
                    <option key={jm.name} value={jm.name}>
                      {jm.name} ({jm.lotsCount})
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {pagedCsvCars.map((rec) => {
              const sKey = stockImageKey(rec.s);
              const perStockUrl = modelImages[sKey];
              const fallbackModelUrl =
                modelImages[modelImageKey(activeBrand.id, rec.m)] ||
                models.find((jm) => jm.name.toUpperCase() === rec.m)?.image ||
                "";
              const previewUrl = perStockUrl || rec.csvPrimary || fallbackModelUrl;
              const isUploading = uploadingKey === sKey;

              return (
                <div
                  key={rec.s}
                  className="border border-zinc-200 dark:border-white/10 p-3.5 flex gap-3.5 items-center bg-zinc-50 dark:bg-black/40"
                >
                  <div className="w-28 h-20 bg-zinc-950 shrink-0 overflow-hidden">
                    <CarPhotoFrame src={previewUrl} alt={rec.n} compact />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9px] font-mono font-bold text-[#DA291C]">{rec.s}</span>
                      <span className="text-[10px] font-bold">
                        {rec.p > 0 ? formatPrice(rec.p) : "ASK QUOTE"}
                      </span>
                    </div>
                    <h4 className="font-display text-sm font-semibold uppercase truncate">{rec.n}</h4>
                    <p className="text-[10px] text-zinc-500 truncate">
                      {rec.k.toLocaleString()} km &bull; {rec.c} &bull; {rec.l}
                    </p>
                    <div className="flex items-center gap-1.5 pt-1">
                      <label className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 bg-[#DA291C] hover:bg-[#b82015] text-white text-[9px] font-bold uppercase tracking-wider">
                        <ImagePlus className="w-3 h-3" />
                        {isUploading ? "..." : previewUrl ? "CHANGE" : "UPLOAD PIC"}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleUploadForStock(rec.s, rec.m, f);
                            e.target.value = "";
                          }}
                        />
                      </label>
                      {perStockUrl && (
                        <button
                          type="button"
                          onClick={() => removeModelImage("stock", rec.s)}
                          title="Clear stock photo"
                          className="p-1 border border-zinc-300 dark:border-white/20 text-zinc-400 hover:text-red-500"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onPrefillUpload(rec.toVehicle(previewUrl))}
                        className="px-2.5 py-1 border border-zinc-300 dark:border-white/20 text-[9px] font-bold uppercase hover:border-[#DA291C]"
                      >
                        OPEN WIZARD
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {totalStockPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-200 dark:border-white/10 text-xs">
              <span className="text-zinc-500">
                Page <strong>{safeStockPage}</strong> of <strong>{totalStockPages}</strong> ({filteredCsvCars.length} cars)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safeStockPage <= 1}
                  onClick={() => setStockPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1.5 border border-zinc-300 dark:border-white/20 text-[10px] font-bold uppercase disabled:opacity-40"
                >
                  PREV
                </button>
                <button
                  type="button"
                  disabled={safeStockPage >= totalStockPages}
                  onClick={() => setStockPage((p) => Math.min(totalStockPages, p + 1))}
                  className="px-3 py-1.5 border border-zinc-300 dark:border-white/20 text-[10px] font-bold uppercase disabled:opacity-40"
                >
                  NEXT
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
