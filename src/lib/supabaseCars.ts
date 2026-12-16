import { supabase } from "./supabaseClient";
import type { CarMediaItem, GreatestHitItem, MemberUser, PublishStatus, Vehicle } from "@/types";

export const ADMIN_ALLOWLIST_EMAILS = ["mujahidaliraza7@gmail.com"];

export function isAdminUser(user: MemberUser | null): boolean {
  if (!user) return false;
  if (user.role === "admin") return true;
  return ADMIN_ALLOWLIST_EMAILS.includes(user.email.toLowerCase());
}

interface DbCarRow {
  id: string;
  car_name: string;
  brand: string;
  model: string | null;
  manufacturing_year: number;
  variant: string | null;
  registration_year: number | null;
  condition: "New" | "Used" | null;
  stock_id: string | null;
  selling_price: number;
  original_price: number | null;
  fob_usd: number;
  negotiable: boolean | null;
  currency: "USD" | "PKR" | null;
  featured: boolean | null;
  category: "JDM SPORTS" | "LUXURY SEDANS" | "SUV & 4X4" | null;
  chassis: string | null;
  engine_cc: string | null;
  engine: string | null;
  transmission: string | null;
  fuel_type: "Petrol" | "Diesel" | "Hybrid" | "Electric" | null;
  mileage_avg: string | null;
  driven_km: number | null;
  exterior_color: string | null;
  interior_color: string | null;
  seating_capacity: number | null;
  body_type: "SUV" | "Sedan" | "Hatchback" | "Coupe" | "Convertible" | null;
  drivetrain: string | null;
  exterior_grade: string | null;
  interior_grade: string | null;
  thumbnail_url: string | null;
  media_gallery: CarMediaItem[] | null;
  video_url: string | null;
  auction_sheet_url: string | null;
  short_description: string | null;
  detailed_description: string | null;
  highlights: string[] | null;
  additional_notes: string | null;
  features: string[] | null;
  tags: string[] | null;
  city: string | null;
  showroom_location: string | null;
  availability_status: string | null;
  import_status: string | null;
  auction_house: string | null;
  lot_number: string | null;
  auction_grade: "5" | "4.5" | "4" | "N/A" | null;
  seo_title: string | null;
  meta_description: string | null;
  slug: string | null;
  image_alt: string | null;
  publish_status: PublishStatus | null;
  created_at: string | null;
}

export function dbRowToVehicle(row: DbCarRow): Vehicle {
  const gradeRaw =
    row.auction_grade === "5" || row.auction_grade === "4" || row.auction_grade === "N/A"
      ? row.auction_grade
      : "4.5";
  const gallery = Array.isArray(row.media_gallery) ? row.media_gallery : [];
  const mainImg = row.thumbnail_url || gallery[0]?.url || "";
  return {
    id: row.id,
    brand: row.brand || "Toyota",
    category: row.category || "JDM SPORTS",
    year: row.manufacturing_year || 2023,
    title: row.car_name,
    chassis: row.chassis || row.stock_id || "JP-IMPORT",
    grade: gradeRaw,
    exteriorGrade: row.exterior_grade || "A",
    interiorGrade: row.interior_grade || "A",
    mileageKm: Number(row.driven_km || 0),
    engine: row.engine || (row.engine_cc ? `${row.engine_cc} cc` : "OEM Engine"),
    transmission: row.transmission || "Automatic",
    drive: row.drivetrain || "RWD",
    color: row.exterior_color || "Pearl White",
    auctionHouse: row.auction_house || "USS TOKYO",
    lotNumber: row.lot_number || row.stock_id || "LOT #LIVE",
    status:
      row.publish_status === "draft"
        ? "DRAFT"
        : row.publish_status === "sold"
          ? "SOLD"
          : row.availability_status || "IN YOKOHAMA YARD",
    fobUsd: Number(row.fob_usd || row.selling_price || 0),
    image: mainImg,
    description: row.detailed_description || row.short_description || "",
    notes: Array.isArray(row.highlights) && row.highlights.length > 0 ? row.highlights : [],
    model: row.model || "",
    variant: row.variant || "",
    registrationYear: row.registration_year ?? undefined,
    condition: row.condition || "Used",
    stockId: row.stock_id || "",
    sellingPrice: Number(row.selling_price || row.fob_usd || 0),
    originalPrice: row.original_price ? Number(row.original_price) : undefined,
    negotiable: Boolean(row.negotiable),
    priceCurrency: row.currency || "USD",
    featured: Boolean(row.featured),
    engineCc: row.engine_cc || "",
    fuelType: row.fuel_type || "Petrol",
    fuelAverage: row.mileage_avg || "",
    interiorColor: row.interior_color || "",
    seatingCapacity: row.seating_capacity || 5,
    bodyType: row.body_type || "Sedan",
    mediaGallery: gallery,
    videoUrl: row.video_url || "",
    auctionSheetUrl: row.auction_sheet_url || "",
    shortDescription: row.short_description || "",
    additionalNotes: row.additional_notes || "",
    features: Array.isArray(row.features) ? row.features : [],
    tags: Array.isArray(row.tags) ? row.tags : [],
    city: row.city || "",
    showroomLocation: row.showroom_location || "",
    importStatus: row.import_status || "",
    seoTitle: row.seo_title || "",
    metaDescription: row.meta_description || "",
    slug: row.slug || "",
    imageAlt: row.image_alt || "",
    publishStatus: row.publish_status || "published",
    createdAt: row.created_at || undefined
  };
}

export function vehicleToDbRow(v: Vehicle): Omit<DbCarRow, "created_at"> {
  const fobUsd =
    v.priceCurrency === "PKR" && v.sellingPrice
      ? Math.round(v.sellingPrice / 278.5)
      : v.fobUsd;

  return {
    id: v.id,
    car_name: v.title,
    brand: v.brand,
    model: v.model || "",
    manufacturing_year: v.year,
    variant: v.variant || "",
    registration_year: v.registrationYear ?? null,
    condition: v.condition || "Used",
    stock_id: v.stockId || v.lotNumber || "",
    selling_price: v.sellingPrice ?? v.fobUsd,
    original_price: v.originalPrice ?? null,
    fob_usd: fobUsd,
    negotiable: Boolean(v.negotiable),
    currency: v.priceCurrency || "USD",
    featured: Boolean(v.featured),
    category: v.category,
    chassis: v.chassis,
    engine_cc: v.engineCc || "",
    engine: v.engine,
    transmission: v.transmission,
    fuel_type: v.fuelType || "Petrol",
    mileage_avg: v.fuelAverage || "",
    driven_km: v.mileageKm,
    exterior_color: v.color,
    interior_color: v.interiorColor || "",
    seating_capacity: v.seatingCapacity || 5,
    body_type: v.bodyType || "Sedan",
    drivetrain: v.drive,
    exterior_grade: v.exteriorGrade,
    interior_grade: v.interiorGrade,
    thumbnail_url: v.image,
    media_gallery: v.mediaGallery || [],
    video_url: v.videoUrl || "",
    auction_sheet_url: v.auctionSheetUrl || "",
    short_description: v.shortDescription || "",
    detailed_description: v.description || "",
    highlights: v.notes || [],
    additional_notes: v.additionalNotes || "",
    features: v.features || [],
    tags: v.tags || [],
    city: v.city || "Yokohama",
    showroom_location: v.showroomLocation || "Daikoku Pier Yard",
    availability_status: v.status || "Available",
    import_status: v.importStatus || "Ready for Export",
    auction_house: v.auctionHouse || "USS TOKYO",
    lot_number: v.lotNumber || "LOT #LIVE",
    auction_grade: v.grade,
    seo_title: v.seoTitle || "",
    meta_description: v.metaDescription || "",
    slug: v.slug || "",
    image_alt: v.imageAlt || "",
    publish_status: v.publishStatus || "published"
  };
}

export async function fetchCarsFromSupabase(): Promise<{
  ok: boolean;
  vehicles: Vehicle[];
  schemaReady: boolean;
  error?: string;
}> {
  try {
    const { data, error } = await supabase
      .from("cars")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      const msg = error.message || "";
      const missingTable =
        msg.includes("does not exist") ||
        msg.includes("Could not find the table") ||
        error.code === "42P01" ||
        error.code === "PGRST205";
      return { ok: false, vehicles: [], schemaReady: !missingTable, error: msg };
    }

    const mapped = Array.isArray(data) ? (data as DbCarRow[]).map(dbRowToVehicle) : [];
    return { ok: true, vehicles: mapped, schemaReady: true };
  } catch (err) {
    return { ok: false, vehicles: [], schemaReady: false, error: String(err) };
  }
}

export async function upsertCarInSupabase(vehicle: Vehicle): Promise<{ ok: boolean; error?: string }> {
  try {
    const payload = vehicleToDbRow(vehicle);
    const { error } = await supabase.from("cars").upsert(payload, { onConflict: "id" });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

export async function bulkUpsertCarsInSupabase(
  vehicles: Vehicle[],
  onProgress?: (completed: number, total: number) => void
): Promise<{ ok: boolean; completed: number; error?: string }> {
  const batchSize = 50;

  for (let start = 0; start < vehicles.length; start += batchSize) {
    const batch = vehicles.slice(start, start + batchSize).map(vehicleToDbRow);
    try {
      const { error } = await supabase.from("cars").upsert(batch, { onConflict: "id" });
      if (error) {
        return { ok: false, completed: start, error: error.message };
      }
    } catch (err) {
      return { ok: false, completed: start, error: String(err) };
    }

    onProgress?.(Math.min(start + batchSize, vehicles.length), vehicles.length);
  }

  return { ok: true, completed: vehicles.length };
}

export async function deleteCarFromSupabase(id: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const { error } = await supabase.from("cars").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("File read failed"));
    reader.readAsDataURL(file);
  });
}

export async function uploadCarMediaFile(
  file: File,
  folder: "images" | "videos" | "auction-sheets"
): Promise<{ url: string; storedInSupabase: boolean; note?: string }> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${safeName}`;

  try {
    const { error } = await supabase.storage.from("car-media").upload(path, file, {
      cacheControl: "3600",
      upsert: false
    });

    if (!error) {
      const { data } = supabase.storage.from("car-media").getPublicUrl(path);
      if (data?.publicUrl) {
        return { url: data.publicUrl, storedInSupabase: true };
      }
    }

    // Fallback for local preview if Storage bucket/policy isn't configured yet
    if (file.type.startsWith("image/") && file.size <= 3_500_000) {
      const dataUrl = await readAsDataUrl(file);
      return {
        url: dataUrl,
        storedInSupabase: false,
        note: error?.message || "Supabase 'car-media' bucket not ready; using local preview URL."
      };
    }

    return {
      url: URL.createObjectURL(file),
      storedInSupabase: false,
      note: error?.message || "Supabase 'car-media' bucket not ready; temporary local preview active."
    };
  } catch (err) {
    const fallbackUrl = file.type.startsWith("image/") ? await readAsDataUrl(file) : URL.createObjectURL(file);
    return { url: fallbackUrl, storedInSupabase: false, note: String(err) };
  }
}

export async function fetchContactWhatsappSetting(): Promise<{
  ok: boolean;
  phone?: string;
  error?: string;
}> {
  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", "contact_whatsapp")
      .maybeSingle();

    if (error) return { ok: false, error: error.message };
    const raw = data?.value as { phone?: unknown } | null | undefined;
    return { ok: true, phone: typeof raw?.phone === "string" ? raw.phone : undefined };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

export async function saveContactWhatsappSetting(phone: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const { error } = await supabase.from("site_settings").upsert(
      {
        key: "contact_whatsapp",
        value: { phone },
        updated_at: new Date().toISOString()
      },
      { onConflict: "key" }
    );
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

export async function fetchGreatestHitsSetting(): Promise<{
  ok: boolean;
  items?: GreatestHitItem[];
  error?: string;
}> {
  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", "greatest_hits")
      .maybeSingle();

    if (error) return { ok: false, error: error.message };
    const raw = data?.value as { items?: unknown } | null | undefined;
    if (raw && Array.isArray(raw.items)) {
      return { ok: true, items: raw.items as GreatestHitItem[] };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

export async function saveGreatestHitsSetting(items: GreatestHitItem[]): Promise<{ ok: boolean; error?: string }> {
  try {
    const { error } = await supabase.from("site_settings").upsert(
      {
        key: "greatest_hits",
        value: { items },
        updated_at: new Date().toISOString()
      },
      { onConflict: "key" }
    );
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

export async function fetchModelImagesSetting(): Promise<{
  ok: boolean;
  images?: Record<string, string>;
  error?: string;
}> {
  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", "model_images")
      .maybeSingle();

    if (error) return { ok: false, error: error.message };
    const raw = data?.value as { images?: unknown } | null | undefined;
    if (raw && raw.images && typeof raw.images === "object") {
      return { ok: true, images: raw.images as Record<string, string> };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

export async function saveModelImagesSetting(images: Record<string, string>): Promise<{ ok: boolean; error?: string }> {
  try {
    const { error } = await supabase.from("site_settings").upsert(
      {
        key: "model_images",
        value: { images },
        updated_at: new Date().toISOString()
      },
      { onConflict: "key" }
    );
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}
