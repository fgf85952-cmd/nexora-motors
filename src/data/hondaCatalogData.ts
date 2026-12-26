import type { Vehicle } from "@/types";
import { createAsyncSbtCatalog, type CompactSbtRecord } from "./asyncSbtCatalog";
import type { BodyStyleTag } from "./makerModelsData";

export type CompactHondaRecord = CompactSbtRecord;

const HONDA_TRUCKS = new Set(["ACTY TRUCK", "STREET"]);
const HONDA_VANS = new Set([
  "ACTY VAN",
  "ELYSION",
  "ELYSION PRESTIGE",
  "FREED",
  "FREED HYBRID",
  "FREED PLUS",
  "FREED PLUS HYBRID",
  "FREED SPIKE",
  "FREED SPIKE HYBRID",
  "LAGREAT",
  "MOBILIO",
  "MOBILIO SPIKE",
  "N-VAN",
  "ODYSSEY",
  "ODYSSEY HYBRID",
  "PARTNER",
  "STEPWAGON",
  "STEPWAGON SPADA",
  "VAMOS",
  "VAMOS HOBIO"
]);
const HONDA_SUVS = new Set([
  "CR-V",
  "CR-V HYBRID",
  "CROSS ROAD",
  "CROSSTOUR",
  "ELEMENT",
  "HORIZON",
  "HR-V",
  "MDX",
  "PILOT",
  "VEZEL",
  "WR-V",
  "XR-V",
  "ZR-V"
]);
const HONDA_COUPES = new Set([
  "ACCORD COUPE",
  "BEAT",
  "CIVIC",
  "CIVIC COUPE",
  "CR-X",
  "CR-X DEL SOL",
  "CR-Z",
  "INTEGRA",
  "LEGEND COUPE",
  "NSX",
  "PRELUDE",
  "S2000",
  "S660"
]);
const HONDA_KEI = new Set([
  "LIFE",
  "N-BOX",
  "N-BOX CUSTOM",
  "N-BOX PLUS",
  "N-BOX SLASH",
  "N-ONE",
  "N-WGN",
  "N-WGN CUSTOM",
  "THATS",
  "Z",
  "ZEST"
]);
const HONDA_HATCH = new Set([
  "AIRWAVE",
  "CAPA",
  "CITY",
  "CIVIC SHUTTLE",
  "FIT",
  "FIT HYBRID",
  "FIT SHUTTLE",
  "FIT SHUTTLE HYBRID",
  "JAZZ",
  "LOGO",
  "SHUTTLE",
  "S-MX"
]);

export function bodyStyleForHondaModel(model: string): BodyStyleTag {
  if (HONDA_TRUCKS.has(model)) return "Truck / Commercial";
  if (HONDA_VANS.has(model)) return "MPV / Van";
  if (HONDA_SUVS.has(model)) return "SUV / 4x4";
  if (HONDA_COUPES.has(model)) return "Sports / Coupe";
  if (HONDA_KEI.has(model)) return "Kei Car";
  if (model.includes("HYBRID") || model.includes("PHEV") || model.startsWith("INSIGHT")) {
    return "Hybrid";
  }
  if (HONDA_HATCH.has(model)) return "Hatchback";
  return "Sedan";
}

function categoryForHondaModel(model: string, body: string): Vehicle["category"] {
  if (HONDA_TRUCKS.has(model) || HONDA_SUVS.has(model) || body === "SUV" || body === "Truck") {
    return "SUV & 4X4";
  }
  if (HONDA_COUPES.has(model) || body === "Coupe" || body === "Convertible") {
    return "JDM SPORTS";
  }
  return "LUXURY SEDANS";
}

function bodyTypeForHondaModel(model: string, body: string): Vehicle["bodyType"] {
  if (HONDA_TRUCKS.has(model) || HONDA_SUVS.has(model) || body === "SUV" || body === "Truck") {
    return "SUV";
  }
  if (body === "Convertible") return "Convertible";
  if (HONDA_COUPES.has(model) || body === "Coupe") return "Coupe";
  if (HONDA_HATCH.has(model) || body === "Hatchback" || body === "Station Wagon") {
    return "Hatchback";
  }
  return "Sedan";
}

export const hondaAsyncCatalog = createAsyncSbtCatalog({
  brandName: "Honda",
  idPrefix: "honda",
  jsonUrl: "/data/honda-catalog.json",
  classifyCategory: categoryForHondaModel,
  classifyBodyType: bodyTypeForHondaModel,
  classifyBodyStyle: bodyStyleForHondaModel
});

export const getHondaPrimaryImage = hondaAsyncCatalog.getPrimaryImage;
export const expandHondaRecord = hondaAsyncCatalog.expandRecord;
export const isHondaCatalogLoaded = hondaAsyncCatalog.isLoaded;
export const ensureHondaCatalogLoaded = hondaAsyncCatalog.ensureLoaded;
export const getHondaRecords = hondaAsyncCatalog.getRecords;
