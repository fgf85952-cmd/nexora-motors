import type { Vehicle } from "@/types";
import { createAsyncSbtCatalog, type CompactSbtRecord } from "./asyncSbtCatalog";
import type { BodyStyleTag } from "./makerModelsData";

export type CompactLandRoverRecord = CompactSbtRecord;

const LR_COUPES = new Set(["RANGE ROVER EVOQUE CONVERTIBLE", "RANGE ROVER EVOQUE COUPE"]);

export function bodyStyleForLandRoverModel(model: string): BodyStyleTag {
  if (LR_COUPES.has(model)) return "Sports / Coupe";
  return "SUV / 4x4";
}

function categoryForLandRoverModel(model: string, body: string): Vehicle["category"] {
  if (LR_COUPES.has(model) || body === "Coupe" || body === "Convertible") return "JDM SPORTS";
  return "SUV & 4X4";
}

function bodyTypeForLandRoverModel(model: string, body: string): Vehicle["bodyType"] {
  if (model.includes("CONVERTIBLE") || body === "Convertible") return "Convertible";
  if (model.includes("COUPE") || body === "Coupe") return "Coupe";
  return "SUV";
}

export const landRoverAsyncCatalog = createAsyncSbtCatalog({
  brandName: "Land Rover",
  idPrefix: "land-rover",
  jsonUrl: "/data/land-rover-catalog.json",
  classifyCategory: categoryForLandRoverModel,
  classifyBodyType: bodyTypeForLandRoverModel,
  classifyBodyStyle: bodyStyleForLandRoverModel
});

export const getLandRoverPrimaryImage = landRoverAsyncCatalog.getPrimaryImage;
export const expandLandRoverRecord = landRoverAsyncCatalog.expandRecord;
export const isLandRoverCatalogLoaded = landRoverAsyncCatalog.isLoaded;
export const ensureLandRoverCatalogLoaded = landRoverAsyncCatalog.ensureLoaded;
export const getLandRoverRecords = landRoverAsyncCatalog.getRecords;
