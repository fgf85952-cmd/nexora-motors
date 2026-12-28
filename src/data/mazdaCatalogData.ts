import type { Vehicle } from "@/types";
import { createAsyncSbtCatalog, type CompactSbtRecord } from "./asyncSbtCatalog";
import type { BodyStyleTag } from "./makerModelsData";

export type CompactMazdaRecord = CompactSbtRecord;

const MAZDA_TRUCKS = new Set(["BONGO BRAWNY TRUCK", "BONGO TRUCK", "BT-50", "SCRUM TRUCK", "TITAN", "TITAN DASH"]);
const MAZDA_VANS = new Set(["BIANTE", "BONGO BRAWNY VAN", "BONGO FRIENDEE", "BONGO VAN", "MPV", "PREMACY", "SCRUM VAN", "SCRUM WAGON"]);
const MAZDA_SUVS = new Set(["CX-3", "CX-30", "CX-5", "CX-60", "CX-7", "CX-8", "CX-80", "MX-30", "TRIBUTE"]);
const MAZDA_COUPES = new Set(["ROADSTER", "ROADSTER RF", "RX-7", "RX-8"]);
const MAZDA_KEI = new Set(["AZ WAGON", "AZ OFFROAD", "CAROL", "FLAIR", "FLAIR CROSSOVER", "FLAIR WAGON", "SCRUM", "SPIANO"]);

export function bodyStyleForMazdaModel(model: string): BodyStyleTag {
  if (MAZDA_TRUCKS.has(model) || model.includes("TRUCK")) return "Truck / Commercial";
  if (MAZDA_VANS.has(model)) return "MPV / Van";
  if (MAZDA_SUVS.has(model)) return "SUV / 4x4";
  if (MAZDA_COUPES.has(model)) return "Sports / Coupe";
  if (MAZDA_KEI.has(model)) return "Kei Car";
  if (model.includes("HYBRID") || model === "MX-30") return "Hybrid";
  if (model === "DEMIO" || model === "MAZDA2" || model === "AXELA" || model === "MAZDA3" || model === "VERISA") {
    return "Hatchback";
  }
  return "Sedan";
}

function categoryForMazdaModel(model: string, body: string): Vehicle["category"] {
  if (MAZDA_TRUCKS.has(model) || MAZDA_SUVS.has(model) || body === "SUV" || body === "Truck") {
    return "SUV & 4X4";
  }
  if (MAZDA_COUPES.has(model) || body === "Coupe" || body === "Convertible") {
    return "JDM SPORTS";
  }
  return "LUXURY SEDANS";
}

function bodyTypeForMazdaModel(model: string, body: string): Vehicle["bodyType"] {
  if (MAZDA_TRUCKS.has(model) || MAZDA_SUVS.has(model) || body === "SUV" || body === "Truck") return "SUV";
  if (body === "Convertible") return "Convertible";
  if (MAZDA_COUPES.has(model) || body === "Coupe") return "Coupe";
  if (body === "Hatchback" || body === "Station Wagon" || model === "DEMIO" || model === "AXELA") {
    return "Hatchback";
  }
  return "Sedan";
}

export const mazdaAsyncCatalog = createAsyncSbtCatalog({
  brandName: "Mazda",
  idPrefix: "mazda",
  jsonUrl: "/data/mazda-catalog.json",
  classifyCategory: categoryForMazdaModel,
  classifyBodyType: bodyTypeForMazdaModel,
  classifyBodyStyle: bodyStyleForMazdaModel
});

export const getMazdaPrimaryImage = mazdaAsyncCatalog.getPrimaryImage;
export const expandMazdaRecord = mazdaAsyncCatalog.expandRecord;
export const isMazdaCatalogLoaded = mazdaAsyncCatalog.isLoaded;
export const ensureMazdaCatalogLoaded = mazdaAsyncCatalog.ensureLoaded;
export const getMazdaRecords = mazdaAsyncCatalog.getRecords;
