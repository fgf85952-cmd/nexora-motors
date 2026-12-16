import { BRANDS } from "@/data/nexoraData";
import { MAKER_MODELS } from "@/data/makerModelsData";
import type { Vehicle } from "@/types";

type CsvRow = Record<string, string>;

export interface InventoryCsvPreview {
  vehicles: Vehicle[];
  errors: string[];
  totalRows: number;
  categories: Record<Vehicle["category"], number>;
  missingImages: number;
  missingPrices: number;
}

export function getVehiclePriceCaption(vehicle: Vehicle): string {
  if (vehicle.tags?.includes("PRICE ON REQUEST")) return "PRICE ON REQUEST";
  if (vehicle.tags?.includes("SBT TOTAL PRICE")) return "SBT SOURCE TOTAL PRICE";
  if (vehicle.tags?.includes("SBT JAPAN IMPORT")) return "SBT LISTED PRICE";
  return `FOB ${(vehicle.city || "READY STOCK").toUpperCase()}`;
}

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (char === '"') {
      if (quoted && text[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else {
        quoted = !quoted;
      }
    } else if (char === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[i + 1] === "\n") i += 1;
      row.push(cell);
      if (row.some((value) => value.trim())) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  row.push(cell);
  if (row.some((value) => value.trim())) rows.push(row);
  return rows;
}

function normalizeText(value: string): string {
  return value.toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}

function readValue(row: CsvRow, ...names: string[]): string {
  for (const name of names) {
    const value = row[name.toLowerCase()]?.trim();
    if (value) return value;
  }
  return "";
}

function parseNumber(value: string): number | undefined {
  const normalized = value.replace(/,/g, "").replace(/[^\d.]/g, "");
  const number = Number(normalized);
  return Number.isFinite(number) && number > 0 ? number : undefined;
}

function parseYear(value: string): number | undefined {
  const match = value.match(/\b(?:19|20)\d{2}\b/);
  if (!match) return undefined;
  const year = Number(match[0]);
  return year >= 1950 && year <= new Date().getFullYear() + 1 ? year : undefined;
}

function parseMileage(value: string): number {
  return Number(value.replace(/[^\d]/g, "")) || 0;
}

function normalizeFuelType(value: string): NonNullable<Vehicle["fuelType"]> {
  const fuel = value.toUpperCase();
  if (fuel.includes("DIESEL")) return "Diesel";
  if (fuel.includes("HYBRID")) return "Hybrid";
  if (fuel.includes("ELECTRIC") || fuel.includes("EV")) return "Electric";
  return "Petrol";
}

function normalizeTransmission(value: string): string {
  const transmission = value.trim();
  if (/\b(MT|MANUAL)\b/i.test(transmission)) return "Manual";
  if (/\b(AT|AUTO|AUTOMATIC)\b/i.test(transmission)) return "Automatic";
  return transmission || "Not specified";
}

function normalizeBrand(value: string, title: string): string | undefined {
  const source = normalizeText(value || title);
  return BRANDS.find((brand) => source.includes(normalizeText(brand.name)))?.id;
}

function findModel(
  brand: string,
  modelValue: string,
  modelCode: string,
  title: string
): { name: string; category: Vehicle["category"]; bodyType: Vehicle["bodyType"] } | undefined {
  const models = MAKER_MODELS[brand] || [];
  const requestedModel = normalizeText(modelValue);
  const exactMatch = models.find((entry) => normalizeText(entry.name) === requestedModel);
  if (exactMatch) {
    return { name: exactMatch.name, category: exactMatch.bodyType, bodyType: bodyTypeForStyle(exactMatch.bodyStyle) };
  }

  const normalizedCode = normalizeText(modelCode).replace(/\s/g, "");
  const codeMatch = models.find((entry) =>
    entry.chassisPrefix.split("/").some((prefix) => {
      const normalizedPrefix = normalizeText(prefix).replace(/\s/g, "");
      return normalizedCode && normalizedCode.startsWith(normalizedPrefix);
    })
  );
  if (codeMatch) {
    return { name: codeMatch.name, category: codeMatch.bodyType, bodyType: bodyTypeForStyle(codeMatch.bodyStyle) };
  }

  const titleText = ` ${normalizeText(title)} `;
  const titleMatch = [...models]
    .sort((left, right) => right.name.length - left.name.length)
    .find((entry) => titleText.includes(` ${normalizeText(entry.name)} `));
  if (titleMatch) {
    return { name: titleMatch.name, category: titleMatch.bodyType, bodyType: bodyTypeForStyle(titleMatch.bodyStyle) };
  }

  const normalized = normalizeText(modelValue || title);
  const category: Vehicle["category"] = /\b(SUV|4RUNNER|LAND CRUISER|RAV4|HARRIER|HILUX|FORTUNER|TRUCK|VAN|PRADO)\b/.test(
    normalized
  )
    ? "SUV & 4X4"
    : /\b(86|SUPRA|GT R|GTR|SKYLINE|SILVIA|CELICA|RX 7|RX 8|ROADSTER|NSX|TYPE R)\b/.test(normalized)
      ? "JDM SPORTS"
      : "LUXURY SEDANS";

  return {
    name: modelValue.trim() || title.trim(),
    category,
    bodyType: category === "SUV & 4X4" ? "SUV" : category === "JDM SPORTS" ? "Coupe" : "Sedan"
  };
}

function bodyTypeForStyle(style: string): Vehicle["bodyType"] {
  if (style === "SUV / 4x4" || style === "Truck / Commercial" || style === "MPV / Van") return "SUV";
  if (style === "Sports / Coupe") return "Coupe";
  if (style === "Hatchback" || style === "Kei Car") return "Hatchback";
  return "Sedan";
}

function imageUrls(row: CsvRow): string[] {
  const combined = [
    readValue(row, "image", "main_image_url"),
    readValue(row, "images", "image_urls", "additional_image_urls")
  ]
    .filter(Boolean)
    .join(";");
  const seen = new Set<string>();

  return combined
    .split(";")
    .map((url) => url.trim())
    .filter((url) => /^https?:\/\//i.test(url))
    .filter((url) => {
      const key = url.split("?")[0].toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 8);
}

function rowToVehicle(
  row: CsvRow,
  rowNumber: number,
  fileName: string,
  existingIdsByStock: Map<string, string>
): Vehicle {
  const title = readValue(row, "name", "vehicle_title", "car_name");
  const sourceBrand = readValue(row, "make", "brand");
  const brand = normalizeBrand(sourceBrand, title);
  const stockId = readValue(row, "stock_id", "stockid", "lot_number");
  const modelValue = readValue(row, "model");
  const modelCode = readValue(row, "model_code", "chassis", "chassis_code");
  const yearValue = readValue(row, "manufacture_year", "year", "registration");
  const year = parseYear(yearValue) || parseYear(title);
  const sourceUrl = readValue(row, "url", "vehicle_detail_url", "vehicle_detail_page_url");

  if (!brand) throw new Error(`${fileName}, row ${rowNumber}: could not identify the vehicle make.`);
  if (!stockId) throw new Error(`${fileName}, row ${rowNumber}: stock_id is required.`);
  if (!year) throw new Error(`${fileName}, row ${rowNumber}: could not identify the manufacturing year.`);

  const model = findModel(brand, modelValue, modelCode, title || `${year} ${brand}`);
  if (!model) throw new Error(`${fileName}, row ${rowNumber}: could not identify the vehicle model.`);

  const listedPrice = parseNumber(readValue(row, "vehicle_price_usd", "price"));
  const totalPrice = parseNumber(readValue(row, "total_price_usd", "total_price"));
  const price = listedPrice || totalPrice || 0;
  const photos = imageUrls(row);
  const location = readValue(row, "inventory_location", "location");
  const engineCcValue = readValue(row, "engine_cc", "engine_capacity");
  const engineCcNumber = parseNumber(engineCcValue);
  const engineCode = readValue(row, "engine_code");
  const id = existingIdsByStock.get(stockId.toLowerCase()) || `sbt-${stockId.toLowerCase()}`;
  const tags = ["SBT JAPAN IMPORT"];

  if (!listedPrice && totalPrice) tags.push("SBT TOTAL PRICE");
  if (!price) tags.push("PRICE ON REQUEST");
  if (photos.length === 0) tags.push("IMAGE PENDING");

  return {
    id,
    brand,
    category: model.category,
    year,
    title: title || `${year} ${brand} ${model.name}`,
    chassis: modelCode || stockId,
    grade: "N/A",
    exteriorGrade: "N/A",
    interiorGrade: "N/A",
    mileageKm: parseMileage(readValue(row, "mileage", "driven_km")),
    engine: engineCode || (engineCcNumber ? `${engineCcNumber} cc` : "Not specified"),
    transmission: normalizeTransmission(readValue(row, "transmission")),
    drive: readValue(row, "drive", "drive_type") || "Not specified",
    color: readValue(row, "body_color", "exterior_color") || "Not specified",
    auctionHouse: "SBT Japan",
    lotNumber: stockId,
    status: "Available",
    fobUsd: price,
    image: photos[0] || "",
    description: sourceUrl ? `Source listing: ${sourceUrl}` : "Imported from SBT Japan inventory.",
    notes: [],
    model: model.name,
    variant: "",
    condition: "Used",
    stockId,
    sellingPrice: price,
    priceCurrency: "USD",
    engineCc: engineCcNumber ? `${engineCcNumber} cc` : engineCcValue,
    fuelType: normalizeFuelType(readValue(row, "fuel_type")),
    interiorColor: "",
    seatingCapacity: parseNumber(readValue(row, "seating", "seats"))
      ? Number(readValue(row, "seating", "seats"))
      : undefined,
    bodyType: model.bodyType,
    mediaGallery: photos.map((url, index) => ({
      id: `${id}-image-${index + 1}`,
      url,
      slot: index === 0 ? "Thumbnail" : "Gallery",
      alt: `${year} ${brand} ${model.name} stock ${stockId}`
    })),
    shortDescription: location ? `Listed location: ${location}` : "SBT Japan inventory listing.",
    additionalNotes: [
      sourceUrl ? `Source listing: ${sourceUrl}` : "",
      !listedPrice && totalPrice ? "Price uses the source total_price field." : ""
    ]
      .filter(Boolean)
      .join("\n"),
    features: [],
    tags,
    city: location,
    showroomLocation: location,
    importStatus: "SBT Japan source listing",
    seoTitle: `${year} ${brand} ${model.name} | Nexora Motors`,
    slug: stockId.toLowerCase(),
    imageAlt: `${year} ${brand} ${model.name} stock ${stockId}`,
    publishStatus: "published",
    createdAt: new Date().toISOString()
  };
}

export function parseInventoryCsvFiles(
  files: Array<{ name: string; text: string }>,
  existingVehicles: Vehicle[]
): InventoryCsvPreview {
  const existingIdsByStock = new Map(
    existingVehicles
      .filter((vehicle) => vehicle.stockId)
      .map((vehicle) => [vehicle.stockId!.toLowerCase(), vehicle.id])
  );
  const seenStocks = new Set<string>();
  const vehicles: Vehicle[] = [];
  const errors: string[] = [];
  let totalRows = 0;

  for (const file of files) {
    const [headerRow, ...dataRows] = parseCsv(file.text.replace(/^\uFEFF/, ""));
    if (!headerRow || headerRow.length === 0) {
      errors.push(`${file.name}: file has no CSV header.`);
      continue;
    }

    const headers = headerRow.map((header) => header.trim().toLowerCase());
    if (!headers.includes("stock_id") && !headers.includes("stockid")) {
      errors.push(`${file.name}: required stock_id column is missing.`);
      continue;
    }

    for (let index = 0; index < dataRows.length; index += 1) {
      totalRows += 1;
      const values = dataRows[index];
      const row = Object.fromEntries(headers.map((header, column) => [header, values[column] || ""]));
      try {
        const vehicle = rowToVehicle(row, index + 2, file.name, existingIdsByStock);
        const stockKey = vehicle.stockId!.toLowerCase();
        if (seenStocks.has(stockKey)) {
          throw new Error(`${file.name}, row ${index + 2}: duplicate stock_id ${vehicle.stockId}.`);
        }
        seenStocks.add(stockKey);
        vehicles.push(vehicle);
      } catch (error) {
        errors.push(error instanceof Error ? error.message : `${file.name}, row ${index + 2}: ${String(error)}`);
      }
    }
  }

  const categories: InventoryCsvPreview["categories"] = {
    "JDM SPORTS": 0,
    "LUXURY SEDANS": 0,
    "SUV & 4X4": 0
  };
  for (const vehicle of vehicles) categories[vehicle.category] += 1;

  return {
    vehicles,
    errors,
    totalRows,
    categories,
    missingImages: vehicles.filter((vehicle) => !vehicle.image).length,
    missingPrices: vehicles.filter((vehicle) => vehicle.fobUsd <= 0).length
  };
}
