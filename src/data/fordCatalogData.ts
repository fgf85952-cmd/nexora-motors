import type { Vehicle } from "@/types";
import { createAsyncSbtCatalog, type CompactSbtRecord } from "./asyncSbtCatalog";
import type { BodyStyleTag } from "./makerModelsData";

export type CompactFordRecord = CompactSbtRecord;

const FORD_TRUCKS = new Set(["EXPLORER SPORT TRAC", "F150", "F250", "F350", "RANGER"]);
const FORD_VANS = new Set(["TRANSIT", "TOURNEO"]);
const FORD_COUPES = new Set(["MUSTANG", "THUNDERBIRD"]);
const FORD_HATCH = new Set(["FESTIVA", "FOCUS"]);
const FORD_SEDANS = new Set(["ESCORT", "EVOS", "FUSION", "MONDEO", "TAURUS"]);

export function bodyStyleForFordModel(model: string, body?: string): BodyStyleTag {
  if (FORD_TRUCKS.has(model) || body === "Pick up" || body === "Truck") return "Truck / Commercial";
  if (FORD_VANS.has(model) || body === "Van") return "MPV / Van";
  if (FORD_COUPES.has(model) || body === "Coupe") return "Sports / Coupe";
  if (FORD_HATCH.has(model) || body === "Hatchback") return "Hatchback";
  if (FORD_SEDANS.has(model) || body === "Sedan") return "Sedan";
  return "SUV / 4x4";
}

function categoryForFordModel(model: string, body: string): Vehicle["category"] {
  if (FORD_COUPES.has(model) || body === "Coupe") return "JDM SPORTS";
  if (FORD_SEDANS.has(model) || FORD_HATCH.has(model) || FORD_VANS.has(model)) return "LUXURY SEDANS";
  return "SUV & 4X4";
}

function bodyTypeForFordModel(model: string, body: string): Vehicle["bodyType"] {
  if (FORD_COUPES.has(model) || body === "Coupe") return "Coupe";
  if (FORD_HATCH.has(model) || body === "Hatchback") return "Hatchback";
  if (FORD_SEDANS.has(model) || body === "Sedan") return "Sedan";
  return "SUV";
}

export const fordAsyncCatalog = createAsyncSbtCatalog({
  brandName: "Ford",
  idPrefix: "ford",
  jsonUrl: "/data/ford-catalog.json",
  classifyCategory: categoryForFordModel,
  classifyBodyType: bodyTypeForFordModel,
  classifyBodyStyle: bodyStyleForFordModel
});

export const getFordPrimaryImage = fordAsyncCatalog.getPrimaryImage;
export const expandFordRecord = fordAsyncCatalog.expandRecord;
export const isFordCatalogLoaded = fordAsyncCatalog.isLoaded;
export const ensureFordCatalogLoaded = fordAsyncCatalog.ensureLoaded;
export const getFordRecords = fordAsyncCatalog.getRecords;
