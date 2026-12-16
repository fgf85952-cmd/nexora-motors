"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import {
  CurrencyCode,
  GreatestHitItem,
  MemberUser,
  NewsDispatchItem,
  OrderRecord,
  ShipmentInfo,
  ThemeMode,
  Vehicle
} from "@/types";
import { CURRENCY_CONFIG, DEFAULT_DISPATCHES, DEFAULT_GREATEST_HITS, VEHICLES as DEFAULT_VEHICLES } from "@/data/nexoraData";
import { modelImageKey } from "@/data/makerModelsData";
import { supabase } from "@/lib/supabaseClient";
import {
  deleteCarFromSupabase,
  fetchContactWhatsappSetting,
  fetchCarsFromSupabase,
  fetchGreatestHitsSetting,
  fetchModelImagesSetting,
  isAdminUser,
  bulkUpsertCarsInSupabase,
  saveContactWhatsappSetting,
  saveGreatestHitsSetting,
  saveModelImagesSetting,
  upsertCarInSupabase
} from "@/lib/supabaseCars";

interface AuthResult {
  error?: string;
  info?: string;
}

interface AppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  formatPrice: (usd: number) => string;
  vehicles: Vehicle[];
  allVehicles: Vehicle[];
  supabaseSchemaReady: boolean | null;
  supabaseLastSyncError: string | null;
  refreshVehiclesFromDb: () => Promise<void>;
  bulkImportVehicles: (
    vehicles: Vehicle[],
    onProgress?: (completed: number, total: number) => void
  ) => Promise<void>;
  addVehicle: (v: Omit<Vehicle, "id">) => Promise<Vehicle>;
  saveFullVehicle: (v: Vehicle) => Promise<void>;
  updateVehicleStatus: (id: string, status: string, fobUsd?: number) => Promise<void>;
  duplicateVehicle: (id: string) => Promise<Vehicle | null>;
  deleteVehicle: (id: string) => Promise<void>;
  adminOrders: OrderRecord[];
  updateOrderStatus: (id: string, status: string) => void;
  deleteOrder: (id: string) => void;
  shipment: ShipmentInfo;
  updateShipment: (next: ShipmentInfo) => void;
  dispatches: NewsDispatchItem[];
  updateDispatch: (id: string, next: NewsDispatchItem) => void;
  resetDispatches: () => void;
  greatestHits: GreatestHitItem[];
  saveGreatestHit: (item: GreatestHitItem) => Promise<void>;
  deleteGreatestHit: (id: string) => Promise<void>;
  reorderGreatestHits: (nextOrder: GreatestHitItem[]) => Promise<void>;
  resetGreatestHits: () => Promise<void>;
  modelImages: Record<string, string>;
  updateModelImage: (brandName: string, modelName: string, url: string) => Promise<void>;
  removeModelImage: (brandName: string, modelName: string) => Promise<void>;
  selectedVehicle: Vehicle | null;
  openVehicleModal: (v: Vehicle) => void;
  closeVehicleModal: () => void;
  inquiryOpen: boolean;
  inquiryPrefill: string;
  openInquiryModal: (prefill?: string) => void;
  closeInquiryModal: () => void;
  authOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  openPortalPanel: () => void;
  currentUser: MemberUser | null;
  isAdmin: boolean;
  authLoading: boolean;
  loginWithCredentials: (email: string, password: string) => Promise<AuthResult>;
  registerAccount: (payload: {
    name: string;
    phone: string;
    email: string;
    type: string;
    port: string;
    password: string;
  }) => Promise<AuthResult>;
  updateProfile: (payload: { name: string; phone: string; type: string; port: string }) => Promise<void>;
  logout: () => Promise<void>;
  toggleGarage: (vehicleId: string) => void;
  isSavedInGarage: (vehicleId: string) => boolean;
  logOrder: (vehicle: string, port: string, notes: string, buyerName?: string, buyerPhone?: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  contactWhatsapp: string;
  saveContactWhatsapp: (phone: string) => Promise<void>;
}

const STORAGE_THEME = "nexora_theme_v1";
const STORAGE_VEHICLES = "nexora_admin_vehicles_v2";
const STORAGE_ORDERS = "nexora_admin_orders_v1";
const STORAGE_SHIPMENT = "nexora_admin_shipment_v1";
const STORAGE_DISPATCHES = "nexora_admin_dispatches_v1";
const STORAGE_GREATEST_HITS = "nexora_admin_greatest_hits_v1";
const STORAGE_MODEL_IMAGES = "nexora_model_images_v1";
const STORAGE_CONTACT_WHATSAPP = "nexora_contact_whatsapp_v1";

const LEGACY_FAKE_VEHICLE_IDS = new Set([
  "gtr-supra-a90",
  "lc300-zx",
  "lexus-lc500",
  "civic-typer-fl5",
  "nissan-gtr-r35",
  "crown-rs-advance"
]);

const LEGACY_FAKE_GH_IDS = new Set([
  "gh-gtr",
  "gh-supra",
  "gh-lc300",
  "gh-lexus",
  "gh-typer",
  "gh-crown",
  "gh-yard"
]);

function isUntouchedLegacyGreatestHits(items: GreatestHitItem[]): boolean {
  return (
    items.length > 0 &&
    items.every((g) => LEGACY_FAKE_GH_IDS.has(g.id) && (!g.image || g.image.startsWith("/images/")))
  );
}

const DEFAULT_SHIPMENT: ShipmentInfo = {
  vessel: "M/V MORNING LOTUS",
  voyage: "VOYAGE 042W",
  route: "Yokohama Daikoku Pier → Karachi / Port Qasim (PK)",
  stage: 3,
  jevicCode: "JP-2026-99412"
};

const DEFAULT_ADMIN_ORDERS: OrderRecord[] = [
  {
    id: "ORD-7841",
    vehicle: "2023 TOYOTA LAND CRUISER 300 ZX",
    port: "Karachi / Port Qasim (PK)",
    status: "STOCK RESERVED • YOKOHAMA YARD",
    date: "Today • Yokohama Yard",
    notes: "Grade 5A pearl white verified. Awaiting vessel berth.",
    buyerName: "Hamza Tariq",
    buyerPhone: "+92 300 8421900"
  },
  {
    id: "ORD-7790",
    vehicle: "2021 TOYOTA CROWN RS ADVANCE",
    port: "Karachi / Port Qasim (PK)",
    status: "SHIPPED RO-RO",
    date: "2 days ago",
    notes: "Export Certificate & BL dispatched via DHL.",
    buyerName: "Zain-ul-Abideen",
    buyerPhone: "+92 321 4412098"
  }
];

function mapSupabaseUser(user: User): MemberUser {
  const meta = user.user_metadata || {};
  const appMeta = user.app_metadata || {};
  return {
    id: user.id,
    name: String(meta.full_name || user.email?.split("@")[0] || "Nexora Client"),
    email: user.email || "",
    phone: String(meta.phone || ""),
    type: String(meta.account_type || "VERIFIED BUYER"),
    port: String(meta.destination_port || "Karachi / Port Qasim (PK)"),
    password: "",
    garage: Array.isArray(meta.garage) ? (meta.garage as string[]) : [],
    orders: Array.isArray(meta.orders) ? (meta.orders as OrderRecord[]) : [],
    role: typeof appMeta.role === "string" ? appMeta.role : undefined
  };
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");
  const [allVehicles, setAllVehicles] = useState<Vehicle[]>(
    DEFAULT_VEHICLES.map((v) => ({ ...v, publishStatus: v.publishStatus || "published" }))
  );
  const [supabaseSchemaReady, setSupabaseSchemaReady] = useState<boolean | null>(null);
  const [supabaseLastSyncError, setSupabaseLastSyncError] = useState<string | null>(null);

  const [adminOrders, setAdminOrders] = useState<OrderRecord[]>(DEFAULT_ADMIN_ORDERS);
  const [shipment, setShipment] = useState<ShipmentInfo>(DEFAULT_SHIPMENT);
  const [dispatches, setDispatches] = useState<NewsDispatchItem[]>(DEFAULT_DISPATCHES);
  const [greatestHits, setGreatestHits] = useState<GreatestHitItem[]>(DEFAULT_GREATEST_HITS);
  const [modelImages, setModelImages] = useState<Record<string, string>>({});

  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryPrefill, setInquiryPrefill] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<MemberUser | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [contactWhatsapp, setContactWhatsapp] = useState("");
  const contactWhatsappChangeVersion = useRef(0);

  const isAdmin = useMemo(() => isAdminUser(currentUser), [currentUser]);

  // Only expose non-draft listings on the public storefront
  const vehicles = useMemo(
    () => allVehicles.filter((v) => v.publishStatus !== "draft"),
    [allVehicles]
  );

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4200);
  }, []);

  const persistLocalVehicles = useCallback((next: Vehicle[]) => {
    setAllVehicles(next);
    try {
      localStorage.setItem(STORAGE_VEHICLES, JSON.stringify(next));
    } catch {
      // ignore storage quota errors on large local preview images
    }
  }, []);

  const refreshVehiclesFromDb = useCallback(async () => {
    const res = await fetchCarsFromSupabase();
    setSupabaseSchemaReady(res.schemaReady);
    if (!res.ok) {
      setSupabaseLastSyncError(res.error || "Unable to fetch cars from Supabase.");
      return;
    }
    setSupabaseLastSyncError(null);
    if (res.vehicles.length > 0) {
      // Merge DB cars with default showcase cars unless DB overrides same ID
      const dbIds = new Set(res.vehicles.map((d) => d.id));
      const seededRemainder = DEFAULT_VEHICLES.filter((d) => !dbIds.has(d.id)).map((d) => ({
        ...d,
        publishStatus: "published" as const
      }));
      persistLocalVehicles([...res.vehicles, ...seededRemainder]);
    }
  }, [persistLocalVehicles]);

  const bulkImportVehicles = useCallback(
    async (vehiclesToImport: Vehicle[], onProgress?: (completed: number, total: number) => void) => {
      const result = await bulkUpsertCarsInSupabase(vehiclesToImport, onProgress);
      if (!result.ok) {
        const message = `Import stopped after ${result.completed} of ${vehiclesToImport.length} listings: ${result.error || "Supabase error."}`;
        setSupabaseLastSyncError(message);
        throw new Error(message);
      }

      setSupabaseLastSyncError(null);
      setSupabaseSchemaReady(true);
      setAllVehicles((current) => {
        const importedIds = new Set(vehiclesToImport.map((vehicle) => vehicle.id));
        return [...vehiclesToImport, ...current.filter((vehicle) => !importedIds.has(vehicle.id))];
      });
      showToast(`${result.completed.toLocaleString()} listings published to Supabase inventory.`);
    },
    [showToast]
  );

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(STORAGE_THEME) as ThemeMode | null;
      const initialTheme = savedTheme === "light" ? "light" : "dark";
      setTheme(initialTheme);
      document.documentElement.classList.toggle("dark", initialTheme === "dark");

      const rawVeh = localStorage.getItem(STORAGE_VEHICLES);
      if (rawVeh) {
        const parsedVeh = JSON.parse(rawVeh) as Vehicle[];
        if (Array.isArray(parsedVeh)) {
          const hadLegacyFake = parsedVeh.some((v) => LEGACY_FAKE_VEHICLE_IDS.has(v.id));
          if (hadLegacyFake) {
            const customRemaining = parsedVeh.filter((v) => !LEGACY_FAKE_VEHICLE_IDS.has(v.id));
            const existingIds = new Set(customRemaining.map((v) => v.id));
            const seeded = DEFAULT_VEHICLES.filter((d) => !existingIds.has(d.id)).map((d) => ({
              ...d,
              publishStatus: "published" as const
            }));
            const upgraded = [...customRemaining, ...seeded];
            setAllVehicles(upgraded);
            localStorage.setItem(STORAGE_VEHICLES, JSON.stringify(upgraded));
          } else if (parsedVeh.length > 0) {
            setAllVehicles(parsedVeh);
          }
        }
      }

      const rawOrd = localStorage.getItem(STORAGE_ORDERS);
      if (rawOrd) setAdminOrders(JSON.parse(rawOrd) as OrderRecord[]);

      const rawShip = localStorage.getItem(STORAGE_SHIPMENT);
      if (rawShip) setShipment(JSON.parse(rawShip) as ShipmentInfo);

      const rawDisp = localStorage.getItem(STORAGE_DISPATCHES);
      if (rawDisp) setDispatches(JSON.parse(rawDisp) as NewsDispatchItem[]);

      const rawGh = localStorage.getItem(STORAGE_GREATEST_HITS);
      if (rawGh) {
        const parsedGh = JSON.parse(rawGh) as GreatestHitItem[];
        if (Array.isArray(parsedGh) && parsedGh.length > 0) {
          if (isUntouchedLegacyGreatestHits(parsedGh)) {
            setGreatestHits(DEFAULT_GREATEST_HITS);
            localStorage.setItem(STORAGE_GREATEST_HITS, JSON.stringify(DEFAULT_GREATEST_HITS));
          } else {
            setGreatestHits(parsedGh);
          }
        }
      }

      const savedContactWhatsapp = localStorage.getItem(STORAGE_CONTACT_WHATSAPP);
      if (savedContactWhatsapp) setContactWhatsapp(savedContactWhatsapp);

      const rawModelImgs = localStorage.getItem(STORAGE_MODEL_IMAGES);
      if (rawModelImgs) {
        const parsedImgs = JSON.parse(rawModelImgs) as Record<string, string>;
        if (parsedImgs && typeof parsedImgs === "object") setModelImages(parsedImgs);
      }
    } catch {
      // ignore storage errors
    }

    const contactWhatsappVersionAtFetch = contactWhatsappChangeVersion.current;
    fetchContactWhatsappSetting().then((res) => {
      if (contactWhatsappChangeVersion.current !== contactWhatsappVersionAtFetch || !res.ok || res.phone === undefined) {
        return;
      }
      setContactWhatsapp(res.phone);
      try {
        localStorage.setItem(STORAGE_CONTACT_WHATSAPP, res.phone);
      } catch {
        // ignore
      }
    });

    fetchGreatestHitsSetting().then((res) => {
      if (res.ok && res.items && res.items.length > 0) {
        if (isUntouchedLegacyGreatestHits(res.items)) return;
        setGreatestHits(res.items);
        try {
          localStorage.setItem(STORAGE_GREATEST_HITS, JSON.stringify(res.items));
        } catch {
          // ignore
        }
      }
    });

    fetchModelImagesSetting().then((res) => {
      if (res.ok && res.images && Object.keys(res.images).length > 0) {
        setModelImages(res.images);
        try {
          localStorage.setItem(STORAGE_MODEL_IMAGES, JSON.stringify(res.images));
        } catch {
          // ignore
        }
      }
    });

    const onStorageSync = (e: StorageEvent) => {
      if (e.key === STORAGE_CONTACT_WHATSAPP && e.newValue !== null) {
        contactWhatsappChangeVersion.current += 1;
        setContactWhatsapp(e.newValue);
      }
      if (e.key === STORAGE_GREATEST_HITS && e.newValue !== null) {
        try {
          const parsed = JSON.parse(e.newValue) as GreatestHitItem[];
          if (Array.isArray(parsed) && parsed.length > 0) setGreatestHits(parsed);
        } catch {
          // ignore
        }
      }
      if (e.key === STORAGE_MODEL_IMAGES && e.newValue !== null) {
        try {
          const parsedImgs = JSON.parse(e.newValue) as Record<string, string>;
          if (parsedImgs && typeof parsedImgs === "object") setModelImages(parsedImgs);
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener("storage", onStorageSync);

    refreshVehiclesFromDb();

    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setCurrentUser(mapSupabaseUser(data.session.user));
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setCurrentUser(mapSupabaseUser(session.user));
      } else {
        setCurrentUser(null);
      }
    });

    return () => {
      window.removeEventListener("storage", onStorageSync);
      listener.subscription.unsubscribe();
    };
  }, [refreshVehiclesFromDb]);

  const saveContactWhatsapp = useCallback(
    async (phone: string) => {
      const nextPhone = phone.trim();
      contactWhatsappChangeVersion.current += 1;
      setContactWhatsapp(nextPhone);
      try {
        localStorage.setItem(STORAGE_CONTACT_WHATSAPP, nextPhone);
      } catch {
        // ignore storage errors
      }

      const res = await saveContactWhatsappSetting(nextPhone);
      showToast(
        res.ok
          ? "Contact WhatsApp number saved and synced to Supabase."
          : `WhatsApp number saved on this device only. Supabase sync failed: ${res.error || "Unknown error"}`
      );
    },
    [showToast]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem(STORAGE_THEME, next);
      } catch {
        // ignore
      }
      showToast(`Switched to ${next === "dark" ? "Obsidian Dark" : "Editorial Light"} Mode`);
      return next;
    });
  }, [showToast]);

  const setCurrency = useCallback(
    (c: CurrencyCode) => {
      setCurrencyState(c);
      showToast(`Pricing updated to ${c}`);
    },
    [showToast]
  );

  const formatPrice = useCallback(
    (usd: number) => {
      const cfg = CURRENCY_CONFIG[currency];
      const converted = Math.round(usd * cfg.rate);
      if (currency === "PKR") {
        const cr = converted / 10000000;
        return cr >= 1 ? `PKR ${cr.toFixed(2)} Cr` : `PKR ${(converted / 100000).toFixed(1)} Lac`;
      }
      return `${cfg.symbol}${converted.toLocaleString("en-US")}`;
    },
    [currency]
  );

  const saveFullVehicle = useCallback(
    async (vehicle: Vehicle) => {
      const exists = allVehicles.some((v) => v.id === vehicle.id);
      const stamped: Vehicle = {
        ...vehicle,
        createdAt: vehicle.createdAt || new Date().toISOString()
      };
      const next = exists
        ? allVehicles.map((v) => (v.id === stamped.id ? stamped : v))
        : [stamped, ...allVehicles];

      persistLocalVehicles(next);

      const res = await upsertCarInSupabase(stamped);
      if (!res.ok) {
        setSupabaseLastSyncError(res.error || null);
        showToast(
          `${stamped.publishStatus === "draft" ? "Saved draft" : "Published"} locally (Run supabase/schema.sql in Supabase to cloud-sync).`
        );
      } else {
        setSupabaseLastSyncError(null);
        setSupabaseSchemaReady(true);
        showToast(
          stamped.publishStatus === "draft"
            ? `Saved "${stamped.title}" as Draft in Supabase.`
            : `"${stamped.year} ${stamped.title}" synced to live Supabase inventory!`
        );
      }
    },
    [allVehicles, persistLocalVehicles, showToast]
  );

  const addVehicle = useCallback(
    async (v: Omit<Vehicle, "id">): Promise<Vehicle> => {
      const newVeh: Vehicle = {
        ...v,
        id: `veh-${Date.now()}`,
        publishStatus: v.publishStatus || "published",
        createdAt: new Date().toISOString()
      };
      await saveFullVehicle(newVeh);
      return newVeh;
    },
    [saveFullVehicle]
  );

  const updateVehicleStatus = useCallback(
    async (id: string, status: string, fobUsd?: number) => {
      const target = allVehicles.find((v) => v.id === id);
      if (!target) return;

      const normalized = status.toUpperCase();
      const publishStatus =
        normalized === "DRAFT"
          ? "draft"
          : normalized === "SOLD"
            ? "sold"
            : normalized === "RESERVED"
              ? "reserved"
              : "published";

      const updated: Vehicle = {
        ...target,
        status,
        publishStatus,
        fobUsd: fobUsd !== undefined ? fobUsd : target.fobUsd,
        sellingPrice: fobUsd !== undefined ? fobUsd : target.sellingPrice
      };

      persistLocalVehicles(allVehicles.map((v) => (v.id === id ? updated : v)));
      await upsertCarInSupabase(updated);
      showToast(`Updated ${target.title} (${status}).`);
    },
    [allVehicles, persistLocalVehicles, showToast]
  );

  const duplicateVehicle = useCallback(
    async (id: string): Promise<Vehicle | null> => {
      const target = allVehicles.find((v) => v.id === id);
      if (!target) return null;
      const copy: Vehicle = {
        ...target,
        id: `veh-${Date.now()}`,
        title: `${target.title} (COPY)`,
        stockId: `${target.stockId || "STK"}-COPY`,
        slug: target.slug ? `${target.slug}-copy` : "",
        publishStatus: "draft",
        status: "DRAFT",
        createdAt: new Date().toISOString()
      };
      await saveFullVehicle(copy);
      return copy;
    },
    [allVehicles, saveFullVehicle]
  );

  const deleteVehicle = useCallback(
    async (id: string) => {
      persistLocalVehicles(allVehicles.filter((v) => v.id !== id));
      await deleteCarFromSupabase(id);
      showToast("Vehicle permanently removed.");
    },
    [allVehicles, persistLocalVehicles, showToast]
  );

  const saveOrders = (next: OrderRecord[]) => {
    setAdminOrders(next);
    try {
      localStorage.setItem(STORAGE_ORDERS, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const updateOrderStatus = (id: string, status: string) => {
    saveOrders(adminOrders.map((o) => (o.id === id ? { ...o, status } : o)));
    showToast(`Order ${id} updated to ${status}.`);
  };

  const deleteOrder = (id: string) => {
    saveOrders(adminOrders.filter((o) => o.id !== id));
    showToast(`Order ${id} deleted.`);
  };

  const updateShipment = (next: ShipmentInfo) => {
    setShipment(next);
    try {
      localStorage.setItem(STORAGE_SHIPMENT, JSON.stringify(next));
    } catch {
      // ignore
    }
    showToast(`Updated shipment tracker for ${next.vessel}.`);
  };

  const updateDispatch = useCallback(
    (id: string, nextItem: NewsDispatchItem) => {
      setDispatches((prev) => {
        const updated = prev.map((d) => (d.id === id ? nextItem : d));
        try {
          localStorage.setItem(STORAGE_DISPATCHES, JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });
      showToast(`Saved Dispatch slide "${nextItem.platePrimary} ${nextItem.plateAccent}".`);
    },
    [showToast]
  );

  const resetDispatches = useCallback(() => {
    setDispatches(DEFAULT_DISPATCHES);
    try {
      localStorage.removeItem(STORAGE_DISPATCHES);
    } catch {
      // ignore
    }
    showToast("Reset all 4 Dispatches slides to defaults.");
  }, [showToast]);

  const persistGreatestHits = useCallback(async (nextList: GreatestHitItem[], toastText: string) => {
    setGreatestHits(nextList);
    try {
      localStorage.setItem(STORAGE_GREATEST_HITS, JSON.stringify(nextList));
    } catch {
      // ignore quota issues
    }
    const res = await saveGreatestHitsSetting(nextList);
    showToast(res.ok ? `${toastText} (Synced to Supabase)` : toastText);
  }, [showToast]);

  const saveGreatestHit = useCallback(
    async (item: GreatestHitItem) => {
      const exists = greatestHits.some((g) => g.id === item.id);
      const nextList = exists
        ? greatestHits.map((g) => (g.id === item.id ? item : g))
        : [item, ...greatestHits];
      await persistGreatestHits(
        nextList,
        exists ? `Updated "${item.title}" in Greatest Hits.` : `Added "${item.title}" to Greatest Hits.`
      );
    },
    [greatestHits, persistGreatestHits]
  );

  const deleteGreatestHit = useCallback(
    async (id: string) => {
      const nextList = greatestHits.filter((g) => g.id !== id);
      await persistGreatestHits(nextList, "Removed slide from Greatest Hits.");
    },
    [greatestHits, persistGreatestHits]
  );

  const reorderGreatestHits = useCallback(
    async (nextOrder: GreatestHitItem[]) => {
      await persistGreatestHits(nextOrder, "Updated Greatest Hits reel order.");
    },
    [persistGreatestHits]
  );

  const resetGreatestHits = useCallback(async () => {
    setGreatestHits(DEFAULT_GREATEST_HITS);
    try {
      localStorage.removeItem(STORAGE_GREATEST_HITS);
    } catch {
      // ignore
    }
    await saveGreatestHitsSetting(DEFAULT_GREATEST_HITS);
    showToast("Reset Greatest Hits car pics to defaults.");
  }, [showToast]);

  const updateModelImage = useCallback(
    async (brandName: string, modelName: string, url: string) => {
      const key = modelImageKey(brandName, modelName);
      const nextMap = { ...modelImages, [key]: url };
      setModelImages(nextMap);
      try {
        localStorage.setItem(STORAGE_MODEL_IMAGES, JSON.stringify(nextMap));
      } catch {
        // ignore
      }
      const res = await saveModelImagesSetting(nextMap);
      showToast(
        res.ok
          ? `Uploaded photo for ${brandName} ${modelName} (Synced to Supabase).`
          : `Saved photo for ${brandName} ${modelName}.`
      );
    },
    [modelImages, showToast]
  );

  const removeModelImage = useCallback(
    async (brandName: string, modelName: string) => {
      const key = modelImageKey(brandName, modelName);
      const nextMap = { ...modelImages };
      delete nextMap[key];
      setModelImages(nextMap);
      try {
        localStorage.setItem(STORAGE_MODEL_IMAGES, JSON.stringify(nextMap));
      } catch {
        // ignore
      }
      await saveModelImagesSetting(nextMap);
      showToast(`Removed custom photo for ${brandName} ${modelName}.`);
    },
    [modelImages, showToast]
  );

  const loginWithCredentials = async (email: string, password: string): Promise<AuthResult> => {
    setAuthLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password
      });
      if (error) return { error: error.message };
      if (data.user) {
        setCurrentUser(mapSupabaseUser(data.user));
        setAuthOpen(false);
        showToast(`Signed in as ${data.user.user_metadata?.full_name || data.user.email}.`);
        router.push("/profile");
      }
      return {};
    } catch {
      return { error: "Unable to connect to Supabase authentication." };
    } finally {
      setAuthLoading(false);
    }
  };

  const registerAccount = async (payload: {
    name: string;
    phone: string;
    email: string;
    type: string;
    port: string;
    password: string;
  }): Promise<AuthResult> => {
    setAuthLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: payload.email.trim(),
        password: payload.password,
        options: {
          data: {
            full_name: payload.name.trim(),
            phone: payload.phone.trim(),
            account_type: payload.type,
            destination_port: payload.port,
            garage: [],
            orders: []
          }
        }
      });

      if (error) return { error: error.message };

      if (data.session && data.user) {
        setCurrentUser(mapSupabaseUser(data.user));
        setAuthOpen(false);
        showToast("Account created & signed in via Supabase!");
        router.push("/profile");
        return {};
      }

      return {
        info: "Account created! Please check your email inbox to confirm your address, then Sign In."
      };
    } catch {
      return { error: "Unable to create Supabase account right now." };
    } finally {
      setAuthLoading(false);
    }
  };

  const updateProfile = async (payload: { name: string; phone: string; type: string; port: string }) => {
    if (!currentUser) return;
    const updated: MemberUser = {
      ...currentUser,
      name: payload.name,
      phone: payload.phone,
      type: payload.type,
      port: payload.port
    };
    setCurrentUser(updated);
    await supabase.auth.updateUser({
      data: {
        full_name: payload.name,
        phone: payload.phone,
        account_type: payload.type,
        destination_port: payload.port
      }
    });
    showToast("Profile updated in Supabase.");
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setCurrentUser(null);
    showToast("Signed out of Nexora Client Portal.");
    router.push("/");
  };

  const persistUserUpdates = (updated: MemberUser) => {
    setCurrentUser(updated);
    supabase.auth
      .updateUser({
        data: {
          garage: updated.garage,
          orders: updated.orders
        }
      })
      .catch(() => {});
  };

  const isSavedInGarage = (vehicleId: string) => Boolean(currentUser && currentUser.garage.includes(vehicleId));

  const toggleGarage = (vehicleId: string) => {
    if (!currentUser) {
      setAuthOpen(true);
      showToast("Please sign in to save vehicles to your Nexora Garage.");
      return;
    }
    const exists = currentUser.garage.includes(vehicleId);
    const nextGarage = exists
      ? currentUser.garage.filter((id) => id !== vehicleId)
      : [...currentUser.garage, vehicleId];

    persistUserUpdates({ ...currentUser, garage: nextGarage });
    showToast(exists ? "Removed from Saved Garage." : "Saved to your Garage.");
  };

  const logOrder = (vehicle: string, port: string, notes: string, buyerName?: string, buyerPhone?: string) => {
    const newOrder: OrderRecord = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      vehicle,
      port,
      status: "REQUEST RECEIVED • YOKOHAMA DESK",
      date: "Just Now",
      notes: notes || "Stock availability & landed CIF quote requested.",
      buyerName: buyerName || currentUser?.name || "Guest Buyer",
      buyerPhone: buyerPhone || currentUser?.phone || ""
    };
    saveOrders([newOrder, ...adminOrders]);
    if (currentUser) {
      persistUserUpdates({ ...currentUser, orders: [newOrder, ...currentUser.orders] });
    }
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        currency,
        setCurrency,
        formatPrice,
        vehicles,
        allVehicles,
        supabaseSchemaReady,
        supabaseLastSyncError,
        refreshVehiclesFromDb,
        bulkImportVehicles,
        addVehicle,
        saveFullVehicle,
        updateVehicleStatus,
        duplicateVehicle,
        deleteVehicle,
        adminOrders,
        updateOrderStatus,
        deleteOrder,
        shipment,
        updateShipment,
        dispatches,
        updateDispatch,
        resetDispatches,
        greatestHits,
        saveGreatestHit,
        deleteGreatestHit,
        reorderGreatestHits,
        resetGreatestHits,
        modelImages,
        updateModelImage,
        removeModelImage,
        selectedVehicle,
        openVehicleModal: (v) => setSelectedVehicle(v),
        closeVehicleModal: () => setSelectedVehicle(null),
        inquiryOpen,
        inquiryPrefill,
        openInquiryModal: (prefill = "") => {
          setInquiryPrefill(prefill);
          setInquiryOpen(true);
        },
        closeInquiryModal: () => setInquiryOpen(false),
        authOpen,
        openAuthModal: () => setAuthOpen(true),
        closeAuthModal: () => setAuthOpen(false),
        openPortalPanel: () => {
          if (!currentUser) setAuthOpen(true);
          else router.push("/profile");
        },
        currentUser,
        isAdmin,
        authLoading,
        loginWithCredentials,
        registerAccount,
        updateProfile,
        logout,
        toggleGarage,
        isSavedInGarage,
        logOrder,
        toastMessage,
        showToast,
        contactWhatsapp,
        saveContactWhatsapp
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
