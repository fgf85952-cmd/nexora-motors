import type { Vehicle } from "@/types";
import { createAsyncSbtCatalog, type CompactSbtRecord } from "./asyncSbtCatalog";
import type { BodyStyleTag } from "./makerModelsData";

export type CompactToyotaRecord = CompactSbtRecord;

const TOYOTA_TRUCKS = new Set(["CAMROAD", "COASTER", "COROLLA VAN", "DYNA TRUCK", "HIACE TRUCK", "HILUX REVO"]);
const TOYOTA_VANS = new Set(["ALPHARD", "ALPHARD HYBRID", "ALPHARD PHEV", "COROLLA SPACIO", "NOAH", "VOXY", "VELLFIRE"]);
const TOYOTA_SUVS = new Set(["4RUNNER", "BLIZZARD", "C-HR", "COROLLA CROSS", "CROWN CROSSOVER", "CROWN ESTATE", "FJ CRUISER", "FORTUNER", "HARRIER", "LAND CRUISER 300 ZX", "LAND CRUISER PRADO", "RAIZE", "RAV4"]);
const TOYOTA_COUPES = new Set(["86", "GR 86", "ALTEZZA", "ARISTO", "BLADE", "CALDINA", "CELICA", "CHASER", "COROLLA LEVIN", "CRESTA", "SUPRA"]);

export function bodyStyleForToyotaModel(model: string): BodyStyleTag {
  if (TOYOTA_TRUCKS.has(model)) return "Truck / Commercial";
  if (TOYOTA_SUVS.has(model)) return "SUV / 4x4";
  if (TOYOTA_COUPES.has(model) && (model === "86" || model === "GR 86" || model === "CELICA" || model === "COROLLA LEVIN" || model === "SUPRA")) {
    return "Sports / Coupe";
  }
  if (model.includes("HYBRID") || model.includes("PHEV") || model === "AQUA" || model === "BZ4X" || model === "COROLLA FIELDER") {
    return "Hybrid";
  }
  if (TOYOTA_VANS.has(model)) return "MPV / Van";
  if (["ALLEX", "AURIS", "BB", "BLADE", "COROLLA FX", "COROLLA II", "COROLLA RUMION", "COROLLA RUNX", "COROLLA SPORT", "CORSA"].includes(model)) {
    return "Hatchback";
  }
  return "Sedan";
}

function categoryForToyotaModel(model: string, body: string): Vehicle["category"] {
  if (TOYOTA_TRUCKS.has(model) || TOYOTA_SUVS.has(model) || body === "SUV" || body === "Truck") {
    return "SUV & 4X4";
  }
  if (TOYOTA_COUPES.has(model) || body === "Coupe" || body === "Convertible") {
    return "JDM SPORTS";
  }
  return "LUXURY SEDANS";
}

function bodyTypeForToyotaModel(model: string, body: string): Vehicle["bodyType"] {
  if (TOYOTA_TRUCKS.has(model) || TOYOTA_SUVS.has(model) || body === "SUV" || body === "Truck") {
    return "SUV";
  }
  if (body === "Convertible") return "Convertible";
  if (model === "86" || model === "GR 86" || model === "CELICA" || model === "COROLLA LEVIN" || body === "Coupe") {
    return "Coupe";
  }
  if (["ALLEX", "AURIS", "BB", "BLADE", "COROLLA FX", "COROLLA II", "COROLLA RUMION", "COROLLA RUNX", "COROLLA SPORT", "CORSA"].includes(model) || body === "Hatchback" || body === "Station Wagon") {
    return "Hatchback";
  }
  return "Sedan";
}

export const toyotaAsyncCatalog = createAsyncSbtCatalog({
  brandName: "Toyota",
  idPrefix: "toyota",
  jsonUrl: "/data/toyota-catalog.json",
  classifyCategory: categoryForToyotaModel,
  classifyBodyType: bodyTypeForToyotaModel,
  classifyBodyStyle: bodyStyleForToyotaModel
});

export const getToyotaPrimaryImage = toyotaAsyncCatalog.getPrimaryImage;
export const expandToyotaRecord = toyotaAsyncCatalog.expandRecord;
export const isToyotaCatalogLoaded = toyotaAsyncCatalog.isLoaded;
export const ensureToyotaCatalogLoaded = toyotaAsyncCatalog.ensureLoaded;
export const getToyotaRecords = toyotaAsyncCatalog.getRecords;
