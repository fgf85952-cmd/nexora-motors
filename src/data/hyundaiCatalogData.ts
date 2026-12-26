import type { Vehicle } from "@/types";
import { createAsyncSbtCatalog, type CompactSbtRecord } from "./asyncSbtCatalog";
import type { BodyStyleTag } from "./makerModelsData";

export type CompactHyundaiRecord = CompactSbtRecord;

const HYUNDAI_TRUCKS = new Set(["PORTER", "PORTER II", "MIGHTY"]);
const HYUNDAI_VANS = new Set(["GRAND STAREX", "STAREX", "STARIA", "SOLATI", "COUNTY"]);
const HYUNDAI_SUVS = new Set([
  "SANTA FE",
  "TUCSON",
  "PALISADE",
  "KONA",
  "MAXCRUZ",
  "VENUE",
  "VERACRUZ",
  "IX35",
  "IX25",
  "CASPER"
]);

export function bodyStyleForHyundaiModel(model: string): BodyStyleTag {
  if (HYUNDAI_TRUCKS.has(model)) return "Truck / Commercial";
  if (HYUNDAI_VANS.has(model)) return "MPV / Van";
  if (HYUNDAI_SUVS.has(model)) return "SUV / 4x4";
  if (model === "VELOSTER") return "Sports / Coupe";
  if (model === "IONIQ") return "Hybrid";
  if (model === "I30" || model === "I10") return "Hatchback";
  return "Sedan";
}

function categoryForHyundaiModel(model: string, body: string): Vehicle["category"] {
  if (HYUNDAI_TRUCKS.has(model) || HYUNDAI_SUVS.has(model) || body === "SUV") {
    return "SUV & 4X4";
  }
  if (model === "VELOSTER" || body === "Coupe") return "JDM SPORTS";
  return "LUXURY SEDANS";
}

function bodyTypeForHyundaiModel(model: string, body: string): Vehicle["bodyType"] {
  if (HYUNDAI_TRUCKS.has(model) || HYUNDAI_SUVS.has(model) || body === "SUV") return "SUV";
  if (model === "VELOSTER" || body === "Coupe") return "Coupe";
  if (model === "I30" || model === "I10" || body === "Hatchback" || body === "Station Wagon") {
    return "Hatchback";
  }
  return "Sedan";
}

export const hyundaiAsyncCatalog = createAsyncSbtCatalog({
  brandName: "Hyundai",
  idPrefix: "hyundai",
  jsonUrl: "/data/hyundai-catalog.json",
  classifyCategory: categoryForHyundaiModel,
  classifyBodyType: bodyTypeForHyundaiModel,
  classifyBodyStyle: bodyStyleForHyundaiModel
});

export const getHyundaiPrimaryImage = hyundaiAsyncCatalog.getPrimaryImage;
export const expandHyundaiRecord = hyundaiAsyncCatalog.expandRecord;
export const isHyundaiCatalogLoaded = hyundaiAsyncCatalog.isLoaded;
export const ensureHyundaiCatalogLoaded = hyundaiAsyncCatalog.ensureLoaded;
export const getHyundaiRecords = hyundaiAsyncCatalog.getRecords;
