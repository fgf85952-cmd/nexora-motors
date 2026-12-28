import type { Vehicle } from "@/types";
import { createAsyncSbtCatalog, type CompactSbtRecord } from "./asyncSbtCatalog";
import type { BodyStyleTag } from "./makerModelsData";

export type CompactDaihatsuRecord = CompactSbtRecord;

const DAIHATSU_TRUCKS = new Set(["DELTA TRUCK", "HIJET TRUCK"]);
const DAIHATSU_VANS = new Set(["ATRAI", "ATRAI WAGON", "HIJET", "HIJET CADDIE", "HIJET CARGO", "HIJET DECKVAN", "WAKE"]);
const DAIHATSU_SUVS = new Set(["BE-GO", "ROCKY", "TAFT", "TERIOS", "TERIOS KID"]);
const DAIHATSU_COUPES = new Set(["COPEN"]);

export function bodyStyleForDaihatsuModel(model: string): BodyStyleTag {
  if (DAIHATSU_TRUCKS.has(model) || model.includes("TRUCK")) return "Truck / Commercial";
  if (DAIHATSU_VANS.has(model)) return "MPV / Van";
  if (DAIHATSU_SUVS.has(model)) return "SUV / 4x4";
  if (DAIHATSU_COUPES.has(model)) return "Sports / Coupe";
  if (model === "BOON" || model === "THOR" || model === "SIRION" || model === "COO") return "Hatchback";
  return "Kei Car";
}

function categoryForDaihatsuModel(model: string, body: string): Vehicle["category"] {
  if (DAIHATSU_TRUCKS.has(model) || DAIHATSU_SUVS.has(model) || body === "SUV" || body === "Truck") {
    return "SUV & 4X4";
  }
  if (DAIHATSU_COUPES.has(model) || body === "Coupe" || body === "Convertible") {
    return "JDM SPORTS";
  }
  return "LUXURY SEDANS";
}

function bodyTypeForDaihatsuModel(model: string, body: string): Vehicle["bodyType"] {
  if (DAIHATSU_TRUCKS.has(model) || DAIHATSU_SUVS.has(model) || body === "SUV" || body === "Truck") {
    return "SUV";
  }
  if (body === "Convertible") return "Convertible";
  if (DAIHATSU_COUPES.has(model) || body === "Coupe") return "Coupe";
  if (body === "Hatchback" || body === "Station Wagon") return "Hatchback";
  return "Sedan";
}

export const daihatsuAsyncCatalog = createAsyncSbtCatalog({
  brandName: "Daihatsu",
  idPrefix: "daihatsu",
  jsonUrl: "/data/daihatsu-catalog.json",
  classifyCategory: categoryForDaihatsuModel,
  classifyBodyType: bodyTypeForDaihatsuModel,
  classifyBodyStyle: bodyStyleForDaihatsuModel
});

export const getDaihatsuPrimaryImage = daihatsuAsyncCatalog.getPrimaryImage;
export const expandDaihatsuRecord = daihatsuAsyncCatalog.expandRecord;
export const isDaihatsuCatalogLoaded = daihatsuAsyncCatalog.isLoaded;
export const ensureDaihatsuCatalogLoaded = daihatsuAsyncCatalog.ensureLoaded;
export const getDaihatsuRecords = daihatsuAsyncCatalog.getRecords;
