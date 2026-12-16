"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Anchor,
  ArrowUpRight,
  CarFront,
  CheckCircle2,
  ClipboardList,
  Globe2,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Plus,
  Save,
  Settings,
  ShieldCheck,
  Ship,
  Trash2,
  UserCheck
} from "lucide-react";
import { PORT_FREIGHT_USD } from "@/data/nexoraData";
import { getCarDetailHref } from "@/data/makerModelsData";
import { getVehiclePriceCaption } from "@/lib/inventoryCsv";
import { useApp } from "./AppContext";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { VehicleModal } from "./VehicleModal";
import { AuthAndPortal } from "./AuthAndPortal";

type ProfileTab = "settings" | "garage" | "orders" | "shipping";

const BUYER_TYPES = [
  "Individual / Private Import",
  "Licensed Motor Dealer",
  "Corporate Fleet Procurement"
];

const SHIPMENT_STAGES = [
  {
    step: 1,
    title: "01. STOCK RESERVED & CONFIRMED",
    desc: "Proforma Invoice settled & stock unit allocated in export yard."
  },
  {
    step: 2,
    title: "02. JEVIC ODOMETER CHECK",
    desc: "Pre-export radiation inspection & mileage verification in Yokohama."
  },
  {
    step: 3,
    title: "03. VESSEL LOADING",
    desc: "Loaded onto dedicated Ro-Ro carrier at Yokohama Daikoku Pier."
  },
  {
    step: 4,
    title: "04. PORT ARRIVAL & CLEARING",
    desc: "Bill of Lading surrendered and customs clearance desk active."
  }
] as const;

export function ProfilePageClient() {
  const router = useRouter();
  const {
    currentUser,
    authLoading,
    openAuthModal,
    logout,
    updateProfile,
    vehicles,
    isSavedInGarage,
    toggleGarage,
    openVehicleModal,
    openInquiryModal,
    formatPrice,
    currency,
    setCurrency,
    shipment
  } = useApp();

  const [activeTab, setActiveTab] = useState<ProfileTab>("settings");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [buyerType, setBuyerType] = useState(BUYER_TYPES[0]);
  const [port, setPort] = useState("Karachi / Port Qasim (PK)");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || "");
      setPhone(currentUser.phone || "");
      setBuyerType(currentUser.type || BUYER_TYPES[0]);
      setPort(currentUser.port || "Karachi / Port Qasim (PK)");
    }
  }, [currentUser]);

  const savedVehicles = useMemo(
    () => vehicles.filter((v) => isSavedInGarage(v.id)),
    [vehicles, isSavedInGarage]
  );

  const initials = useMemo(() => {
    if (!currentUser?.name) return "NX";
    return currentUser.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "NX";
  }, [currentUser]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      await updateProfile({
        name: name.trim(),
        phone: phone.trim(),
        type: buyerType,
        port
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    router.push("/");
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
                VERIFYING SUPABASE SESSION...
              </p>
            </div>
          ) : !currentUser ? (
            <div className="py-16 sm:py-24 max-w-xl mx-auto text-center border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#0B0B0B] p-8 sm:p-12 shadow-xl">
              <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center bg-[#DA291C]/10 border border-[#DA291C]/40 text-[#DA291C]">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-semibold tracking-[0.24em] text-[#DA291C] uppercase">
                NEXORA BUYER PORTAL
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.06em] uppercase mt-2 mb-3">
                MEMBER SIGN IN REQUIRED
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
                Sign in with your verified Supabase buyer account to manage your export profile, saved
                JDM garage, stock orders, and Yokohama Ro-Ro shipment tracking.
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
                  BACK TO SHOWROOM
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-6 sm:space-y-8">
              {/* Top Profile Hero Banner */}
              <section className="relative overflow-hidden border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-5 sm:p-8 shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 min-w-0">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 bg-[#DA291C] text-white flex items-center justify-center font-display text-2xl sm:text-3xl font-bold tracking-wider">
                      {initials}
                    </div>
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                          VERIFIED BUYER PROFILE
                        </span>
                        <span className="px-2 py-0.5 text-[9px] font-bold tracking-[0.18em] uppercase bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                          SUPABASE LIVE
                        </span>
                      </div>
                      <h1 className="font-display text-2xl sm:text-4xl font-semibold tracking-[0.05em] uppercase truncate">
                        {currentUser.name}
                      </h1>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                        <span className="inline-flex items-center gap-1.5 truncate">
                          <Mail className="w-3.5 h-3.5 text-[#DA291C] shrink-0" />
                          <span className="truncate">{currentUser.email}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#DA291C] shrink-0" />
                          {currentUser.port}
                        </span>
                        {currentUser.phone && (
                          <span className="inline-flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-[#DA291C] shrink-0" />
                            {currentUser.phone}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                    <Link
                      href="/admin"
                      className="inline-flex items-center gap-2 px-4 py-2.5 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.18em] uppercase hover:border-[#DA291C] hover:text-[#DA291C] transition"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      ADMIN PANEL
                    </Link>
                    <button
                      type="button"
                      onClick={() => openInquiryModal()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#DA291C] hover:bg-[#b82015] text-white text-[10px] font-bold tracking-[0.18em] uppercase transition"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      NEW REQUEST
                    </button>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="inline-flex items-center gap-2 px-4 py-2.5 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.18em] uppercase text-zinc-700 dark:text-zinc-300 hover:border-red-500 hover:text-red-500 transition"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      SIGN OUT
                    </button>
                  </div>
                </div>

                {/* Quick KPI Bar */}
                <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-3.5 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/10">
                    <p className="text-[10px] tracking-[0.18em] uppercase text-zinc-500">SAVED GARAGE</p>
                    <p className="font-display text-2xl font-semibold mt-1">
                      {savedVehicles.length} VEHICLES
                    </p>
                  </div>
                  <div className="p-3.5 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/10">
                    <p className="text-[10px] tracking-[0.18em] uppercase text-zinc-500">STOCK ORDERS</p>
                    <p className="font-display text-2xl font-semibold mt-1">
                      {currentUser.orders.length} ACTIVE
                    </p>
                  </div>
                  <div className="p-3.5 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/10">
                    <p className="text-[10px] tracking-[0.18em] uppercase text-zinc-500">RO-RO TRACKER</p>
                    <p className="font-display text-2xl font-semibold mt-1 text-[#DA291C]">
                      STAGE {shipment.stage} / 4
                    </p>
                  </div>
                  <div className="p-3.5 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/10 flex flex-col justify-between min-w-0">
                    <p className="text-[10px] tracking-[0.18em] uppercase text-zinc-500">QUOTE CURRENCY</p>
                    <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 mt-1.5">
                      {(["USD", "PKR", "JPY"] as const).map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setCurrency(code)}
                          className={`px-2 sm:px-2.5 py-1 text-[9px] sm:text-[10px] font-bold tracking-wider transition ${
                            currency === code
                              ? "bg-[#DA291C] text-white"
                              : "border border-zinc-300 dark:border-white/15 hover:border-[#DA291C]"
                          }`}
                        >
                          {code}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Tab Navigation */}
              <div
                role="tablist"
                aria-label="Profile workspace sections"
                className="flex flex-wrap gap-2 border-b border-zinc-200 dark:border-white/10 pb-3"
              >
                {[
                  { id: "settings" as const, label: "PROFILE SETTINGS", icon: Settings },
                  { id: "garage" as const, label: `MY GARAGE (${savedVehicles.length})`, icon: CarFront },
                  { id: "orders" as const, label: `STOCK ORDERS (${currentUser.orders.length})`, icon: ClipboardList },
                  { id: "shipping" as const, label: "SHIPPING TRACKER", icon: Ship }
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

              {/* Tab 1: Profile Settings */}
              {activeTab === "settings" && (
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <form
                    onSubmit={handleSaveProfile}
                    className="lg:col-span-8 border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-5 sm:p-8 space-y-5"
                  >
                    <div>
                      <span className="text-[10px] font-semibold tracking-[0.2em] text-[#DA291C] uppercase">
                        SUPABASE ACCOUNT METADATA
                      </span>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.04em] uppercase mt-1">
                        EXPORT &amp; CONSIGNEE SETTINGS
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-1.5">
                          FULL NAME / COMPANY
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 focus:outline-none focus:border-[#DA291C]"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-1.5">
                          EMAIL ADDRESS (VERIFIED)
                        </label>
                        <input
                          type="email"
                          readOnly
                          value={currentUser.email}
                          className="w-full px-3.5 py-2.5 text-sm bg-zinc-100 dark:bg-zinc-900/70 border border-zinc-200 dark:border-white/10 text-zinc-500 cursor-not-allowed"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-1.5">
                          WHATSAPP / DIRECT PHONE
                        </label>
                        <input
                          type="tel"
                          placeholder="+92 300 0000000"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 focus:outline-none focus:border-[#DA291C]"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-1.5">
                          BUYER CLASSIFICATION
                        </label>
                        <select
                          value={buyerType}
                          onChange={(e) => setBuyerType(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 focus:outline-none focus:border-[#DA291C]"
                        >
                          {BUYER_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-1.5">
                        DEFAULT DESTINATION PORT
                      </label>
                      <select
                        value={port}
                        onChange={(e) => setPort(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 focus:outline-none focus:border-[#DA291C]"
                      >
                        {Object.keys(PORT_FREIGHT_USD).map((p) => (
                          <option key={p} value={p}>
                            {p} (+{formatPrice(PORT_FREIGHT_USD[p])} Freight)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        disabled={saving}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#DA291C] hover:bg-[#b82015] disabled:opacity-60 text-white text-[11px] font-bold tracking-[0.2em] uppercase transition"
                      >
                        <Save className="w-4 h-4" />
                        {saving ? "SAVING TO SUPABASE..." : "SAVE PROFILE CHANGES"}
                      </button>
                    </div>
                  </form>

                  <aside className="lg:col-span-4 border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-5 sm:p-6 space-y-5">
                    <div className="flex items-center gap-2 text-[#DA291C]">
                      <UserCheck className="w-5 h-5" />
                      <h3 className="font-display text-xl font-semibold tracking-[0.06em] uppercase">
                        YOKOHAMA CONCIERGE DESK
                      </h3>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      Your Supabase buyer profile syncs directly with our Yokohama stock export desk and
                      destination port documentation team.
                    </p>
                    <div className="space-y-3 text-xs border-t border-zinc-200 dark:border-white/10 pt-4">
                      <div className="flex justify-between gap-2">
                        <span className="text-zinc-500">Account ID</span>
                        <span className="font-mono text-[11px] truncate max-w-[180px]">{currentUser.id}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-zinc-500">Active Port</span>
                        <span className="font-semibold text-right">{currentUser.port}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-zinc-500">Vessel Assignment</span>
                        <span className="font-semibold">{shipment.vessel}</span>
                      </div>
                    </div>
                    <Link
                      href="/#collection"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.18em] uppercase hover:border-[#DA291C] transition"
                    >
                      EXPLORE READY STOCK
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </aside>
                </section>
              )}

              {/* Tab 2: My Garage */}
              {activeTab === "garage" && (
                <section className="space-y-4">
                  {savedVehicles.length === 0 ? (
                    <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-10 text-center space-y-4">
                      <CarFront className="w-10 h-10 mx-auto text-zinc-400" />
                      <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">
                        YOUR GARAGE IS EMPTY
                      </h2>
                      <p className="text-xs sm:text-sm text-zinc-500 max-w-md mx-auto">
                        Bookmark any Grade 4.5 or 5A vehicle in our live Japan showroom to compare FOB pricing and
                        reserve inspection videos.
                      </p>
                      <Link
                        href="/#collection"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#DA291C] text-white text-[11px] font-bold tracking-[0.18em] uppercase"
                      >
                        BROWSE LIVE INVENTORY
                      </Link>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {savedVehicles.map((v) => (
                        <article
                          key={v.id}
                          className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] overflow-hidden flex flex-col"
                        >
                          <div className="relative h-48 bg-zinc-900 overflow-hidden">
                            <img
                              src={v.image}
                              alt={`${v.year} ${v.title}`}
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 text-white text-[10px] font-bold tracking-[0.18em] uppercase">
                              GRADE {v.grade} • {v.chassis}
                            </span>
                          </div>
                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <div>
                              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#DA291C] uppercase">
                                {v.brand} • {v.year} • {v.auctionHouse}
                              </p>
                              <h3 className="font-display text-xl font-semibold uppercase tracking-wide mt-1">
                                {v.title}
                              </h3>
                              <p className="text-xs text-zinc-500 mt-1">
                                {v.mileageKm.toLocaleString()} km • {v.transmission}
                              </p>
                            </div>
                            <div className="pt-3 border-t border-zinc-200 dark:border-white/10 flex items-center justify-between gap-2">
                              <div>
                                <p className="text-[9px] tracking-[0.18em] text-zinc-500 uppercase">
                                  {getVehiclePriceCaption(v)}
                                </p>
                                <p className="font-display text-xl font-semibold text-[#DA291C]">
                                  {v.fobUsd > 0 ? formatPrice(v.fobUsd) : "ASK FOR QUOTE"}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <Link
                                  href={getCarDetailHref(v)}
                                  className="px-3 py-2 bg-[#DA291C] text-white text-[10px] font-bold tracking-[0.15em] uppercase hover:bg-[#b82015] transition"
                                >
                                  VIEW CAR
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => openVehicleModal(v)}
                                  className="px-3 py-2 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.15em] uppercase hover:border-[#DA291C] transition"
                                >
                                  QUICK
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Remove ${v.title} from garage`}
                                  onClick={() => toggleGarage(v.id)}
                                  className="p-2 border border-zinc-300 dark:border-white/15 text-zinc-500 hover:text-red-500 hover:border-red-500 transition"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* Tab 3: Auction Bids / Orders */}
              {activeTab === "orders" && (
                <section className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">
                        STOCK RESERVATIONS &amp; INQUIRIES
                      </h2>
                      <p className="text-xs text-zinc-500">
                        All ready-stock reservations, Proforma quotes, and custom car orders linked to your buyer account.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openInquiryModal()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#DA291C] text-white text-[10px] font-bold tracking-[0.18em] uppercase"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      NEW STOCK INQUIRY
                    </button>
                  </div>

                  {currentUser.orders.length === 0 ? (
                    <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-10 text-center space-y-3">
                      <ClipboardList className="w-10 h-10 mx-auto text-zinc-400" />
                      <h3 className="font-display text-xl font-semibold uppercase">NO STOCK INQUIRIES YET</h3>
                      <p className="text-xs text-zinc-500 max-w-md mx-auto">
                        Submit a stock reservation or Proforma Invoice request on any car to track order confirmation
                        and vessel booking directly in your dashboard.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {currentUser.orders.map((order) => (
                        <div
                          key={order.id}
                          className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-5 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="font-mono text-[10px] text-zinc-500">
                                {order.id} • {order.date}
                              </span>
                              <h3 className="font-display text-xl font-semibold uppercase tracking-wide mt-0.5">
                                {order.vehicle}
                              </h3>
                            </div>
                            <span className="px-2.5 py-1 bg-[#DA291C]/15 text-[#DA291C] text-[9px] font-bold tracking-[0.16em] uppercase shrink-0">
                              {order.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                            <Anchor className="w-3.5 h-3.5 text-[#DA291C] shrink-0" />
                            <span>Port: {order.port}</span>
                          </div>
                          {order.notes && (
                            <p className="text-xs text-zinc-500 bg-zinc-50 dark:bg-black/40 p-3 border border-zinc-200/70 dark:border-white/10">
                              {order.notes}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* Tab 4: Shipping Tracker */}
              {activeTab === "shipping" && (
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-5 border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-6 space-y-4">
                    <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
                      ACTIVE RO-RO SHIPMENT
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-wide">
                      {shipment.vessel} • {shipment.voyage}
                    </h2>
                    <div className="space-y-2.5 text-xs pt-2 border-t border-zinc-200 dark:border-white/10">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-zinc-500 inline-flex items-center gap-1.5">
                          <Globe2 className="w-3.5 h-3.5 text-[#DA291C]" /> Route
                        </span>
                        <span className="font-semibold text-right">{shipment.route}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-zinc-500">JEVIC Certificate</span>
                        <span className="font-mono font-semibold">{shipment.jevicCode}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-zinc-500">Current Stage</span>
                        <span className="px-2 py-0.5 bg-[#DA291C] text-white text-[10px] font-bold tracking-wider">
                          STAGE {shipment.stage} OF 4
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-6 space-y-4">
                    <h3 className="font-display text-xl font-semibold uppercase tracking-wide">
                      EXPORT MILESTONE TIMELINE
                    </h3>
                    <div className="space-y-4">
                      {SHIPMENT_STAGES.map((item) => {
                        const completed = shipment.stage >= item.step;
                        return (
                          <div
                            key={item.step}
                            className={`pl-4 border-l-2 py-1 transition ${
                              completed
                                ? "border-[#DA291C]"
                                : "border-zinc-200 dark:border-white/15 opacity-55"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-display text-base sm:text-lg font-semibold tracking-wide uppercase">
                                {item.title}
                              </p>
                              {completed && (
                                <CheckCircle2 className="w-4 h-4 text-[#DA291C] shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                              {item.step === 2
                                ? `Certificate ${shipment.jevicCode} passed 100% clean inspection in Yokohama.`
                                : item.desc}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <VehicleModal />
      <AuthAndPortal />
    </>
  );
}
