"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Anchor,
  ArrowUpRight,
  CarFront,
  CheckCircle2,
  ClipboardList,
  Layers,
  Plus,
  Save,
  ShieldCheck,
  Ship,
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

type AdminTab = "inventory" | "orders" | "shipment" | "brands";

const IMAGE_PRESETS = [
  { label: "GR Supra Studio", value: "/images/hero-supra.jpg" },
  { label: "Land Cruiser 300 ZX", value: "/images/hero-landcruiser.jpg" },
  { label: "Lexus LC 500 Studio", value: "/images/car-lexus.jpg" },
  { label: "Civic Type R FL5", value: "/images/car-typer.jpg" },
  { label: "Toyota Crown RS", value: "/images/car-crown.jpg" },
  { label: "Yokohama Pier Yard", value: "/images/editorial-auction.jpg" },
  { label: "JDM Cockpit Detail", value: "/images/editorial-cockpit.jpg" }
];

const VEHICLE_STATUSES = [
  "IN YOKOHAMA YARD",
  "READY FOR KARACHI",
  "READY TO EXPORT",
  "IN TRANSIT TO YARD",
  "RESERVED",
  "SOLD"
];

const ORDER_STATUSES = [
  "PENDING AUCTION DESK",
  "LOT SHORTLISTED",
  "BID PLACED",
  "AUCTION WON",
  "SHIPPED",
  "CANCELLED"
];

function VehicleAdminRow({
  vehicle,
  formatPrice,
  onSave,
  onDelete,
  onPreview
}: {
  vehicle: Vehicle;
  formatPrice: (usd: number) => string;
  onSave: (id: string, status: string, fobUsd: number) => void;
  onDelete: (id: string) => void;
  onPreview: (v: Vehicle) => void;
}) {
  const [status, setStatus] = useState(vehicle.status);
  const [fobUsd, setFobUsd] = useState(String(vehicle.fobUsd));

  return (
    <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="flex items-start sm:items-center gap-4 min-w-0">
        <img
          src={vehicle.image}
          alt={vehicle.title}
          className="w-24 h-16 sm:w-28 sm:h-20 object-cover bg-zinc-900 shrink-0"
        />
        <div className="min-w-0">
          <p className="text-[10px] font-semibold tracking-[0.18em] text-[#DA291C] uppercase">
            {vehicle.brand} • {vehicle.year} • GRADE {vehicle.grade} • {vehicle.lotNumber}
          </p>
          <button
            type="button"
            onClick={() => onPreview(vehicle)}
            className="font-display text-lg sm:text-xl font-semibold uppercase tracking-wide text-left hover:text-[#DA291C] transition truncate block max-w-full"
          >
            {vehicle.title}
          </button>
          <p className="text-xs text-zinc-500">
            {vehicle.chassis} • {vehicle.mileageKm.toLocaleString()} km • {formatPrice(vehicle.fobUsd)}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
        <select
          aria-label={`Status for ${vehicle.title}`}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 focus:outline-none focus:border-[#DA291C]"
        >
          {VEHICLE_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <div className="flex items-center border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-black/60">
          <span className="px-2 text-[10px] font-bold text-zinc-500">$</span>
          <input
            type="number"
            min={1000}
            step={100}
            aria-label={`FOB USD price for ${vehicle.title}`}
            value={fobUsd}
            onChange={(e) => setFobUsd(e.target.value)}
            className="w-24 py-2 pr-2 text-xs bg-transparent focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            const parsed = Number(fobUsd);
            onSave(vehicle.id, status, Number.isFinite(parsed) && parsed > 0 ? parsed : vehicle.fobUsd);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-zinc-900 dark:bg-white text-white dark:text-black text-[10px] font-bold tracking-[0.15em] uppercase hover:bg-[#DA291C] dark:hover:bg-[#DA291C] dark:hover:text-white transition"
        >
          <Save className="w-3.5 h-3.5" />
          UPDATE
        </button>

        <button
          type="button"
          aria-label={`Delete ${vehicle.title}`}
          onClick={() => onDelete(vehicle.id)}
          className="p-2 border border-zinc-300 dark:border-white/15 text-zinc-500 hover:text-red-500 hover:border-red-500 transition"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function AdminPanelClient() {
  const {
    currentUser,
    authLoading,
    openAuthModal,
    vehicles,
    addVehicle,
    updateVehicleStatus,
    deleteVehicle,
    adminOrders,
    updateOrderStatus,
    deleteOrder,
    shipment,
    updateShipment,
    openVehicleModal,
    formatPrice,
    currency,
    setCurrency
  } = useApp();

  const [activeTab, setActiveTab] = useState<AdminTab>("inventory");
  const [showAddForm, setShowAddForm] = useState(false);

  // New vehicle form state
  const [brand, setBrand] = useState(BRANDS[0]?.id || "Toyota");
  const [category, setCategory] = useState<Vehicle["category"]>("JDM SPORTS");
  const [year, setYear] = useState("2023");
  const [title, setTitle] = useState("");
  const [chassis, setChassis] = useState("");
  const [grade, setGrade] = useState<Vehicle["grade"]>("4.5");
  const [mileageKm, setMileageKm] = useState("15000");
  const [engine, setEngine] = useState("3.0L Inline-6 Twin-Scroll Turbo");
  const [transmission, setTransmission] = useState("8-Speed Sport Automatic");
  const [auctionHouse, setAuctionHouse] = useState("USS TOKYO");
  const [lotNumber, setLotNumber] = useState("LOT #77412");
  const [fobUsd, setFobUsd] = useState("48500");
  const [image, setImage] = useState(IMAGE_PRESETS[0].value);
  const [description, setDescription] = useState("");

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

  const brandCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const v of vehicles) {
      const k = v.brand.toLowerCase();
      map[k] = (map[k] || 0) + 1;
    }
    return map;
  }, [vehicles]);

  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !chassis.trim()) return;
    addVehicle({
      brand,
      category,
      year: Number(year) || 2023,
      title: title.trim().toUpperCase(),
      chassis: chassis.trim().toUpperCase(),
      grade,
      exteriorGrade: "A",
      interiorGrade: "A",
      mileageKm: Number(mileageKm) || 12000,
      engine: engine.trim() || "Factory OEM Powertrain",
      transmission: transmission.trim() || "Automatic",
      drive: category === "SUV & 4X4" ? "4WD" : "RWD",
      color: "Pearl White",
      auctionHouse: auctionHouse.trim().toUpperCase(),
      lotNumber: lotNumber.trim().toUpperCase(),
      status: "IN YOKOHAMA YARD",
      fobUsd: Number(fobUsd) || 35000,
      image,
      description:
        description.trim() ||
        "Grade-verified Japanese auction stock inspected by Nexora Motors Yokohama floor specialists.",
      notes: [
        "180-point Yokohama inspection complete",
        "JEVIC & Japanese Export Certificate ready",
        "Insured Ro-Ro shipping eligible worldwide"
      ]
    });
    setTitle("");
    setChassis("");
    setDescription("");
    setShowAddForm(false);
  };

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
                Sign in with your Supabase operator account to add showroom vehicles, update FOB pricing,
                review buyer auction inquiries, and dispatch Ro-Ro vessel milestones.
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
                      OPERATOR: {currentUser.email}
                    </span>
                  </div>
                  <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.05em] uppercase">
                    NEXORA ADMIN PANEL
                  </h1>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                    Manage live Japanese auction stock, review incoming buyer orders, and broadcast vessel tracking updates.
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

              {/* KPI Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4 sm:p-5">
                  <p className="text-[10px] tracking-[0.18em] uppercase text-zinc-500">SHOWROOM INVENTORY</p>
                  <p className="font-display text-3xl font-semibold mt-1">{vehicles.length} UNITS</p>
                  <p className="text-[11px] text-zinc-500 mt-1">Synced across homepage &amp; marque routes</p>
                </div>
                <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4 sm:p-5">
                  <p className="text-[10px] tracking-[0.18em] uppercase text-zinc-500">AUCTION INQUIRIES</p>
                  <p className="font-display text-3xl font-semibold mt-1 text-[#DA291C]">
                    {adminOrders.length} ORDERS
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-1">Active sourcing &amp; port leads</p>
                </div>
                <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4 sm:p-5">
                  <p className="text-[10px] tracking-[0.18em] uppercase text-zinc-500">ACTIVE RO-RO VESSEL</p>
                  <p className="font-display text-3xl font-semibold mt-1">STAGE {shipment.stage}/4</p>
                  <p className="text-[11px] text-zinc-500 mt-1 truncate">{shipment.vessel}</p>
                </div>
                <div className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-4 sm:p-5">
                  <p className="text-[10px] tracking-[0.18em] uppercase text-zinc-500">AUCTION NETWORK</p>
                  <p className="font-display text-3xl font-semibold mt-1">{BRANDS.length} BRANDS</p>
                  <p className="text-[11px] text-zinc-500 mt-1">USS Tokyo • TAA • HAA Kobe</p>
                </div>
              </div>

              {/* Admin Navigation Tabs */}
              <div
                role="tablist"
                aria-label="Admin workspace sections"
                className="flex flex-wrap gap-2 border-b border-zinc-200 dark:border-white/10 pb-3"
              >
                {[
                  { id: "inventory" as const, label: `INVENTORY MANAGER (${vehicles.length})`, icon: CarFront },
                  { id: "orders" as const, label: `AUCTION ORDERS (${adminOrders.length})`, icon: ClipboardList },
                  { id: "shipment" as const, label: "SHIPMENT TRACKER", icon: Ship },
                  { id: "brands" as const, label: `24 BRANDS (${BRANDS.length})`, icon: Layers }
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

              {/* Tab 1: Inventory Manager */}
              {activeTab === "inventory" && (
                <section className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">
                        SHOWROOM STOCK CONTROL
                      </h2>
                      <p className="text-xs text-zinc-500">
                        Add auction lots, adjust FOB pricing in USD, or mark units reserved/sold.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAddForm((prev) => !prev)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#DA291C] hover:bg-[#b82015] text-white text-[10px] font-bold tracking-[0.18em] uppercase transition"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      {showAddForm ? "CLOSE ADD VEHICLE FORM" : "ADD NEW VEHICLE"}
                    </button>
                  </div>

                  {showAddForm && (
                    <form
                      onSubmit={handleAddVehicle}
                      className="border border-[#DA291C]/40 bg-white dark:bg-[#0B0B0B] p-5 sm:p-7 space-y-4"
                    >
                      <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-[#DA291C]">
                        PUBLISH NEW AUCTION LOT TO SHOWROOM
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                          <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                            BRAND MARQUE
                          </label>
                          <select
                            value={brand}
                            onChange={(e) => setBrand(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                          >
                            {BRANDS.map((b) => (
                              <option key={b.slug} value={b.id}>
                                {b.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                            CATEGORY
                          </label>
                          <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value as Vehicle["category"])}
                            className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                          >
                            <option value="JDM SPORTS">JDM SPORTS</option>
                            <option value="LUXURY SEDANS">LUXURY SEDANS</option>
                            <option value="SUV & 4X4">SUV &amp; 4X4</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                            MODEL TITLE *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. NISSAN SKYLINE GT-R V-SPEC"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                            CHASSIS CODE *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. BNR34 / DB02"
                            value={chassis}
                            onChange={(e) => setChassis(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                            YEAR
                          </label>
                          <input
                            type="number"
                            min={1985}
                            max={2027}
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                            AUCTION GRADE
                          </label>
                          <select
                            value={grade}
                            onChange={(e) => setGrade(e.target.value as Vehicle["grade"])}
                            className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                          >
                            <option value="5">Grade 5A</option>
                            <option value="4.5">Grade 4.5</option>
                            <option value="4">Grade 4</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                            MILEAGE (KM)
                          </label>
                          <input
                            type="number"
                            min={0}
                            value={mileageKm}
                            onChange={(e) => setMileageKm(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                            FOB JAPAN (USD)
                          </label>
                          <input
                            type="number"
                            min={1000}
                            step={100}
                            value={fobUsd}
                            onChange={(e) => setFobUsd(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                            AUCTION HOUSE
                          </label>
                          <input
                            type="text"
                            value={auctionHouse}
                            onChange={(e) => setAuctionHouse(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                            LOT NUMBER
                          </label>
                          <input
                            type="text"
                            value={lotNumber}
                            onChange={(e) => setLotNumber(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                            ENGINE
                          </label>
                          <input
                            type="text"
                            value={engine}
                            onChange={(e) => setEngine(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                            STUDIO PHOTO PRESET
                          </label>
                          <select
                            value={image}
                            onChange={(e) => setImage(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                          >
                            {IMAGE_PRESETS.map((preset) => (
                              <option key={preset.value} value={preset.value}>
                                {preset.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1">
                          INSPECTION SUMMARY
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Grade 4.5 clean USS Tokyo unit with factory aero and zero accident history..."
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15"
                        />
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <button
                          type="submit"
                          className="px-6 py-2.5 bg-[#DA291C] text-white text-[10px] font-bold tracking-[0.18em] uppercase"
                        >
                          PUBLISH VEHICLE TO STOCK
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowAddForm(false)}
                          className="px-5 py-2.5 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.18em] uppercase"
                        >
                          CANCEL
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="space-y-3">
                    {vehicles.map((v) => (
                      <VehicleAdminRow
                        key={v.id}
                        vehicle={v}
                        formatPrice={formatPrice}
                        onSave={updateVehicleStatus}
                        onDelete={deleteVehicle}
                        onPreview={openVehicleModal}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Tab 2: Auction Orders */}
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
                              <span>•</span>
                              <span>{order.date}</span>
                              {order.buyerName && (
                                <>
                                  <span>•</span>
                                  <span className="text-zinc-900 dark:text-white font-semibold">
                                    {order.buyerName}
                                  </span>
                                </>
                              )}
                              {order.buyerPhone && (
                                <>
                                  <span>•</span>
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

              {/* Tab 3: Shipment Tracker */}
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

              {/* Tab 4: 24 Brands Overview */}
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
                            <span className="text-[10px] font-mono text-zinc-500">
                              {liveUnits} IN STOCK
                            </span>
                          </div>
                          <h3 className="font-display text-xl font-semibold uppercase tracking-wide mt-1">
                            {b.name}
                          </h3>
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
