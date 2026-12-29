"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Menu, Moon, Sun, User, X } from "lucide-react";
import { CurrencyCode } from "@/types";
import { NexoraCrest } from "./BrandCrest";
import { useApp } from "./AppContext";

const NAV_LINKS = [
  { label: "Lineup", href: "/#collection" },
  { label: "Brands", href: "/#brands" },
  { label: "Atelier", href: "/atelier" },
  { label: "Stock Bay", href: "/stock-bay" },
  { label: "How to Buy", href: "/how-to-buy" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" }
];

export function Navbar() {
  const { theme, toggleTheme, currency, setCurrency, currentUser, openAuthModal, openPortalPanel, openInquiryModal } =
    useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMobile, setActiveMobile] = useState("Lineup");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  const currencies: CurrencyCode[] = ["USD", "PKR", "JPY"];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-16 sm:h-[76px] transition-all duration-300 ${
          scrolled
            ? "bg-white/95 dark:bg-black/95 backdrop-blur-md border-b border-zinc-200 dark:border-white/15"
            : "bg-gradient-to-b from-black/80 to-transparent text-white"
        }`}
      >
        <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0" aria-label="Nexora Motors Home">
            <NexoraCrest className="w-10 h-7 sm:w-12 sm:h-8 shrink-0" />
            <div className="flex flex-col leading-tight min-w-0">
              <span
                className={`font-display text-lg sm:text-xl font-bold tracking-[0.14em] sm:tracking-[0.16em] whitespace-nowrap ${
                  scrolled && theme === "light" ? "text-zinc-900" : "text-white"
                }`}
              >
                NEXORA MOTORS
              </span>
              <span className="hidden xs:block sm:block text-[8px] sm:text-[9px] tracking-[0.2em] text-zinc-400 truncate">
                YOKOHAMA &bull; KARACHI
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-4 xl:gap-5" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`relative py-1 whitespace-nowrap text-[10px] xl:text-[11px] font-semibold tracking-[0.12em] xl:tracking-[0.15em] uppercase transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#DA291C] hover:after:w-full after:transition-all ${
                  scrolled && theme === "light"
                    ? "text-zinc-700 hover:text-zinc-950"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="hidden sm:inline-flex border border-white/25 dark:border-white/20 bg-black/25">
              {currencies.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={`px-2 py-1 text-[10px] font-semibold tracking-[0.12em] transition ${
                    currency === c ? "bg-white text-black" : "text-white/75 hover:text-white"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className={`w-9 h-9 inline-flex items-center justify-center border transition ${
                scrolled && theme === "light"
                  ? "border-zinc-300 text-zinc-900 hover:border-[#DA291C]"
                  : "border-white/25 text-white hover:border-[#DA291C]"
              }`}
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => (currentUser ? openPortalPanel() : openAuthModal())}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-[10px] font-semibold tracking-[0.12em] uppercase border transition whitespace-nowrap ${
                currentUser
                  ? "border-[#DA291C] bg-[#DA291C]/20 text-white"
                  : scrolled && theme === "light"
                    ? "border-zinc-300 text-zinc-900 hover:border-zinc-900"
                    : "border-white/30 text-white hover:border-white"
              } ${currentUser && scrolled && theme === "light" ? "!text-[#DA291C]" : ""}`}
            >
              <User className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline max-w-[96px] truncate">
                {currentUser ? currentUser.name.split(" ")[0].toUpperCase() : "LOGIN"}
              </span>
            </button>

              <Link
                href="/admin"
                className={`hidden lg:inline-flex px-2.5 py-2 text-[10px] font-semibold tracking-[0.14em] uppercase border transition whitespace-nowrap ${
                  scrolled && theme === "light"
                    ? "border-zinc-300 text-zinc-900 hover:border-[#DA291C]"
                    : "border-white/25 text-white/85 hover:border-[#DA291C] hover:text-white"
                }`}
              >
                ADMIN
              </Link>

              <button
                type="button"
                onClick={() => openInquiryModal()}
                className="hidden lg:inline-flex px-3 py-2 text-[10px] font-semibold tracking-[0.14em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition whitespace-nowrap"
              >
                CUSTOM ORDER
              </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`lg:hidden w-9 h-9 inline-flex items-center justify-center ${
                scrolled && theme === "light" ? "text-zinc-900" : "text-white"
              }`}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Transparent Black Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[1100] flex flex-col px-6 py-5 bg-gradient-to-b from-black/75 to-black/90 backdrop-blur-2xl text-white"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Menu"
          >
            <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <NexoraCrest className="w-8 h-6 shrink-0" />
                <span className="text-[11px] font-semibold tracking-[0.2em] text-zinc-300">
                  NEXORA MOTORS &bull; JAPAN DIRECT
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-1.5 text-white/80 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-1 my-4 overflow-y-auto flex-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActiveMobile(item.label);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center justify-between px-4 py-3 rounded-md text-base font-medium transition ${
                    activeMobile === item.label ? "bg-white/15 text-white" : "text-white/85 hover:bg-white/10"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-white/60" />
                </Link>
              ))}
              <Link
                href="/admin"
                onClick={() => {
                  setActiveMobile("Admin");
                  setMobileOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-md text-base font-medium transition ${
                  activeMobile === "Admin" ? "bg-white/15 text-white" : "text-white/85 hover:bg-white/10"
                }`}
              >
                <span>Admin Panel</span>
                <ChevronRight className="w-4 h-4 text-white/60" />
              </Link>
            </nav>

            <div className="pt-3.5 border-t border-white/15 flex flex-col gap-3">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs text-zinc-400">Currency</span>
                <div className="inline-flex border border-white/25">
                  {currencies.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCurrency(c)}
                      className={`px-2.5 py-1 text-[10px] font-semibold tracking-widest ${
                        currency === c ? "bg-white text-black" : "text-white/75"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  if (currentUser) openPortalPanel();
                  else openAuthModal();
                }}
                className="flex items-center justify-between px-4 py-3.5 rounded-md text-base font-medium hover:bg-white/10 transition"
              >
                <span className="inline-flex items-center gap-3">
                  <User className="w-4 h-4" />
                  <span>{currentUser ? `${currentUser.name} (Portal)` : "Account"}</span>
                </span>
                <ChevronRight className="w-4 h-4 text-white/60" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
