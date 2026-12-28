import type { Vehicle } from "@/types";
import { createAsyncSbtCatalog, type CompactSbtRecord } from "./asyncSbtCatalog";
import type { BodyStyleTag } from "./makerModelsData";

export type CompactMitsubishiRecord = CompactSbtRecord;

const MITSUBISHI_TRUCKS = new Set(["CANTER", "CANTER GUTS", "FUSO FIGHTER", "L200", "MINICAB TRUCK", "STRADA", "TRITON"]);
const MITSUBISHI_VANS = new Set(["DELICA", "DELICA CARGO", "DELICA D:2", "DELICA D:3", "DELICA D:5", "DELICA SPACE GEAR", "DELICA VAN", "GRANDIS", "MINICAB VAN", "TOWN BOX"]);
const MITSUBISHI_SUVS = new Set(["AIRTREK", "CHALLENGER", "ECLIPSE CROSS", "OUTLANDER", "OUTLANDER PHEV", "PAJERO", "PAJERO IO", "PAJERO JUNIOR", "PAJERO MINI", "RVR"]);
const MITSUBISHI_COUPES = new Set(["ECLIPSE", "FTO", "GTO", "LANCER EVOLUTION"]);
const MITSUBISHI_KEI = new Set(["DELICA MINI", "EK CUSTOM", "EK SPACE", "EK SPACE CUSTOM", "EK WAGON", "EK X", "EK X EV", "EK X SPACE", "I", "i-MiEV", "MINICA", "TOPPO"]);

export function bodyStyleForMitsubishiModel(model: string): BodyStyleTag {
  if (MITSUBISHI_TRUCKS.has(model) || model.includes("TRUCK") || model.includes("CANTER")) {
    return "Truck / Commercial";
  }
  if (MITSUBISHI_VANS.has(model)) return "MPV / Van";
  if (MITSUBISHI_SUVS.has(model)) return "SUV / 4x4";
  if (MITSUBISHI_COUPES.has(model)) return "Sports / Coupe";
  if (MITSUBISHI_KEI.has(model)) return "Kei Car";
  if (model.includes("PHEV") || model.includes("HYBRID") || model === "i-MiEV") return "Hybrid";
  if (model === "COLT" || model === "MIRAGE") return "Hatchback";
  return "Sedan";
}

function categoryForMitsubishiModel(model: string, body: string): Vehicle["category"] {
  if (MITSUBISHI_TRUCKS.has(model) || MITSUBISHI_SUVS.has(model) || body === "SUV" || body === "Truck") {
    return "SUV & 4X4";
  }
  if (MITSUBISHI_COUPES.has(model) || body === "Coupe" || body === "Convertible") {
    return "JDM SPORTS";
  }
  return "LUXURY SEDANS";
}

function bodyTypeForMitsubishiModel(model: string, body: string): Vehicle["bodyType"] {
  if (MITSUBISHI_TRUCKS.has(model) || MITSUBISHI_SUVS.has(model) || body === "SUV" || body === "Truck") {
    return "SUV";
  }
  if (body === "Convertible") return "Convertible";
  if (MITSUBISHI_COUPES.has(model) || body === "Coupe") return "Coupe";
  if (body === "Hatchback" || body === "Station Wagon" || model === "COLT" || model === "MIRAGE") {
    return "Hatchback";
  }
  return "Sedan";
}

export const mitsubishiAsyncCatalog = createAsyncSbtCatalog({
  brandName: "Mitsubishi",
  idPrefix: "mitsubishi",
  jsonUrl: "/data/mitsubishi-catalog.json",
  classifyCategory: categoryForMitsubishiModel,
  classifyBodyType: bodyTypeForMitsubishiModel,
  classifyBodyStyle: bodyStyleForMitsubishiModel
});

export const getMitsubishiPrimaryImage = mitsubishiAsyncCatalog.getPrimaryImage;
export const expandMitsubishiRecord = mitsubishiAsyncCatalog.expandRecord;
export const isMitsubishiCatalogLoaded = mitsubishiAsyncCatalog.isLoaded;
export const ensureMitsubishiCatalogLoaded = mitsubishiAsyncCatalog.ensureLoaded;
export const getMitsubishiRecords = mitsubishiAsyncCatalog.getRecords;
