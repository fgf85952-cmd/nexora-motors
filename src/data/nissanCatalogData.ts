import type { Vehicle } from "@/types";
import { createAsyncSbtCatalog, type CompactSbtRecord } from "./asyncSbtCatalog";
import type { BodyStyleTag } from "./makerModelsData";

export type CompactNissanRecord = CompactSbtRecord;

const NISSAN_TRUCKS = new Set([
  "ATLAS",
  "CLIPPER TRUCK",
  "CONDOR",
  "NT100 CLIPPER",
  "NT450 ATLAS",
  "DATSUN TRUCK",
  "NAVARA",
  "NP300 NAVARA"
]);
const NISSAN_VANS = new Set([
  "AD",
  "AD EXPERT",
  "AD VAN",
  "CARAVAN",
  "CARAVAN BUS",
  "CARAVAN COACH",
  "CARAVAN ELGRAND",
  "CARAVAN VAN",
  "CLIPPER",
  "CLIPPER RIO",
  "CLIPPER VAN",
  "ELGRAND",
  "e-NV200",
  "NV100 CLIPPER",
  "NV100 CLIPPER RIO",
  "NV150 AD",
  "NV200 VANETTE",
  "NV200 VANETTE VAN",
  "NV350 CARAVAN",
  "SERENA",
  "VANETTE TRUCK",
  "VANETTE VAN"
]);
const NISSAN_SUVS = new Set([
  "ARIYA",
  "DUALIS",
  "JUKE",
  "KICKS",
  "MURANO",
  "PATHFINDER",
  "PATROL",
  "QASHQAI",
  "SAFARI",
  "TERRANO",
  "X-TRAIL"
]);
const NISSAN_COUPES = new Set([
  "180SX",
  "350Z / FAIRLADY",
  "FAIRLADY Z",
  "FAIRLADY Z ROADSTER",
  "GT-R",
  "SILVIA",
  "SKYLINE"
]);
const NISSAN_KEI = new Set([
  "DAYZ",
  "DAYZ ROOX",
  "MOCO",
  "OTTI",
  "PINO",
  "ROOX",
  "SAKURA"
]);

export function bodyStyleForNissanModel(model: string): BodyStyleTag {
  if (NISSAN_TRUCKS.has(model) || model.includes("TRUCK")) return "Truck / Commercial";
  if (NISSAN_VANS.has(model)) return "MPV / Van";
  if (NISSAN_SUVS.has(model)) return "SUV / 4x4";
  if (NISSAN_COUPES.has(model)) return "Sports / Coupe";
  if (NISSAN_KEI.has(model)) return "Kei Car";
  if (model.includes("HYBRID") || model === "LEAF" || model === "AURA" || model === "ARIYA" || model === "SAKURA") {
    return "Hybrid";
  }
  if (model === "NOTE" || model === "MARCH" || model === "CUBE" || model === "TIIDA" || model === "WINGROAD") {
    return "Hatchback";
  }
  return "Sedan";
}

function categoryForNissanModel(model: string, body: string): Vehicle["category"] {
  if (NISSAN_TRUCKS.has(model) || NISSAN_SUVS.has(model) || body === "SUV" || body === "Truck") {
    return "SUV & 4X4";
  }
  if (NISSAN_COUPES.has(model) || body === "Coupe" || body === "Convertible") {
    return "JDM SPORTS";
  }
  return "LUXURY SEDANS";
}

function bodyTypeForNissanModel(model: string, body: string): Vehicle["bodyType"] {
  if (NISSAN_TRUCKS.has(model) || NISSAN_SUVS.has(model) || body === "SUV" || body === "Truck") {
    return "SUV";
  }
  if (body === "Convertible") return "Convertible";
  if (NISSAN_COUPES.has(model) || body === "Coupe") return "Coupe";
  if (body === "Hatchback" || body === "Station Wagon" || model === "NOTE" || model === "MARCH" || model === "CUBE") {
    return "Hatchback";
  }
  return "Sedan";
}

export const nissanAsyncCatalog = createAsyncSbtCatalog({
  brandName: "Nissan",
  idPrefix: "nissan",
  jsonUrl: "/data/nissan-catalog.json",
  classifyCategory: categoryForNissanModel,
  classifyBodyType: bodyTypeForNissanModel,
  classifyBodyStyle: bodyStyleForNissanModel
});

export const getNissanPrimaryImage = nissanAsyncCatalog.getPrimaryImage;
export const expandNissanRecord = nissanAsyncCatalog.expandRecord;
export const isNissanCatalogLoaded = nissanAsyncCatalog.isLoaded;
export const ensureNissanCatalogLoaded = nissanAsyncCatalog.ensureLoaded;
export const getNissanRecords = nissanAsyncCatalog.getRecords;
