"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { CurrencyCode, MemberUser, OrderRecord, ShipmentInfo, ThemeMode, Vehicle } from "@/types";
import { CURRENCY_CONFIG, VEHICLES as DEFAULT_VEHICLES } from "@/data/nexoraData";
import { supabase } from "@/lib/supabaseClient";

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
  addVehicle: (v: Omit<Vehicle, "id">) => void;
  updateVehicleStatus: (id: string, status: string, fobUsd?: number) => void;
  deleteVehicle: (id: string) => void;
  adminOrders: OrderRecord[];
  updateOrderStatus: (id: string, status: string) => void;
  deleteOrder: (id: string) => void;
  shipment: ShipmentInfo;
  updateShipment: (next: ShipmentInfo) => void;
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
}

const STORAGE_THEME = "nexora_theme_v1";
const STORAGE_VEHICLES = "nexora_admin_vehicles_v1";
const STORAGE_ORDERS = "nexora_admin_orders_v1";
const STORAGE_SHIPMENT = "nexora_admin_shipment_v1";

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
    status: "BID APPROVED • YOKOHAMA YARD",
    date: "Today • TAA Yokohama",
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
  return {
    id: user.id,
    name: String(meta.full_name || user.email?.split("@")[0] || "Nexora Client"),
    email: user.email || "",
    phone: String(meta.phone || ""),
    type: String(meta.account_type || "VERIFIED BUYER"),
    port: String(meta.destination_port || "Karachi / Port Qasim (PK)"),
    password: "",
    garage: Array.isArray(meta.garage) ? (meta.garage as string[]) : [],
    orders: Array.isArray(meta.orders) ? (meta.orders as OrderRecord[]) : []
  };
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");
  const [vehicles, setVehicles] = useState<Vehicle[]>(DEFAULT_VEHICLES);
  const [adminOrders, setAdminOrders] = useState<OrderRecord[]>(DEFAULT_ADMIN_ORDERS);
  const [shipment, setShipment] = useState<ShipmentInfo>(DEFAULT_SHIPMENT);

  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryPrefill, setInquiryPrefill] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<MemberUser | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4200);
  }, []);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(STORAGE_THEME) as ThemeMode | null;
      const initialTheme = savedTheme === "light" ? "light" : "dark";
      setTheme(initialTheme);
      document.documentElement.classList.toggle("dark", initialTheme === "dark");

      const rawVeh = localStorage.getItem(STORAGE_VEHICLES);
      if (rawVeh) setVehicles(JSON.parse(rawVeh) as Vehicle[]);

      const rawOrd = localStorage.getItem(STORAGE_ORDERS);
      if (rawOrd) setAdminOrders(JSON.parse(rawOrd) as OrderRecord[]);

      const rawShip = localStorage.getItem(STORAGE_SHIPMENT);
      if (rawShip) setShipment(JSON.parse(rawShip) as ShipmentInfo);
    } catch {
      // ignore storage errors
    }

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
      listener.subscription.unsubscribe();
    };
  }, []);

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

  const saveVehicles = (next: Vehicle[]) => {
    setVehicles(next);
    try {
      localStorage.setItem(STORAGE_VEHICLES, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const addVehicle = (v: Omit<Vehicle, "id">) => {
    const newVeh: Vehicle = { ...v, id: `veh-${Date.now()}` };
    saveVehicles([newVeh, ...vehicles]);
    showToast(`Added ${v.year} ${v.title} to live inventory.`);
  };

  const updateVehicleStatus = (id: string, status: string, fobUsd?: number) => {
    saveVehicles(
      vehicles.map((v) => (v.id === id ? { ...v, status, fobUsd: fobUsd !== undefined ? fobUsd : v.fobUsd } : v))
    );
    showToast("Vehicle listing updated.");
  };

  const deleteVehicle = (id: string) => {
    saveVehicles(vehicles.filter((v) => v.id !== id));
    showToast("Vehicle removed from inventory.");
  };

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
      notes: notes || "Awaiting live Japanese auction sheet match.",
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
        addVehicle,
        updateVehicleStatus,
        deleteVehicle,
        adminOrders,
        updateOrderStatus,
        deleteOrder,
        shipment,
        updateShipment,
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
        authLoading,
        loginWithCredentials,
        registerAccount,
        updateProfile,
        logout,
        toggleGarage,
        isSavedInGarage,
        logOrder,
        toastMessage,
        showToast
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
