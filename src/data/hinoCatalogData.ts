import type { Vehicle } from "@/types";
import { createAsyncSbtCatalog, type CompactSbtRecord } from "./asyncSbtCatalog";
import type { BodyStyleTag } from "./makerModelsData";

export type CompactHinoRecord = CompactSbtRecord;

const HINO_BUS_OR_VAN = new Set([
  "BLUERIBBON",
  "DUTRO ROUTE VAN",
  "LIESSE",
  "MELPHA",
  "PONCHO",
  "RAINBOW",
  "RIESSE",
  "SELEGA"
]);

export function bodyStyleForHinoModel(model: string, body?: string): BodyStyleTag {
  if (HINO_BUS_OR_VAN.has(model) || body === "Bus" || body === "Van") return "MPV / Van";
  if (model.includes("HYBRID")) return "Hybrid";
  return "Truck / Commercial";
}

function categoryForHinoModel(model: string, body: string): Vehicle["category"] {
  if (HINO_BUS_OR_VAN.has(model) || body === "Bus" || body === "Van") return "LUXURY SEDANS";
  return "SUV & 4X4";
}

function bodyTypeForHinoModel(_model: string, _body: string): Vehicle["bodyType"] {
  return "SUV";
}

export const hinoAsyncCatalog = createAsyncSbtCatalog({
  brandName: "Hino",
  idPrefix: "hino",
  jsonUrl: "/data/hino-catalog.json",
  classifyCategory: categoryForHinoModel,
  classifyBodyType: bodyTypeForHinoModel,
  classifyBodyStyle: bodyStyleForHinoModel
});

export const getHinoPrimaryImage = hinoAsyncCatalog.getPrimaryImage;
export const expandHinoRecord = hinoAsyncCatalog.expandRecord;
export const isHinoCatalogLoaded = hinoAsyncCatalog.isLoaded;
export const ensureHinoCatalogLoaded = hinoAsyncCatalog.ensureLoaded;
export const getHinoRecords = hinoAsyncCatalog.getRecords;
