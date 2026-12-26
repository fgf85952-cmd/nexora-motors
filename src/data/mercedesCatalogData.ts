import type { Vehicle } from "@/types";
import { createAsyncSbtCatalog, type CompactSbtRecord } from "./asyncSbtCatalog";
import type { BodyStyleTag } from "./makerModelsData";

export type CompactMercedesRecord = CompactSbtRecord;

const MERCEDES_TRUCKS = new Set(["ACTROS", "AROCS", "ATEGO", "AXOR", "X CLASS"]);
const MERCEDES_VANS = new Set(["SPRINTER", "V CLASS", "VANEO", "VIANO", "VITO", "R CLASS", "B CLASS"]);
const MERCEDES_SUVS = new Set([
  "G CLASS",
  "GELANDEWAGEN",
  "GL CLASS",
  "GLA CLASS",
  "GLB CLASS",
  "GLC CLASS",
  "GLE",
  "GLE CLASS",
  "GLK CLASS",
  "GLS CLASS",
  "M CLASS",
  "EQA CLASS",
  "EQB CLASS",
  "EQC CLASS",
  "EQE SUV CLASS"
]);
const MERCEDES_COUPES = new Set([
  "AMG",
  "GT CLASS",
  "SLS AMG",
  "SL CLASS",
  "SLC CLASS",
  "SLK CLASS",
  "CLE CLASS",
  "CLK CLASS",
  "CL CLASS"
]);
const MERCEDES_HATCH = new Set([
  "A CLASS",
  "CLA CLASS SHOOTINGBRAKE",
  "CLS CLASS SHOOTINGBRAKE",
  "C CLASS STATIONWAGON",
  "E CLASS STATIONWAGON"
]);

export function bodyStyleForMercedesModel(model: string): BodyStyleTag {
  if (MERCEDES_TRUCKS.has(model)) return "Truck / Commercial";
  if (MERCEDES_VANS.has(model)) return "MPV / Van";
  if (MERCEDES_SUVS.has(model)) return "SUV / 4x4";
  if (MERCEDES_COUPES.has(model)) return "Sports / Coupe";
  if (MERCEDES_HATCH.has(model)) return "Hatchback";
  return "Sedan";
}

function categoryForMercedesModel(model: string, body: string): Vehicle["category"] {
  if (MERCEDES_TRUCKS.has(model) || MERCEDES_SUVS.has(model) || body === "SUV") {
    return "SUV & 4X4";
  }
  if (MERCEDES_COUPES.has(model) || body === "Coupe" || body === "Convertible") {
    return "JDM SPORTS";
  }
  return "LUXURY SEDANS";
}

function bodyTypeForMercedesModel(model: string, body: string): Vehicle["bodyType"] {
  if (MERCEDES_TRUCKS.has(model) || MERCEDES_SUVS.has(model) || body === "SUV") return "SUV";
  if (body === "Convertible") return "Convertible";
  if (MERCEDES_COUPES.has(model) || body === "Coupe") return "Coupe";
  if (MERCEDES_HATCH.has(model) || body === "Hatchback" || body === "Station Wagon") {
    return "Hatchback";
  }
  return "Sedan";
}

export const mercedesAsyncCatalog = createAsyncSbtCatalog({
  brandName: "Mercedes",
  idPrefix: "mercedes",
  jsonUrl: "/data/mercedes-catalog.json",
  classifyCategory: categoryForMercedesModel,
  classifyBodyType: bodyTypeForMercedesModel,
  classifyBodyStyle: bodyStyleForMercedesModel
});

export const getMercedesPrimaryImage = mercedesAsyncCatalog.getPrimaryImage;
export const expandMercedesRecord = mercedesAsyncCatalog.expandRecord;
export const isMercedesCatalogLoaded = mercedesAsyncCatalog.isLoaded;
export const ensureMercedesCatalogLoaded = mercedesAsyncCatalog.ensureLoaded;
export const getMercedesRecords = mercedesAsyncCatalog.getRecords;
