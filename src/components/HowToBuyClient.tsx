"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Anchor,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
  FileCheck2,
  FileText,
  Globe2,
  HelpCircle,
  Landmark,
  Search,
  ShieldCheck,
  Ship,
  Wallet
} from "lucide-react";
import { PORT_FREIGHT_USD } from "@/data/nexoraData";
import { useApp } from "./AppContext";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { VehicleModal } from "./VehicleModal";
import { AuthAndPortal } from "./AuthAndPortal";

type PaymentTab = "wire" | "local" | "card" | "paylater";

const PAYMENT_CHANNELS: {
  id: PaymentTab;
  label: string;
  subtitle: string;
  details: string[];
  note: string;
}[] = [
  {
    id: "wire",
    label: "BANK WIRE TRANSFER (T/T)",
    subtitle: "International Telegraphic Transfer to Verified Beneficiary Accounts in Japan",
    details: [
      "Remit funds strictly to official Nexora Motors Japan corporate beneficiary accounts listed on your signed Proforma Invoice.",
      "Available via standard SWIFT / International Bank Wire Transfer (T/T) in USD or JPY.",
      "Upload or confirm your bank remittance slip directly in Member Profile to trigger Yokohama yard allocation."
    ],
    note: "Security Notice: Always double-check beneficiary account numbers directly inside /profile before transferring funds to prevent fake invoice fraud."
  },
  {
    id: "local",
    label: "REGIONAL / LOCAL BANK DESK",
    subtitle: "Assisted Local Settlement Options for Verified Destination Markets",
    details: [
      "Supported destination buyers (Pakistan, UAE, East Africa) can coordinate verified clearing desk instructions through their assigned account representative.",
      "Funds clear into escrow/settlement ahead of vessel booking at Yokohama Daikoku Pier.",
      "Zero undisclosed middleman transfer commissions."
    ],
    note: "Contact our Yokohama or Karachi desk before initiating any local currency settlement."
  },
  {
    id: "card",
    label: "CREDIT CARD & PAYPAL",
    subtitle: "Instant Digital Reservation Deposits & Verified Card Checkout",
    details: [
      "Select Credit Card or PayPal on eligible deposit invoices for rapid reservation confirmation.",
      "Follow on-screen 3D-Secure or PayPal login steps until the confirmation reference appears.",
      "If authorization declines, verify international spending limits or switch to T/T Wire Transfer."
    ],
    note: "Ideal for fast $650 stock reservation deposits and immediate vehicle holds."
  },
  {
    id: "paylater",
    label: "PAY LATER / RESERVE HOLD",
    subtitle: "Temporary Reservation Window While Completing Bank Remittance",
    details: [
      "Choosing Pay Later temporarily locks your chosen stock unit while our coordinators verify port allocation.",
      "Our export desk contacts you directly via email/WhatsApp with Proforma Invoice validity deadlines.",
      "Access any order awaiting payment anytime inside Member Profile > Stock Orders."
    ],
    note: "Unpaid reservations expire automatically if bank remittance proof is not received within the Proforma window."
  }
];

const CLEARANCE_DOCS = [
  {
    title: "BILL OF LADING (B/L)",
    code: "OCEAN TITLE",
    desc: "Official carrier contract & proof of shipment on Ro-Ro or container vessel; digital copy accessible prior to DHL courier delivery."
  },
  {
    title: "JAPAN EXPORT CERTIFICATE",
    code: "MLIT DEREGISTRATION",
    desc: "Official Japanese Ministry deregistration certificate (Yushutsu Massho) confirming legal release for international export."
  },
  {
    title: "COMMERCIAL / PROFORMA INVOICE",
    code: "CUSTOMS VALUATION",
    desc: "Itemized transaction document listing chassis code, year, engine displacement, FOB value, and marine freight charges."
  },
  {
    title: "INSPECTION CERTIFICATE (JEVIC)",
    code: "MILEAGE & RADIATION",
    desc: "Pre-shipment odometer verification and mandatory radiation contamination clearance conducted at Yokohama Port."
  }
];

const HELP_TOPICS = [
  {
    id: "general",
    title: "General Questions & Buying Flow",
    body: "Nexora Motors connects international buyers directly with verified Japanese & global ready dealer stock across Yokohama, Osaka, Kobe, Incheon, and Singapore. Every stock unit can be reserved online or requested via Custom Car Order."
  },
  {
    id: "account",
    title: "Account Assistance (Member Portal)",
    body: "Sign in via Supabase on the Member Profile (/profile) to save shortlisted stock vehicles to My Garage, submit stock reservations, update destination port metadata, and monitor live shipment milestones."
  },
  {
    id: "inventory",
    title: "Inventory & Availability",
    body: "Stock marked IN YOKOHAMA YARD, READY FOR KARACHI, or city yard stock is physically staged for immediate shipment. Units marked ASK FOR QUOTE require clicking Inquire / Get Quote for same-day Proforma pricing."
  },
  {
    id: "inspection",
    title: "Vehicle Inspection & Grades",
    body: "Every vehicle receives a transparent Grade 4, 4.5, or 5A sheet plus pre-export JEVIC odometer & radiation certification prior to Ro-Ro loading."
  },
  {
    id: "shipping-faq",
    title: "Ro-Ro vs Container Shipping & Delivery Window",
    body: "Standard Ro-Ro transit averages 22–26 days to Karachi Port Qasim / Jebel Ali and 45–60 days to distant global ports depending on liner ETD/ETA schedules."
  },
  {
    id: "glossary",
    title: "Glossary of Export Terms (FOB / CIF / B/L)",
    body: "FOB covers vehicle cost + Japanese port loading; CIF adds ocean freight & marine insurance to destination port; B/L (Bill of Lading) is your official customs clearance release document."
  }
];

export function HowToBuyClient() {
  const { formatPrice, currency, setCurrency, openInquiryModal, currentUser, openAuthModal } = useApp();
  const [selectedPort, setSelectedPort] = useState("Karachi / Port Qasim (PK)");
  const [sampleFobUsd, setSampleFobUsd] = useState(35000);
  const [paymentTab, setPaymentTab] = useState<PaymentTab>("wire");
  const [openTopic, setOpenTopic] = useState<string>("general");

  const freightUsd = PORT_FREIGHT_USD[selectedPort] ?? 1850;
  const totalEstimateUsd = sampleFobUsd + freightUsd;

  const activePayment = PAYMENT_CHANNELS.find((p) => p.id === paymentTab) || PAYMENT_CHANNELS[0];

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="min-h-screen pt-20 sm:pt-24 pb-20 bg-zinc-50 text-zinc-900 dark:bg-[#050505] dark:text-white"
      >
        {/* Top Hero Banner */}
        <section className="relative bg-black text-white border-b border-white/15 overflow-hidden">
          <img
            src="/images/editorial-auction.jpg"
            alt="Yokohama Japan automotive export port terminal"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/60" />

          <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-6 py-14 sm:py-20 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#DA291C] uppercase">
                SUPPORT &bull; BUYING PROCESS &bull; JAPAN DIRECT IMPORT
              </span>
              <div className="inline-flex border border-white/25 bg-black/50">
                {(["USD", "PKR", "JPY"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] transition ${
                      currency === code ? "bg-[#DA291C] text-white" : "text-white/75 hover:text-white"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-w-3xl space-y-4">
              <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-[0.04em] leading-[0.98]">
                HOW TO BUY DIRECT FROM JAPAN
              </h1>
              <p className="text-xs sm:text-base text-zinc-300 leading-relaxed">
                Complete 5-step guide from searching Japanese stock and requesting a Proforma Invoice to secure T/T wire
                payment, insured Ro-Ro or container shipment, and customs clearance at your destination port.
              </p>
            </div>

            {/* 5-Step Quick Jump Bar */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {[
                { href: "#step-1", num: "STEP 01", name: "ORDER VEHICLE" },
                { href: "#step-2", num: "STEP 02", name: "COMPLETE ORDER" },
                { href: "#step-3", num: "STEP 03", name: "MAKE PAYMENT" },
                { href: "#step-4", num: "STEP 04", name: "SHIPMENT" },
                { href: "#step-5", num: "STEP 05", name: "CUSTOMS CLEARANCE" }
              ].map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  className="p-3 bg-white/[0.06] hover:bg-[#DA291C]/20 border border-white/15 hover:border-[#DA291C] transition block"
                >
                  <span className="text-[9px] font-bold tracking-[0.2em] text-[#DA291C] block">{s.num}</span>
                  <span className="font-display text-sm sm:text-base font-semibold tracking-wider uppercase mt-0.5 block">
                    {s.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 pt-12 sm:pt-16 space-y-12 sm:space-y-16">
          {/* STEP 1: ORDER */}
          <section
            id="step-1"
            className="scroll-mt-24 border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-5 space-y-3">
              <span className="text-[10px] font-bold tracking-[0.22em] text-[#DA291C] uppercase">
                STEP 1 &mdash; VEHICLE SELECTION
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-wide">
                ORDER YOUR DESIRED CAR
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Choose the vehicle you want to import by browsing our verified Japan &amp; global ready export stock. Inspect
                full multi-angle photography, verified mileage, Stock ID, chassis codes, and JEVIC inspection grades.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <Search className="w-5 h-5 text-[#DA291C]" />
                  <h3 className="font-display text-xl font-semibold uppercase tracking-wide">
                    BROWSE LIVE INVENTORY
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Filter stock by brand, grade (4 / 4.5 / 5A), body category, or chassis code across 24 Japanese &amp;
                    global marques.
                  </p>
                </div>
                <Link
                  href="/#collection"
                  className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] uppercase text-[#DA291C] hover:underline"
                >
                  FIND A CAR <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="p-5 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <FileText className="w-5 h-5 text-[#DA291C]" />
                  <h3 className="font-display text-xl font-semibold uppercase tracking-wide">
                    CUSTOM CAR REQUEST
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Cannot locate your exact color or trim in current yard stock? Submit your year, trim, budget &amp;
                    destination port — our Yokohama export coordinators will prepare matching stock quotes for you.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openInquiryModal("Custom Ready Stock Car Request")}
                  className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] uppercase text-[#DA291C] hover:underline text-left"
                >
                  REQUEST A CAR <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </section>

          {/* STEP 2: COMPLETE YOUR ORDER + PORT ESTIMATOR */}
          <section
            id="step-2"
            className="scroll-mt-24 border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-6 space-y-4">
              <span className="text-[10px] font-bold tracking-[0.22em] text-[#DA291C] uppercase">
                STEP 2 &mdash; QUOTE &amp; RESERVATION
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-wide">
                COMPLETE YOUR ORDER &amp; INVOICE
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Set your purchase criteria including destination country, arrival port, and freight preference, then select{" "}
                <strong>Reserve / Buy Now</strong> or <strong>Get an Estimate</strong>.
              </p>
              <ul className="space-y-2.5 text-xs text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#DA291C] shrink-0 mt-0.5" />
                  <span>
                    Direct Yokohama yard vehicles reserve instantly and generate an official{" "}
                    <strong>Proforma Invoice (PI)</strong> with FOB + Freight totals.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#DA291C] shrink-0 mt-0.5" />
                  <span>
                    Direct partner-yard stock units also receive same-day physical inspection confirmation and a locked
                    CIF quote prior to final payment.
                  </span>
                </li>
              </ul>
            </div>

            {/* Interactive CIF Freight Calculator */}
            <div className="lg:col-span-6 p-6 bg-zinc-50 dark:bg-black/60 border border-zinc-200 dark:border-white/15 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold uppercase tracking-wide flex items-center gap-2">
                  <Anchor className="w-4 h-4 text-[#DA291C]" />
                  INSTANT CIF LANDED ESTIMATOR
                </h3>
                <span className="text-[10px] font-mono text-zinc-500 uppercase">LIVE RATES</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1.5">
                    DESTINATION PORT
                  </label>
                  <select
                    value={selectedPort}
                    onChange={(e) => setSelectedPort(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs bg-white dark:bg-[#0B0B0B] border border-zinc-300 dark:border-white/15"
                  >
                    {Object.keys(PORT_FREIGHT_USD).map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-1.5">
                    TARGET VEHICLE FOB (USD)
                  </label>
                  <input
                    type="number"
                    min={3000}
                    step={500}
                    value={sampleFobUsd}
                    onChange={(e) => setSampleFobUsd(Math.max(1000, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2.5 text-xs bg-white dark:bg-[#0B0B0B] border border-zinc-300 dark:border-white/15"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-200 dark:border-white/10 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Estimated Vehicle FOB Japan</span>
                  <span className="font-semibold">{formatPrice(sampleFobUsd)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Ro-Ro Freight + Inspection + Insurance</span>
                  <span className="font-semibold">{formatPrice(freightUsd)}</span>
                </div>
                <div className="flex justify-between text-base pt-2 border-t border-zinc-200 dark:border-white/10">
                  <span className="font-display font-semibold uppercase tracking-wide">ESTIMATED CIF TOTAL</span>
                  <span className="font-display font-bold text-[#DA291C] text-xl">
                    {formatPrice(totalEstimateUsd)}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* STEP 3: MAKE THE PAYMENT */}
          <section
            id="step-3"
            className="scroll-mt-24 border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-6 sm:p-10 space-y-6"
          >
            <div className="max-w-3xl space-y-2">
              <span className="text-[10px] font-bold tracking-[0.22em] text-[#DA291C] uppercase">
                STEP 3 &mdash; SECURE SETTLEMENT
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-wide">
                MAKE THE PAYMENT
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                Choose your approved payment channel below. Every pending invoice remains accessible inside your verified{" "}
                <Link href="/profile" className="text-[#DA291C] underline font-semibold">
                  Member Profile &gt; Stock Orders
                </Link>
                .
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {[
                { id: "wire" as const, title: "BANK WIRE (T/T)", icon: Landmark },
                { id: "local" as const, title: "LOCAL BANK DESK", icon: Building2 },
                { id: "card" as const, title: "CARD & PAYPAL", icon: CreditCard },
                { id: "paylater" as const, title: "PAY LATER HOLD", icon: Clock }
              ].map((t) => {
                const Icon = t.icon;
                const active = paymentTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setPaymentTab(t.id)}
                    className={`p-3.5 text-left border transition flex items-center gap-2.5 text-[11px] font-bold tracking-[0.14em] uppercase ${
                      active
                        ? "bg-[#DA291C] text-white border-[#DA291C]"
                        : "bg-zinc-50 dark:bg-black/40 border-zinc-200 dark:border-white/10 hover:border-[#DA291C]"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{t.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-6 bg-zinc-50 dark:bg-black/50 border border-zinc-200 dark:border-white/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-2xl font-semibold uppercase tracking-wide">
                    {activePayment.label}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5">{activePayment.subtitle}</p>
                </div>
                <Wallet className="w-6 h-6 text-[#DA291C]" />
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                {activePayment.details.map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#DA291C] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="p-3.5 bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-200">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                <span>{activePayment.note}</span>
              </div>
            </div>
          </section>

          {/* STEP 4: SHIPMENT & TRACKING */}
          <section
            id="step-4"
            className="scroll-mt-24 border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[10px] font-bold tracking-[0.22em] text-[#DA291C] uppercase">
                STEP 4 &mdash; OCEAN FREIGHT &amp; VESSEL TRACKING
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-wide">
                SHIPMENT FROM YOKOHAMA PIER
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Once payment is confirmed, your car undergoes final JEVIC odometer &amp; radiation checks and loads onto
                either a dedicated <strong>Ro-Ro (Roll-on/Roll-off)</strong> car carrier or a sealed{" "}
                <strong>Container</strong>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10">
                  <Ship className="w-4 h-4 text-[#DA291C] mb-1.5" />
                  <p className="font-display text-lg font-semibold uppercase">22–26 DAYS</p>
                  <p className="text-[11px] text-zinc-500">Yokohama &rarr; Karachi Port Qasim / Jebel Ali</p>
                </div>
                <div className="p-4 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10">
                  <Globe2 className="w-4 h-4 text-[#DA291C] mb-1.5" />
                  <p className="font-display text-lg font-semibold uppercase">45–60 DAYS</p>
                  <p className="text-[11px] text-zinc-500">Average global ocean delivery timeframe</p>
                </div>
                <div className="p-4 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10">
                  <ShieldCheck className="w-4 h-4 text-[#DA291C] mb-1.5" />
                  <p className="font-display text-lg font-semibold uppercase">ETD / ETA LIVE</p>
                  <p className="text-[11px] text-zinc-500">Tracked directly inside /profile Shipping Tab</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 bg-zinc-950 text-white border border-white/15 space-y-4">
              <span className="text-[10px] font-semibold tracking-[0.2em] text-[#DA291C] uppercase">
                DIGITAL PORT WORKSPACE
              </span>
              <h3 className="font-display text-2xl font-semibold uppercase tracking-wide">
                DOWNLOAD BILL OF LADING &amp; TRACK VESSELS
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Track vessel sailing schedules, JEVIC certificates, and B/L dispatch milestones directly from your
                verified buyer account.
              </p>
              {currentUser ? (
                <Link
                  href="/profile"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#DA291C] hover:bg-[#b82015] text-white text-[10px] font-bold tracking-[0.18em] uppercase transition"
                >
                  OPEN MY SHIPPING TRACKER <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={openAuthModal}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#DA291C] hover:bg-[#b82015] text-white text-[10px] font-bold tracking-[0.18em] uppercase transition"
                >
                  SIGN IN TO TRACK SHIPMENT <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </section>

          {/* STEP 5: CUSTOMS CLEARANCE & REQUIRED DOCUMENTS */}
          <section
            id="step-5"
            className="scroll-mt-24 border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-6 sm:p-10 space-y-6"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <span className="text-[10px] font-bold tracking-[0.22em] text-[#DA291C] uppercase">
                  STEP 5 &mdash; PORT RELEASE &amp; REGISTRATION
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-wide">
                  CUSTOMS CLEARANCE &amp; DOCUMENTS
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Import regulations vary by country (e.g., Pakistan 3-year/5-year Gift/TR rules, Kenya age caps, UK
                  compliance). Complete local customs clearance using the 4 essential couriered export documents below:
                </p>
              </div>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-5 py-3 border border-zinc-300 dark:border-white/20 text-[10px] font-bold tracking-[0.18em] uppercase hover:border-[#DA291C] transition shrink-0"
              >
                CONSULT CLEARING DESK <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CLEARANCE_DOCS.map((doc) => (
                <article
                  key={doc.title}
                  className="p-5 bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <FileCheck2 className="w-5 h-5 text-[#DA291C]" />
                    <span className="text-[9px] font-mono font-semibold text-zinc-500">{doc.code}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide">{doc.title}</h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{doc.desc}</p>
                </article>
              ))}
            </div>
          </section>

          {/* HELP TOPICS & BUYER SUPPORT ACCORDION */}
          <section className="border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#0B0B0B] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.22em] text-[#DA291C] uppercase">
                <HelpCircle className="w-3.5 h-3.5" />
                HELP TOPICS
              </span>
              <h2 className="font-display text-3xl font-semibold uppercase tracking-wide">
                EXPORT SUPPORT &amp; GLOSSARY
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Essential answers covering account security, ready-stock inspections, payment channels, shipping
                timelines, and customs paperwork.
              </p>
              <button
                type="button"
                onClick={() => openInquiryModal("Import Documentation & Pre-Purchase Support")}
                className="mt-2 inline-flex items-center gap-2 px-5 py-3 bg-[#DA291C] text-white text-[10px] font-bold tracking-[0.18em] uppercase"
              >
                CONTACT SUPPORT DESK <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-8 divide-y divide-zinc-200 dark:divide-white/10 border border-zinc-200 dark:border-white/10">
              {HELP_TOPICS.map((topic) => {
                const isOpen = openTopic === topic.id;
                return (
                  <div key={topic.id} className="bg-zinc-50/50 dark:bg-black/30">
                    <button
                      type="button"
                      onClick={() => setOpenTopic(isOpen ? "" : topic.id)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-display text-lg font-semibold uppercase tracking-wide">
                        {topic.title}
                      </span>
                      <span className="text-xs font-mono text-[#DA291C]">{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {topic.body}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <VehicleModal />
      <AuthAndPortal />
    </>
  );
}
