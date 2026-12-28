import type { Vehicle } from "@/types";
import { createAsyncSbtCatalog, type CompactSbtRecord } from "./asyncSbtCatalog";
import type { BodyStyleTag } from "./makerModelsData";

export type CompactCitroenRecord = CompactSbtRecord;

const CITROEN_VANS = new Set([
  "BERLINGO",
  "C4 PICASSO",
  "GRAND C4 PICASSO",
  "GRAND C4 SPACETOURER"
]);
const CITROEN_SUVS = new Set(["C3 AIRCROSS", "C3-XR", "C4 CACTUS", "C5 AIRCROSS"]);
const CITROEN_SEDANS = new Set(["C5", "C6", "DS5", "XANTIA", "XM"]);
const CITROEN_COUPES = new Set(["DS3 CABRIO", "SAXO"]);

export function bodyStyleForCitroenModel(model: string): BodyStyleTag {
  if (CITROEN_VANS.has(model)) return "MPV / Van";
  if (CITROEN_SUVS.has(model)) return "SUV / 4x4";
  if (CITROEN_COUPES.has(model)) return "Sports / Coupe";
  if (CITROEN_SEDANS.has(model)) return "Sedan";
  return "Hatchback";
}

function categoryForCitroenModel(model: string, body: string): Vehicle["category"] {
  if (CITROEN_SUVS.has(model) || body === "SUV") return "SUV & 4X4";
  if (CITROEN_COUPES.has(model) || body === "Coupe" || body === "Convertible") return "JDM SPORTS";
  return "LUXURY SEDANS";
}

function bodyTypeForCitroenModel(model: string, body: string): Vehicle["bodyType"] {
  if (CITROEN_SUVS.has(model) || body === "SUV") return "SUV";
  if (model === "DS3 CABRIO" || body === "Convertible") return "Convertible";
  if (CITROEN_COUPES.has(model) || body === "Coupe") return "Coupe";
  if (CITROEN_SEDANS.has(model) || body === "Sedan") return "Sedan";
  return "Hatchback";
}

export const citroenAsyncCatalog = createAsyncSbtCatalog({
  brandName: "Citroen",
  idPrefix: "citroen",
  jsonUrl: "/data/citroen-catalog.json",
  classifyCategory: categoryForCitroenModel,
  classifyBodyType: bodyTypeForCitroenModel,
  classifyBodyStyle: bodyStyleForCitroenModel
});

export const getCitroenPrimaryImage = citroenAsyncCatalog.getPrimaryImage;
export const expandCitroenRecord = citroenAsyncCatalog.expandRecord;
export const isCitroenCatalogLoaded = citroenAsyncCatalog.isLoaded;
export const ensureCitroenCatalogLoaded = citroenAsyncCatalog.ensureLoaded;
export const getCitroenRecords = citroenAsyncCatalog.getRecords;
