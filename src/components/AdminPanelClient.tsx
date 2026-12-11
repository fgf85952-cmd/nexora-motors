"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Anchor,
  ArrowUpRight,
  CarFront,
  CheckCircle2,
  ClipboardList,
  Copy,
  Database,
  Edit3,
  Eye,
  Globe,
  Layers,
  Lock,
  Phone,
  Newspaper,
  Plus,
  Power,
  Search,
  ShieldCheck,
  Ship,
  Sparkles,
  Star,
  Tag,
  Trash2,
  UserCircle2
} from "lucide-react";
import { BRANDS, PORT_FREIGHT_USD } from "@/data/nexoraData";
import type { ShipmentInfo, Vehicle } from "@/types";
import { useApp } from "./AppContext";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { VehicleModal } from "./VehicleModal";
import { AuthAndPortal } from "./AuthAndPortal";
import { CarUploadWizard } from "./admin/CarUploadWizard";
import { DispatchesEditor } from "./admin/DispatchesEditor";
import { GreatestHitsEditor } from "./admin/GreatestHitsEditor";

type AdminTab = "inventory" | "dispatches" | "greatest_hits" | "orders" | "shipment" | "brands" | "contact";

const ORDER_STATUSES = [
  "PENDING AUCTION DESK",
  "LOT SHORTLISTED",
  "BID PLACED",
  "AUCTION WON",
  "SHIPPED",
  "CANCELLED"
];

const PAGE_SIZE = 6;

export function AdminPanelClient() {
  const {
    currentUser,
    isAdmin,
    authLoading,
    openAuthModal,
    allVehicles,
    supabaseSchemaReady,
    supabaseLastSyncError,
    refreshVehiclesFromDb,
    saveFullVehicle,
    updateVehicleStatus,
    duplicateVehicle,
    deleteVehicle,
    adminOrders,
    updateOrderStatus,
    deleteOrder,
    shipment,
    updateShipment,
    openVehicleModal,
    formatPrice,
    currency,
    setCurrency,
    showToast,
    comingSoon,
    setComingSoonMode,
    greatestHits,
    contactWhatsapp,
    saveContactWhatsapp
  } = useApp();

  const [togglingComingSoon, setTogglingComingSoon] = useState(false);
  const [contactWhatsappDraft, setContactWhatsappDraft] = useState(contactWhatsapp);
  const [savingContactWhatsapp, setSavingContactWhatsapp] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("inventory");
  const [wizardOpen, setWizardOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Inventory search, filter & pagination
  const [invSearch, setInvSearch] = useState("");
  const [invStatusFilter, setInvStatusFilter] = useState<string>("ALL");
  const [invBrandFilter, setInvBrandFilter] = useState<string>("ALL");
  const [invFeaturedOnly, setInvFeaturedOnly] = useState(false);
  const [page, setPage] = useState(1);

  // Shipment form draft
  const [vessel, setVessel] = useState(shipment.vessel);
  const [voyage, setVoyage] = useState(shipment.voyage);
  const [route, setRoute] = useState(shipment.route);
  const [jevicCode, setJevicCode] = useState(shipment.jevicCode);
  const [stage, setStage] = useState<ShipmentInfo["stage"]>(shipment.stage);

  React.useEffect(() => {
    setVessel(shipment.vessel);
    setVoyage(shipment.voyage);
    setRoute(shipment.route);
    setJevicCode(shipment.jevicCode);
    setStage(shipment.stage);
  }, [shipment]);

  React.useEffect(() => {
    setContactWhatsappDraft(contactWhatsapp);
  }, [contactWhatsapp]);

  // Dashboard Metrics (Section 10)
  const metrics = useMemo(() => {
    const total = allVehicles.length;
    const drafts = allVehicles.filter((v) => v.publishStatus === "draft" || v.status === "DRAFT").length;
    const sold = allVehicles.filter(
      (v) => v.publishStatus === "sold" || v.status.toUpperCase() === "SOLD"
    ).length;
    const featured = allVehicles.filter((v) => Boolean(v.featured)).length;
    const available = total - drafts - sold;
    return { total, available, sold, drafts, featured };
  }, [allVehicles]);

  const recentUploads = useMemo(() => allVehicles.slice(0, 4), [allVehicles]);

  const filteredVehicles = useMemo(() => {
    const q = invSearch.trim().toLowerCase();
    return allVehicles.filter((v) => {
      const searchOk =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.brand.toLowerCase().includes(q) ||
        v.chassis.toLowerCase().includes(q) ||
        (v.stockId || "").toLowerCase().includes(q) ||
        (v.model || "").toLowerCase().includes(q);
      const brandOk = invBrandFilter === "ALL" || v.brand.toLowerCase() === invBrandFilter.toLowerCase();
      const featOk = !invFeaturedOnly || Boolean(v.featured);

      let statusOk = true;
      if (invStatusFilter === "PUBLISHED") statusOk = v.publishStatus !== "draft" && v.status.toUpperCase() !== "SOLD";
      else if (invStatusFilter === "DRAFT") statusOk = v.publishStatus === "draft" || v.status.toUpperCase() === "DRAFT";
      else if (invStatusFilter === "SOLD") statusOk = v.publishStatus === "sold" || v.status.toUpperCase() === "SOLD";
      else if (invStatusFilter === "RESERVED") statusOk = v.publishStatus === "reserved" || v.status.toUpperCase() === "RESERVED";

      return searchOk && brandOk && featOk && statusOk;
    });
  }, [allVehicles, invSearch, invStatusFilter, invBrandFilter, invFeaturedOnly]);

  const totalPages = Math.max(1, Math.ceil(filteredVehicles.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedVehicles = useMemo(
    () => filteredVehicles.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredVehicles, safePage]
  );

  const brandCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const v of allVehicles) {
      if (v.publishStatus === "draft") continue;
      const k = v.brand.toLowerCase();
      map[k] = (map[k] || 0) + 1;
    }
    return map;
  }, [allVehicles]);

  const confirmTargetVehicle = useMemo(
    () => allVehicles.find((v) => v.id === confirmDeleteId) || null,
    [allVehicles, confirmDeleteId]
  );

  const handleSaveShipment = (e: React.FormEvent) => {
    e.preventDefault();
    updateShipment({
      vessel: vessel.trim() || shipment.vessel,
      voyage: voyage.trim() || shipment.voyage,
      route: route.trim() || shipment.route,
      jevicCode: jevicCode.trim() || shipment.jevicCode,
      stage
    });
  };

  const handleSaveContactWhatsapp = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = contactWhatsappDraft.replace(/\D/g, "");
    if (contactWhatsappDraft.trim() && (digits.length < 8 || digits.length > 15)) {
      showToast("Enter a valid international WhatsApp number, including the country code.");
      return;
    }

    setSavingContactWhatsapp(true);
    try {
      await saveContactWhatsapp(contactWhatsappDraft);
    } finally {
      setSavingContactWhatsapp(false);
    }
  };

  const openAddWizard = () => {
    setEditingVehicle(null);
    setWizardOpen(true);
  };

  const openEditWizard = (v: Vehicle) => {
    setEditingVehicle(v);
    setWizardOpen(true);
    window.scrollTo({ top: 180, behavior: "smooth" });
  };

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="min-h-screen pt-20 sm:pt-24 pb-20 bg-zinc-50 text-zinc-900 dark:bg-[#050505] dark:text-white"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          {authLoading ? (
            <div className="py-24 flex flex-col items-center justify-center text-center border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-8">
              <div className="w-10 h-10 border-2 border-[#DA291C] border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-zinc-500">
                INITIALIZING ADMIN WORKSPACE...
              </p>
            </div>
          ) : !currentUser ? (
            <div className="py-16 sm:py-24 max-w-xl mx-auto text-center border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#0B0B0B] p-8 sm:p-12 shadow-xl">
              <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center bg-[#DA291C]/10 border border-[#DA291C]/40 text-[#DA291C]">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-semibold tracking-[0.24em] text-[#DA291C] uppercase">
                NEXORA YOKOHAMA COMMAND
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.06em] uppercase mt-2 mb-3">
                ADMIN SIGN IN REQUIRED
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
                Sign in with your Supabase administrator account to upload cars, attach gallery media &amp; videos,
                manage auction inquiries, and dispatch Ro-Ro vessel milestones.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={openAuthModal}
                  className="w-full sm:w-auto px-7 py-3.5 bg-[#DA291C] hover:bg-[#b82015] text-white text-[11px] font-bold tracking-[0.2em] uppercase transition"
                >
                  SIGN IN WITH SUPABASE
                </button>
                <Link
                  href="/"
                  className="w-full sm:w-auto px-7 py-3.5 border border-zinc-300 dark:border-white/20 text-[11px] font-semibold tracking-[0.2em] uppercase hover:border-[#DA291C] transition"
                >
                  RETURN TO SHOWROOM
                </Link>
              </div>
            </div>
          ) : !isAdmin ? (
            <div className="py-16 sm:py-24 max-w-xl mx-auto text-center border border-red-500/30 bg-white dark:bg-[#0B0B0B] p-8 sm:p-12 shadow-xl space-y-4">
              <div className="w-14 h-14 mx-auto flex items-center justify-center bg-red-500/10 border border-red-500/40 text-red-500">
                <Lock className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-semibold tracking-[0.24em] text-red-500 uppercase block">
                RESTRICTED OPERATIONS AREA
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.06em] uppercase">
                ADMIN PERMISSION REQUIRED
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Signed in as <strong>{currentUser.email}</strong>. This workspace is locked via Supabase RLS and admin
                role verification to authorized Nexora dealership operators only.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <Link
                  href="/profile"
                  className="px-6 py-3 bg-[#DA291C] text-white text-[11px] font-bold tracking-[0.18em] uppercase"
                >
                  GO TO BUYER PROFILE
                </Link>
                <Link
                  href="/"
                  className="px-6 py-3 border border-zinc-300 dark:border-white/20 text-[11px] font-semibold tracking-[0.18em] uppercase"
                >
                  SHOWROOM
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-6 sm:space-y-8">
              {/* Top Admin Header */}
              <section className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-5 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                      YOKOHAMA EXPORT OPERATIONS
                    </span>
                    <span className="px-2 py-0.5 text-[9px] font-bold tracking-[0.18em] uppercase bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 truncate max-w-full">
                      ADMIN: {currentUser.email}
                    </span>
                  </div>
                  <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.05em] uppercase">
                    NEXORA ADMIN PANEL
                  </h1>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                    Complete Car Upload System, Supabase Storage &amp; RLS inventory management, auction orders, and Ro-Ro
                    vessel dispatch.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center border border-zinc-300 dark:border-white/15 p-0.5">
                    {(["USD", "PKR", "JPY"] as const).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setCurrency(code)}
                        className={`px-2.5 py-1.5 text-[10px] font-bold tracking-wider transition ${
                          currency === code ? "bg-[#DA291C] text-white" : "hover:text-[#DA291C]"
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                  <Link
                    href="/profile"
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.18em] uppercase hover:border-[#DA291C] transition"
                  >
                    <UserCircle2 className="w-3.5 h-3.5" />
                    MY PROFILE
                  </Link>
                  <Link
                    href="/#collection"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-zinc-900 dark:bg-white text-white dark:text-black text-[10px] font-bold tracking-[0.18em] uppercase hover:bg-[#DA291C] dark:hover:bg-[#DA291C] dark:hover:text-white transition"
                  >
                    LIVE SHOWROOM
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </section>

              {/* Supabase Sync & Schema Status Bar */}
              <section className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Database className={`w-4 h-4 shrink-0 ${supabaseSchemaReady ? "text-emerald-500" : "text-amber-500"}`} />
                  <span className="truncate">
                    {supabaseSchemaReady ? (
                      <>
                        <strong className="text-emerald-500">Supabase Cloud Synced:</strong> `cars` table &amp; RLS active.
                      </>
                    ) : (
                      <>
                        <strong className="text-amber-500">Setup Pending:</strong> Run{" "}
                        <code className="px-1 py-0.5 bg-zinc-100 dark:bg-white/10">supabase/schema.sql</code> in Supabase SQL
                        Editor to enable live `cars` table &amp; `car-media` bucket.
                        {supabaseLastSyncError ? ` (${supabaseLastSyncError})` : ""}
                      </>
                    )}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => refreshVehiclesFromDb().then(() => showToast("Checked Supabase `cars` connection."))}
                  className="px-3 py-1.5 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-wider uppercase hover:border-[#DA291C]"
                >
                  RE-CHECK DB SYNC
                </button>
              </section>

              {/* Auction House / Site Coming Soon Lock Control */}
              <section
                className={`border p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 transition-colors ${
                  comingSoon
                    ? "border-[#DA291C]/50 bg-[#DA291C]/[0.06] dark:bg-[#DA291C]/10"
                    : "border-emerald-500/40 bg-emerald-500/[0.06] dark:bg-emerald-500/10"
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-10 h-10 shrink-0 flex items-center justify-center border ${
                      comingSoon
                        ? "border-[#DA291C]/50 bg-[#DA291C]/15 text-[#DA291C]"
                        : "border-emerald-500/40 bg-emerald-500/15 text-emerald-500"
                    }`}
                  >
                    {comingSoon ? <Lock className="w-5 h-5" /> : <Globe className="w-5 h-5" />}
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-lg sm:text-xl font-bold tracking-[0.06em] uppercase">
                        AUCTION HOUSE COMING SOON MODE
                      </h2>
                      <span
                        className={`px-2 py-0.5 text-[9px] font-bold tracking-[0.18em] uppercase border ${
                          comingSoon
                            ? "bg-[#DA291C] text-white border-[#DA291C]"
                            : "bg-emerald-600 text-white border-emerald-600"
                        }`}
                      >
                        {comingSoon ? "ON • SITE LOCKED" : "OFF • SITE LIVE"}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300">
                      {comingSoon
                        ? "Active: Visitors see Coming Soon on the Auction House and cannot open any route except /admin. All site code & listings stay preserved."
                        : "Unlocked: All showroom, auction, profile, and brand pages are publicly accessible."}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    disabled={togglingComingSoon}
                    onClick={async () => {
                      setTogglingComingSoon(true);
                      try {
                        await setComingSoonMode(!comingSoon);
                      } finally {
                        setTogglingComingSoon(false);
                      }
                    }}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-[11px] font-bold tracking-[0.18em] uppercase transition disabled:opacity-60 ${
                      comingSoon
                        ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                        : "bg-[#DA291C] hover:bg-[#b82015] text-white"
                    }`}
                  >
                    <Power className="w-3.5 h-3.5" />
                    {togglingComingSoon
                      ? "UPDATING..."
                      : comingSoon
                        ? "COMING SOON: ON -> TURN OFF"
                        : "COMING SOON: OFF -> TURN ON"}
                  </button>
                  <Link
                    href="/"
                    target="_blank"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.16em] uppercase hover:border-[#DA291C] transition"
                  >
                    {comingSoon ? "VIEW LOCK SCREEN" : "OPEN LIVE SITE"}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </section>

              {/* Section 10: Complete Dashboard Analytics KPI Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4">
                  <p className="text-[10px] tracking-[0.16em] uppercase text-zinc-500">TOTAL CARS</p>
                  <p className="font-display text-3xl font-semibold mt-1">{metrics.total}</p>
                </div>
                <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4">
                  <p className="text-[10px] tracking-[0.16em] uppercase text-zinc-500">AVAILABLE CARS</p>
                  <p className="font-display text-3xl font-semibold mt-1 text-emerald-500">{metrics.available}</p>
                </div>
                <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4">
                  <p className="text-[10px] tracking-[0.16em] uppercase text-zinc-500">SOLD CARS</p>
                  <p className="font-display text-3xl font-semibold mt-1 text-zinc-400">{metrics.sold}</p>
                </div>
                <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4">
                  <p className="text-[10px] tracking-[0.16em] uppercase text-zinc-500">DRAFT CARS</p>
                  <p className="font-display text-3xl font-semibold mt-1 text-amber-500">{metrics.drafts}</p>
                </div>
                <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4">
                  <p className="text-[10px] tracking-[0.16em] uppercase text-zinc-500">FEATURED CARS</p>
                  <p className="font-display text-3xl font-semibold mt-1 text-[#DA291C]">{metrics.featured}</p>
                </div>
                <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4">
                  <p className="text-[10px] tracking-[0.16em] uppercase text-zinc-500">AUCTION ORDERS</p>
                  <p className="font-display text-3xl font-semibold mt-1">{adminOrders.length}</p>
                </div>
              </div>

              {/* Admin Navigation Tabs */}
              <div
                role="tablist"
                aria-label="Admin workspace sections"
                className="flex flex-wrap gap-2 border-b border-zinc-200 dark:border-white/10 pb-3"
              >
                {[
                  { id: "inventory" as const, label: `CAR UPLOAD & INVENTORY (${allVehicles.length})`, icon: CarFront },
                  { id: "dispatches" as const, label: "DISPATCHES (4)", icon: Newspaper },
                  { id: "greatest_hits" as const, label: `GREATEST HITS (${greatestHits.length})`, icon: Sparkles },
                  { id: "orders" as const, label: `AUCTION ORDERS (${adminOrders.length})`, icon: ClipboardList },
                  { id: "shipment" as const, label: "SHIPMENT TRACKER", icon: Ship },
                  { id: "brands" as const, label: `24 BRANDS (${BRANDS.length})`, icon: Layers },
                  { id: "contact" as const, label: "CONTACT SETTINGS", icon: Phone }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold tracking-[0.18em] uppercase transition border ${
                        active
                          ? "bg-[#DA291C] text-white border-[#DA291C]"
                          : "bg-white dark:bg-[#0B0B0B] text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-white/10 hover:border-[#DA291C]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* TAB 1: PROFESSIONAL CAR UPLOAD & INVENTORY MANAGER */}
              {activeTab === "inventory" && (
                <section className="space-y-6">
                  {/* Action Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">
                        INVENTORY &amp; CAR UPLOAD COMMAND
                      </h2>
                      <p className="text-xs text-zinc-500">
                        Upload complete vehicle listings with multi-angle galleries, walkaround videos, SEO &amp; Draft
                        controls. Published cars sync automatically to the showroom.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => (wizardOpen ? setWizardOpen(false) : openAddWizard())}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#DA291C] hover:bg-[#b82015] text-white text-[11px] font-bold tracking-[0.18em] uppercase transition"
                    >
                      <Plus className="w-4 h-4" />
                      {wizardOpen ? "CLOSE UPLOAD WIZARD" : "ADD / UPLOAD NEW CAR"}
                    </button>
                  </div>

                  {/* Full 9-Section Upload / Edit Wizard */}
                  {wizardOpen && (
                    <CarUploadWizard
                      key={editingVehicle?.id || "new-car"}
                      initialVehicle={editingVehicle}
                      onSaveCar={saveFullVehicle}
                      onPreviewCar={(previewCar) => openVehicleModal(previewCar)}
                      onClose={() => {
                        setWizardOpen(false);
                        setEditingVehicle(null);
                      }}
                    />
                  )}

                  {/* Recently Uploaded Cars Quick Strip */}
                  {!wizardOpen && recentUploads.length > 0 && (
                    <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4 sm:p-5 space-y-3">
                      <span className="text-[10px] font-bold tracking-[0.2em] text-[#DA291C] uppercase block">
                        RECENTLY UPLOADED / LATEST UNITS
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {recentUploads.map((v) => (
                          <div
                            key={v.id}
                            className="p-2.5 border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-black/40 flex items-center gap-3 min-w-0"
                          >
                            <img src={v.image} alt={v.title} className="w-16 h-12 object-cover shrink-0 bg-zinc-900" />
                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] font-bold uppercase truncate">{v.title}</p>
                              <p className="text-[10px] text-zinc-500">
                                {v.year} &bull; {formatPrice(v.fobUsd)}
                              </p>
                              <span className="text-[9px] font-bold text-[#DA291C] uppercase">
                                {v.publishStatus === "draft" ? "DRAFT" : v.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Search & Filter Toolbar */}
                  <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="relative flex-1 max-w-md">
                      <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search by car name, brand, chassis or stock ID..."
                        value={invSearch}
                        onChange={(e) => {
                          setInvSearch(e.target.value);
                          setPage(1);
                        }}
                        className="w-full pl-9 pr-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 focus:outline-none focus:border-[#DA291C]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {(["ALL", "PUBLISHED", "DRAFT", "RESERVED", "SOLD"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => {
                            setInvStatusFilter(st);
                            setPage(1);
                          }}
                          className={`px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase border transition ${
                            invStatusFilter === st
                              ? "bg-[#DA291C] text-white border-[#DA291C]"
                              : "border-zinc-300 dark:border-white/15 hover:border-[#DA291C]"
                          }`}
                        >
                          {st}
                        </button>
                      ))}

                      <select
                        aria-label="Filter by brand"
                        value={invBrandFilter}
                        onChange={(e) => {
                          setInvBrandFilter(e.target.value);
                          setPage(1);
                        }}
                        className="px-2.5 py-1.5 text-[10px] font-bold uppercase bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-white/15"
                      >
                        <option value="ALL">ALL BRANDS</option>
                        {BRANDS.map((b) => (
                          <option key={b.slug} value={b.id}>
                            {b.name}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => {
                          setInvFeaturedOnly((p) => !p);
                          setPage(1);
                        }}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-bold uppercase border transition ${
                          invFeaturedOnly
                            ? "border-[#DA291C] bg-[#DA291C]/15 text-[#DA291C]"
                            : "border-zinc-300 dark:border-white/15"
                        }`}
                      >
                        <Star className="w-3 h-3" />
                        FEATURED
                      </button>
                    </div>
                  </div>

                  {/* Inventory List */}
                  {pagedVehicles.length === 0 ? (
                    <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-10 text-center space-y-3">
                      <p className="font-display text-2xl uppercase">NO MATCHING VEHICLES</p>
                      <button
                        type="button"
                        onClick={() => {
                          setInvSearch("");
                          setInvStatusFilter("ALL");
                          setInvBrandFilter("ALL");
                          setInvFeaturedOnly(false);
                        }}
                        className="px-5 py-2.5 bg-[#DA291C] text-white text-[10px] font-bold uppercase tracking-wider"
                      >
                        RESET FILTERS
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {pagedVehicles.map((v) => {
                        const isDraft = v.publishStatus === "draft" || v.status.toUpperCase() === "DRAFT";
                        const isSold = v.publishStatus === "sold" || v.status.toUpperCase() === "SOLD";
                        return (
                          <div
                            key={v.id}
                            className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4"
                          >
                            <div className="flex items-start sm:items-center gap-4 min-w-0">
                              <img
                                src={v.image}
                                alt={v.title}
                                className="w-24 h-16 sm:w-32 sm:h-20 object-cover bg-zinc-900 shrink-0"
                              />
                              <div className="min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold tracking-[0.16em] uppercase">
                                  <span className="text-[#DA291C]">
                                    {v.brand} &bull; {v.year} &bull; GRADE {v.grade}
                                  </span>
                                  {v.featured && (
                                    <span className="px-1.5 py-0.5 bg-amber-500/20 text-amber-500 text-[9px]">
                                      FEATURED
                                    </span>
                                  )}
                                  {isDraft && (
                                    <span className="px-1.5 py-0.5 bg-amber-500 text-black text-[9px]">DRAFT</span>
                                  )}
                                  {isSold && (
                                    <span className="px-1.5 py-0.5 bg-zinc-700 text-white text-[9px]">SOLD</span>
                                  )}
                                </div>
                                <h3 className="font-display text-lg sm:text-xl font-semibold uppercase tracking-wide truncate">
                                  {v.title}
                                </h3>
                                <p className="text-xs text-zinc-500">
                                  {v.stockId || v.lotNumber} &bull; {v.mileageKm.toLocaleString()} km &bull;{" "}
                                  <strong className="text-zinc-900 dark:text-white">{formatPrice(v.fobUsd)}</strong>
                                  {v.mediaGallery && v.mediaGallery.length > 0 && ` • ${v.mediaGallery.length} photos`}
                                  {v.videoUrl && " • Video attached"}
                                </p>
                              </div>
                            </div>

                            {/* Section 9 Row Publishing Actions */}
                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => openEditWizard(v)}
                                className="inline-flex items-center gap-1.5 px-3 py-2 border border-zinc-300 dark:border-white/15 text-[10px] font-bold uppercase tracking-wider hover:border-[#DA291C]"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                EDIT
                              </button>

                              <button
                                type="button"
                                onClick={() => openVehicleModal(v)}
                                className="inline-flex items-center gap-1.5 px-3 py-2 border border-zinc-300 dark:border-white/15 text-[10px] font-bold uppercase tracking-wider hover:border-[#DA291C]"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                PREVIEW
                              </button>

                              {!isSold && (
                                <button
                                  type="button"
                                  onClick={() => updateVehicleStatus(v.id, "SOLD")}
                                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-zinc-300 dark:border-white/15 text-[10px] font-bold uppercase tracking-wider hover:border-[#DA291C]"
                                >
                                  <Tag className="w-3.5 h-3.5" />
                                  MARK SOLD
                                </button>
                              )}

                              {isDraft && (
                                <button
                                  type="button"
                                  onClick={() => updateVehicleStatus(v.id, "IN YOKOHAMA YARD")}
                                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#DA291C] text-white text-[10px] font-bold uppercase tracking-wider"
                                >
                                  PUBLISH
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => duplicateVehicle(v.id)}
                                title="Duplicate Listing"
                                className="inline-flex items-center gap-1.5 px-3 py-2 border border-zinc-300 dark:border-white/15 text-[10px] font-bold uppercase tracking-wider hover:border-[#DA291C]"
                              >
                                <Copy className="w-3.5 h-3.5" />
                                DUPLICATE
                              </button>

                              <button
                                type="button"
                                aria-label={`Delete ${v.title}`}
                                onClick={() => setConfirmDeleteId(v.id)}
                                className="p-2 border border-zinc-300 dark:border-white/15 text-zinc-500 hover:text-red-500 hover:border-red-500 transition"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Pagination Bar */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-zinc-200 dark:border-white/10 text-xs">
                      <span className="text-zinc-500">
                        Page <strong>{safePage}</strong> of <strong>{totalPages}</strong> ({filteredVehicles.length}{" "}
                        results)
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={safePage <= 1}
                          onClick={() => setPage((p) => Math.max(1, p - 1))}
                          className="px-3 py-1.5 border border-zinc-300 dark:border-white/20 disabled:opacity-40 uppercase text-[10px] font-bold"
                        >
                          PREV
                        </button>
                        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pNum) => (
                          <button
                            key={pNum}
                            type="button"
                            onClick={() => setPage(pNum)}
                            className={`w-8 h-8 text-[10px] font-bold border ${
                              pNum === safePage
                                ? "bg-[#DA291C] text-white border-[#DA291C]"
                                : "border-zinc-300 dark:border-white/15"
                            }`}
                          >
                            {pNum}
                          </button>
                        ))}
                        <button
                          type="button"
                          disabled={safePage >= totalPages}
                          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                          className="px-3 py-1.5 border border-zinc-300 dark:border-white/20 disabled:opacity-40 uppercase text-[10px] font-bold"
                        >
                          NEXT
                        </button>
                      </div>
                    </div>
                  )}
                </section>
              )}

              {/* TAB 2: DISPATCHES 4-SLIDE EDITOR */}
              {activeTab === "dispatches" && <DispatchesEditor />}

              {/* TAB 2B: GREATEST HITS CAR PICS UPLOAD MANAGER */}
              {activeTab === "greatest_hits" && <GreatestHitsEditor />}

              {/* TAB 3: AUCTION ORDERS */}
              {activeTab === "orders" && (
                <section className="space-y-4">
                  <div>
                    <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">
                      CLIENT AUCTION ORDERS &amp; PORT INQUIRIES
                    </h2>
                    <p className="text-xs text-zinc-500">
                      Every contact form lead and custom auction request submitted on Nexora Motors appears here.
                    </p>
                  </div>

                  {adminOrders.length === 0 ? (
                    <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-10 text-center space-y-2">
                      <ClipboardList className="w-9 h-9 mx-auto text-zinc-400" />
                      <p className="font-display text-xl uppercase">NO CLIENT INQUIRIES LOGGED</p>
                      <p className="text-xs text-zinc-500">
                        Submit a test request from the homepage Contact form or New Request modal to inspect it here.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {adminOrders.map((order) => (
                        <div
                          key={order.id}
                          className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                        >
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-zinc-500">
                              <span>{order.id}</span>
                              <span>&bull;</span>
                              <span>{order.date}</span>
                              {order.buyerName && (
                                <>
                                  <span>&bull;</span>
                                  <span className="text-zinc-900 dark:text-white font-semibold">{order.buyerName}</span>
                                </>
                              )}
                              {order.buyerPhone && (
                                <>
                                  <span>&bull;</span>
                                  <span>{order.buyerPhone}</span>
                                </>
                              )}
                            </div>
                            <h3 className="font-display text-xl font-semibold uppercase tracking-wide">
                              {order.vehicle}
                            </h3>
                            <p className="text-xs text-zinc-500 flex items-center gap-1.5">
                              <Anchor className="w-3.5 h-3.5 text-[#DA291C]" />
                              {order.port}
                            </p>
                            {order.notes && (
                              <p className="text-xs text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-black/40 p-2.5 border border-zinc-200/70 dark:border-white/10 mt-2">
                                {order.notes}
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            <select
                              aria-label={`Order status for ${order.id}`}
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                              className="px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 focus:outline-none focus:border-[#DA291C]"
                            >
                              {ORDER_STATUSES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>

                            <button
                              type="button"
                              aria-label={`Delete order ${order.id}`}
                              onClick={() => deleteOrder(order.id)}
                              className="p-2 border border-zinc-300 dark:border-white/15 text-zinc-500 hover:text-red-500 hover:border-red-500 transition"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* TAB 3: SHIPMENT TRACKER */}
              {activeTab === "shipment" && (
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <form
                    onSubmit={handleSaveShipment}
                    className="lg:col-span-7 border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-6 space-y-5"
                  >
                    <div>
                      <span className="text-[10px] font-semibold tracking-[0.2em] text-[#DA291C] uppercase">
                        YOKOHAMA RO-RO DISPATCH
                      </span>
                      <h2 className="font-display text-2xl font-semibold uppercase tracking-wide mt-1">
                        BROADCAST LIVE VESSEL MILESTONE
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1.5">
                          VESSEL NAME
                        </label>
                        <input
                          type="text"
                          value={vessel}
                          onChange={(e) => setVessel(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1.5">
                          VOYAGE NUMBER
                        </label>
                        <input
                          type="text"
                          value={voyage}
                          onChange={(e) => setVoyage(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1.5">
                          SHIPPING ROUTE
                        </label>
                        <input
                          type="text"
                          value={route}
                          onChange={(e) => setRoute(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1.5">
                          JEVIC CERTIFICATE CODE
                        </label>
                        <input
                          type="text"
                          value={jevicCode}
                          onChange={(e) => setJevicCode(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm font-mono bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-2">
                        EXPORT PROGRESS STAGE (SYNCED TO MEMBER PROFILE)
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {([
                          { s: 1, label: "01. AUCTION WON" },
                          { s: 2, label: "02. JEVIC CHECK" },
                          { s: 3, label: "03. VESSEL LOADED" },
                          { s: 4, label: "04. PORT ARRIVED" }
                        ] as const).map((item) => (
                          <button
                            key={item.s}
                            type="button"
                            onClick={() => setStage(item.s)}
                            className={`p-3 text-left border text-[10px] font-bold tracking-[0.14em] uppercase transition ${
                              stage === item.s
                                ? "bg-[#DA291C] text-white border-[#DA291C]"
                                : "bg-zinc-50 dark:bg-black/50 border-zinc-300 dark:border-white/15 hover:border-[#DA291C]"
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#DA291C] hover:bg-[#b82015] text-white text-[11px] font-bold tracking-[0.2em] uppercase transition"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      PUBLISH SHIPMENT UPDATE
                    </button>
                  </form>

                  <aside className="lg:col-span-5 border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-6 space-y-4">
                    <h3 className="font-display text-xl font-semibold uppercase tracking-wide">
                      FREIGHT RATE REFERENCE
                    </h3>
                    <div className="space-y-2.5 text-xs">
                      {Object.entries(PORT_FREIGHT_USD).map(([portName, usd]) => (
                        <div
                          key={portName}
                          className="flex items-center justify-between py-2 border-b border-zinc-200 dark:border-white/10"
                        >
                          <span className="text-zinc-600 dark:text-zinc-400">{portName}</span>
                          <span className="font-mono font-semibold">{formatPrice(usd)}</span>
                        </div>
                      ))}
                    </div>
                  </aside>
                </section>
              )}

              {/* TAB 4: 24 BRANDS OVERVIEW */}
              {activeTab === "brands" && (
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {BRANDS.map((b) => {
                    const liveUnits = brandCounts[b.id.toLowerCase()] || 0;
                    return (
                      <div
                        key={b.slug}
                        className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-semibold tracking-[0.18em] text-[#DA291C] uppercase">
                              {b.origin}
                            </span>
                            <span className="text-[10px] font-mono text-zinc-500">{liveUnits} PUBLISHED</span>
                          </div>
                          <h3 className="font-display text-xl font-semibold uppercase tracking-wide mt-1">{b.name}</h3>
                          <p className="text-xs text-zinc-500 mt-0.5">{b.count}</p>
                        </div>
                        <Link
                          href={`/brands/${b.slug}`}
                          className="inline-flex items-center justify-between px-3 py-2 border border-zinc-200 dark:border-white/15 text-[10px] font-bold tracking-[0.16em] uppercase hover:border-[#DA291C] hover:text-[#DA291C] transition"
                        >
                          OPEN SHOWROOM
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    );
                  })}
                </section>
              )}

              {activeTab === "contact" && (
                <section className="max-w-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-6 sm:p-8 space-y-5">
                  <div>
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-[#DA291C] uppercase">
                      PUBLIC CONTACT
                    </span>
                    <h2 className="font-display text-2xl font-semibold uppercase tracking-wide mt-1">
                      WHATSAPP CONTACT NUMBER
                    </h2>
                    <p className="text-xs text-zinc-500 mt-2">
                      This number appears in the Contact section and opens a WhatsApp chat. Include your country code.
                    </p>
                  </div>
                  <form onSubmit={handleSaveContactWhatsapp} className="space-y-4">
                    <label className="block">
                      <span className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1.5">
                        WHATSAPP NUMBER
                      </span>
                      <input
                        type="tel"
                        inputMode="tel"
                        value={contactWhatsappDraft}
                        onChange={(e) => setContactWhatsappDraft(e.target.value)}
                        placeholder="+92 300 1234567"
                        className="w-full px-3.5 py-3 text-sm bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                      />
                    </label>
                    <p className="text-[10px] text-zinc-500">
                      Use an international format, for example +92 300 1234567. Leave blank to hide the WhatsApp contact.
                    </p>
                    <button
                      type="submit"
                      disabled={savingContactWhatsapp}
                      className="px-6 py-3 bg-[#DA291C] hover:bg-[#b82015] text-white text-[11px] font-bold tracking-[0.18em] uppercase transition disabled:opacity-60"
                    >
                      {savingContactWhatsapp ? "SAVING..." : "SAVE WHATSAPP NUMBER"}
                    </button>
                  </form>
                </section>
              )}
            </div>
          )}
        </div>

        {/* Delete Confirmation Dialog */}
        {confirmTargetVehicle && (
          <div
            className="fixed inset-0 z-[1300] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Confirm vehicle deletion"
          >
            <div className="w-full max-w-md bg-white dark:bg-[#0E0E10] text-zinc-900 dark:text-white border border-red-500/40 p-6 space-y-4 shadow-2xl">
              <div className="flex items-center gap-3 text-red-500">
                <AlertTriangle className="w-6 h-6 shrink-0" />
                <h3 className="font-display text-2xl font-bold uppercase">CONFIRM DELETE</h3>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
                Are you sure you want to permanently remove{" "}
                <strong>
                  {confirmTargetVehicle.year} {confirmTargetVehicle.title}
                </strong>{" "}
                from the Nexora inventory and Supabase database?
              </p>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(null)}
                  className="px-4 py-2 border border-zinc-300 dark:border-white/20 text-xs font-bold uppercase"
                >
                  CANCEL
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const id = confirmTargetVehicle.id;
                    setConfirmDeleteId(null);
                    await deleteVehicle(id);
                  }}
                  className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase"
                >
                  DELETE PERMANENTLY
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
      <VehicleModal />
      <AuthAndPortal />
    </>
  );
}
