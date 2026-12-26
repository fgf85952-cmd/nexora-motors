import type { CarMediaItem, Vehicle } from "@/types";
import type { BodyStyleTag } from "./makerModelsData";

export type SbtCompactTuple = [
  s: string,
  n: string,
  m: string,
  y: number,
  reg: string,
  k: number,
  ch: string,
  t: "A" | "M",
  f: "D" | "P" | "E" | "H",
  c: string,
  d: string,
  st: "LHD" | "RHD",
  seat: number,
  b: string,
  col: string,
  l: string,
  p: number,
  pt?: "c" | "d",
  v?: string,
  i?: string[]
];

export interface CompactSbtRecord {
  s: string;
  n: string;
  m: string;
  y: number;
  reg: string;
  k: number;
  ch: string;
  t: "A" | "M";
  f: "D" | "P" | "E" | "H";
  c: string;
  d: string;
  st: "LHD" | "RHD";
  seat: number;
  b: string;
  col: string;
  l: string;
  p: number;
  pt?: "c" | "d";
  v?: string;
  i?: string[];
}

const SBT_DEALER_PHOTO_BASE = "https://img.sbtjapan.com/dealercarphoto";
const SBT_CAR_PHOTO_BASE = "https://img.sbtjapan.com/img/carphoto";

const FUEL_LABEL: Record<CompactSbtRecord["f"], Vehicle["fuelType"]> = {
  D: "Diesel",
  P: "Petrol",
  E: "Electric",
  H: "Hybrid"
};

function buildPhotoUrl(rec: CompactSbtRecord, file: string): string {
  if (rec.pt === "c") {
    const suffix = rec.v ? `?v=${rec.v}&imwidth=640` : "";
    return `${SBT_CAR_PHOTO_BASE}/${rec.s}/normal/${file}${suffix}`;
  }
  const ver = rec.v || "20261226";
  return `${SBT_DEALER_PHOTO_BASE}/${rec.s}/${file}?v=${ver}&imwidth=640`;
}

function slotForFilename(file: string, index: number): CarMediaItem["slot"] {
  if (index === 0 || file.startsWith("f.")) return "Front View";
  if (file.startsWith("r.")) return "Rear View";
  if (file.includes("IN")) return "Interior";
  return "Gallery";
}

function unpackTuple(t: SbtCompactTuple): CompactSbtRecord {
  return {
    s: t[0],
    n: t[1],
    m: t[2],
    y: t[3],
    reg: t[4],
    k: t[5],
    ch: t[6],
    t: t[7],
    f: t[8],
    c: t[9],
    d: t[10],
    st: t[11],
    seat: t[12],
    b: t[13],
    col: t[14],
    l: t[15],
    p: t[16],
    ...(t[17] ? { pt: t[17], v: t[18], i: t[19] } : {})
  };
}

export interface AsyncSbtCatalogConfig {
  brandName: string;
  idPrefix: string;
  jsonUrl: string;
  classifyCategory: (model: string, body: string) => Vehicle["category"];
  classifyBodyType: (model: string, body: string) => Vehicle["bodyType"];
  classifyBodyStyle: (model: string) => BodyStyleTag;
}

export function createAsyncSbtCatalog(cfg: AsyncSbtCatalogConfig) {
  let records: CompactSbtRecord[] = [];
  let loaded = false;
  let pending: Promise<boolean> | null = null;

  const getPrimaryImage = (rec: CompactSbtRecord): string => {
    const file = rec.i && rec.i.length > 0 ? rec.i[0] : "f.jpg";
    const resolvedRec = rec.pt
      ? rec
      : { ...rec, pt: (rec.s.startsWith("D") ? "d" : "c") as "c" | "d" };
    return buildPhotoUrl(resolvedRec, file);
  };

  const getImageUrls = (rec: CompactSbtRecord): string[] => {
    const files = rec.i && rec.i.length > 0 ? rec.i : ["f.jpg"];
    const resolvedRec = rec.pt
      ? rec
      : { ...rec, pt: (rec.s.startsWith("D") ? "d" : "c") as "c" | "d" };
    return files.map((file) => buildPhotoUrl(resolvedRec, file));
  };

  const ensureLoaded = async (): Promise<boolean> => {
    if (loaded) return true;
    if (typeof window === "undefined") return false;
    if (pending) return pending;

    pending = fetch(cfg.jsonUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SbtCompactTuple[]>;
      })
      .then((tuples) => {
        records = tuples.map(unpackTuple);
        loaded = true;
        return true;
      })
      .catch(() => {
        pending = null;
        return false;
      });

    return pending;
  };

  const expandRecord = (rec: CompactSbtRecord, imageOverride?: string): Vehicle => {
    const primaryCsvImage = getPrimaryImage(rec);
    const resolvedMain =
      imageOverride !== undefined ? imageOverride || primaryCsvImage : primaryCsvImage;
    const csvGalleryUrls = getImageUrls(rec);

    const mediaGallery: CarMediaItem[] =
      imageOverride && imageOverride !== primaryCsvImage
        ? [{ id: `${rec.s}-override`, url: imageOverride, slot: "Front View" as const }]
        : csvGalleryUrls.map((url, idx) => ({
            id: `${rec.s}-${idx}`,
            url,
            slot: slotForFilename(rec.i?.[idx] || "", idx)
          }));

    const trans = rec.t === "M" ? "Manual" : "Automatic";
    const fuel = FUEL_LABEL[rec.f];
    const category = cfg.classifyCategory(rec.m, rec.b);
    const bodyLabel = cfg.classifyBodyStyle(rec.m);
    const city = rec.l.split(",")[0].trim() || rec.l;

    return {
      id: `${cfg.idPrefix}-${rec.s.toLowerCase()}`,
      brand: cfg.brandName,
      category,
      year: rec.y,
      title: rec.n,
      model: rec.m,
      stockId: rec.s,
      chassis: `${rec.ch} • ${rec.st}`,
      grade: rec.y >= 2022 ? "5" : rec.k <= 65000 ? "4.5" : "4",
      exteriorGrade: rec.y >= 2022 ? "A" : "B",
      interiorGrade: "A",
      mileageKm: rec.k,
      engine: `${rec.c} ${fuel}`,
      engineCc: rec.c,
      transmission: trans,
      fuelType: fuel,
      bodyType: cfg.classifyBodyType(rec.m, rec.b),
      drive: rec.d,
      seatingCapacity: rec.seat,
      color: rec.col,
      auctionHouse: rec.l.toUpperCase(),
      lotNumber: `STK #${rec.s}`,
      status: `READY • ${city.toUpperCase()}`,
      city,
      showroomLocation: rec.l,
      importStatus: `Ready Export Stock (${rec.st})`,
      fobUsd: rec.p,
      image: resolvedMain,
      mediaGallery: mediaGallery.length > 0 ? mediaGallery : undefined,
      description: `${rec.n} (${rec.s}) — ${rec.b || bodyLabel}, ${rec.c} ${fuel}, ${trans}, ${rec.d} (${rec.st}), ${rec.k.toLocaleString()} km, ${rec.col}, staged in ${rec.l}.`,
      notes: [
        `Stock ID: ${rec.s} (${rec.ch} • ${rec.st})`,
        `Yard Location: ${rec.l}`,
        `${rec.c} ${fuel} • ${trans} • ${rec.d}`,
        `Color: ${rec.col} • ${rec.seat} Seats • Reg: ${rec.reg}`
      ],
      publishStatus: "published"
    };
  };

  return {
    getRecords: () => records,
    isLoaded: () => loaded,
    ensureLoaded,
    getPrimaryImage,
    getImageUrls,
    expandRecord
  };
}
