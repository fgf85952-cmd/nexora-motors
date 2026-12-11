"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CheckCircle2, Gavel, Lock, ShieldCheck, Ship, Sparkles } from "lucide-react";
import { NexoraCrest } from "./BrandCrest";
import { useApp } from "./AppContext";

export function ComingSoonGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const { comingSoon, logOrder, toastMessage, showToast } = useApp();
  const [contactInput, setContactInput] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");

  // Admin route is ALWAYS accessible even while Coming Soon Mode is ON
  if (isAdminRoute || !comingSoon) {
    return <>{children}</>;
  }

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = contactInput.trim();
    if (!cleaned) {
      showToast("Please enter your email or WhatsApp number first.");
      return;
    }
    logOrder(
      "AUCTION HOUSE EARLY ACCESS WAITLIST",
      "Karachi / Yokohama Desk",
      `Priority launch alert request from Coming Soon gate (${pathname}).`,
      cleaned,
      cleaned
    );
    setSubmitted(true);
    setContactInput("");
    showToast("Registered! You will be notified as soon as Nexora Auction House opens.");
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white flex flex-col justify-between overflow-hidden selection:bg-[#DA291C] selection:text-white">
      {/* Atmospheric Backdrop + Subtle Luxury Vignette */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 scale-105 pointer-events-none"
        style={{ backgroundImage: "url('/images/hero-landcruiser.jpg')" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(218,41,28,0.18),transparent_58%)] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-[#050505]/85 to-[#050505] pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 pt-6 sm:pt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <NexoraCrest className="w-12 h-8 shrink-0" />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-xl sm:text-2xl font-bold tracking-[0.16em] uppercase">
              NEXORA MOTORS
            </span>
            <span className="text-[9px] tracking-[0.22em] text-zinc-400 uppercase">
              YOKOHAMA &bull; AUCTION DESK
            </span>
          </div>
        </div>

        <Link
          href="/admin"
          className="inline-flex items-center gap-2 px-3.5 py-2 border border-white/20 bg-white/5 hover:border-[#DA291C] hover:bg-[#DA291C] text-[10px] font-bold tracking-[0.18em] uppercase transition"
        >
          <Lock className="w-3.5 h-3.5" />
          ADMIN PANEL
        </Link>
      </header>

      {/* Main Coming Soon Content */}
      <main id="main-content" className="relative z-10 max-w-[1040px] w-full mx-auto px-5 sm:px-8 py-14 sm:py-20 text-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 border border-[#DA291C]/45 bg-[#DA291C]/10 text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#DA291C] uppercase mb-6">
          <span className="w-2 h-2 rounded-full bg-[#DA291C] animate-pulse" />
          JAPAN AUCTION HOUSE &bull; PRIVATE PRE-LAUNCH
        </div>

        <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-bold uppercase tracking-[0.04em] leading-[0.95]">
          AUCTION HOUSE
          <span className="block text-[#DA291C] mt-1">COMING SOON</span>
        </h1>

        <p className="mt-5 sm:mt-6 max-w-2xl mx-auto text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
          Our direct USS Tokyo, TAA Yokohama, and HAA Kobe bidding floor alongside verified Grade 4.5 &amp; 5A
          showroom stock is currently locked for final dealer calibration. Public access opens shortly.
        </p>

        {/* Priority Launch Notification Form */}
        <div className="mt-8 sm:mt-10 max-w-xl mx-auto">
          {submitted ? (
            <div className="p-4 sm:p-5 border border-emerald-500/40 bg-emerald-500/10 flex items-center justify-center gap-3 text-xs sm:text-sm text-emerald-300">
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
              <span>Your priority Auction House notification request is logged with our Yokohama desk.</span>
            </div>
          ) : (
            <form
              onSubmit={handleNotifySubmit}
              className="flex flex-col sm:flex-row items-stretch gap-2.5 p-1.5 border border-white/15 bg-black/70 backdrop-blur-md"
            >
              <input
                type="text"
                value={contactInput}
                onChange={(e) => setContactInput(e.target.value)}
                placeholder="Enter WhatsApp number or Email for early auction access..."
                aria-label="WhatsApp number or Email"
                className="flex-1 bg-transparent px-4 py-3 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#DA291C] hover:bg-[#b82015] text-white text-[11px] font-bold tracking-[0.2em] uppercase transition shrink-0"
              >
                NOTIFY ME <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* 3 Launch Highlights */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          <div className="border border-white/10 bg-white/[0.03] backdrop-blur-sm p-5 space-y-2">
            <Gavel className="w-5 h-5 text-[#DA291C]" />
            <h2 className="font-display text-lg font-bold tracking-[0.06em] uppercase">LIVE JAPAN BIDDING</h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Direct proxy bidding across 120+ USS, TAA, HAA, and JU auction lanes in Japan.
            </p>
          </div>
          <div className="border border-white/10 bg-white/[0.03] backdrop-blur-sm p-5 space-y-2">
            <ShieldCheck className="w-5 h-5 text-[#DA291C]" />
            <h2 className="font-display text-lg font-bold tracking-[0.06em] uppercase">GRADE 4.5 &amp; 5A STOCK</h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Authenticated English-translated auction sheets &amp; JEVIC odometer certification.
            </p>
          </div>
          <div className="border border-white/10 bg-white/[0.03] backdrop-blur-sm p-5 space-y-2">
            <Ship className="w-5 h-5 text-[#DA291C]" />
            <h2 className="font-display text-lg font-bold tracking-[0.06em] uppercase">RO-RO GLOBAL EXPORT</h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Insured Yokohama Daikoku Pier marine dispatch to Karachi, Dubai, UK &amp; East Africa.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 pb-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] tracking-[0.18em] uppercase text-zinc-400">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#DA291C]" />
          NEXORA AUCTION HOUSE &bull; COMING SOON MODE ACTIVE
        </span>
        <Link href="/admin" className="hover:text-white transition inline-flex items-center gap-1.5">
          OPEN ADMIN CONTROL <ArrowRight className="w-3 h-3" />
        </Link>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[1100] bg-zinc-950 border border-[#DA291C]/60 text-white px-4 py-3 text-xs tracking-wide shadow-2xl max-w-sm"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
