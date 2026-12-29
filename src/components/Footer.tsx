"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NexoraCrest } from "./BrandCrest";
import { useApp } from "./AppContext";

export function Footer() {
  const { showToast, openInquiryModal } = useApp();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast(`Subscribed ${email.trim()} to Weekly Japan Stock Updates.`);
    setEmail("");
  };

  return (
    <footer className="bg-black text-white border-t border-white/15">
      {/* Newsletter Strip */}
      <div className="bg-[#121214] border-b border-white/10 py-10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
              NEXORA DISPATCH
            </span>
            <h3 className="font-display text-2xl sm:text-3xl tracking-[0.08em] uppercase mt-1">
              WEEKLY READY STOCK DROPS &amp; PORT ARRIVALS
            </h3>
          </div>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row w-full lg:w-[500px] gap-2 sm:gap-0">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ENTER YOUR EMAIL ADDRESS"
              className="flex-1 bg-black border border-white/15 px-4 py-3.5 text-xs tracking-[0.14em] outline-none focus:border-[#DA291C]"
            />
            <button
              type="submit"
              className="px-7 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </div>

      {/* 5-Column Ferrari-Architecture Footer */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 py-14 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-6 pb-9 border-b border-white/10">
          <div className="flex items-center gap-3">
            <NexoraCrest className="w-12 h-8 shrink-0" />
            <div>
              <span className="font-display text-xl font-bold tracking-[0.16em] block">NEXORA MOTORS</span>
              <span className="text-[9px] tracking-[0.24em] text-zinc-400">JAPAN AUTOMOTIVE EXPORT HOUSE</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-6 text-xs tracking-wider text-zinc-400">
            <span>
              <strong className="text-white">JAPAN HQ:</strong> Daikoku-futo, Tsurumi-ku, Yokohama
            </span>
            <span>
              <strong className="text-white">PAKISTAN DESK:</strong> Shahrah-e-Faisal, Karachi
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 py-10 sm:py-12 border-b border-white/10 text-xs sm:text-sm">
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4">STOCK YARDS</h4>
            <ul className="space-y-2.5 text-zinc-400">
              <li><Link href="/stock-bay" className="hover:text-white">Verified Dealer Stock Bay</Link></li>
              <li><Link href="/atelier" className="hover:text-white">Nexora Atelier Editions</Link></li>
              <li><Link href="/stock-bay#bay-inventory" className="hover:text-white">Osaka &amp; Kobe Stock</Link></li>
              <li><a href="#faq" className="hover:text-white">Inspection Grade Guide</a></li>
              <li><Link href="/how-to-buy#step-4" className="hover:text-white">JEVIC Verification</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4">VEHICLES</h4>
            <ul className="space-y-2.5 text-zinc-400">
              <li><a href="#collection" className="hover:text-white">Current Yard Stock</a></li>
              <li><Link href="/brands/toyota" className="hover:text-white">Toyota Japan</Link></li>
              <li><Link href="/brands/nissan" className="hover:text-white">Nissan Japan</Link></li>
              <li><Link href="/brands/honda" className="hover:text-white">Honda Japan</Link></li>
              <li><Link href="/brands/lexus" className="hover:text-white">Lexus Japan</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4">IMPORT &amp; PORTS</h4>
            <ul className="space-y-2.5 text-zinc-400">
              <li><a href="#contact" className="hover:text-white">Karachi / Port Qasim</a></li>
              <li><a href="#contact" className="hover:text-white">Dubai Jebel Ali</a></li>
              <li><Link href="/how-to-buy#step-4" className="hover:text-white">Ro-Ro Vessel Schedule</Link></li>
              <li><a href="#faq" className="hover:text-white">Customs &amp; Duty Brief</a></li>
              <li><Link href="/how-to-buy#step-5" className="hover:text-white">Marine Insurance &amp; Clearance</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4">SERVICES</h4>
            <ul className="space-y-2.5 text-zinc-400">
              <li>
                <button type="button" onClick={() => openInquiryModal()} className="hover:text-white text-left">
                  Custom Stock Order
                </button>
              </li>
              <li><Link href="/how-to-buy" className="hover:text-white">How to Buy Guide</Link></li>
              <li><Link href="/blog" className="hover:text-white">Export Journal &amp; Blog (30)</Link></li>
              <li><Link href="/how-to-buy#step-3" className="hover:text-white">Payment Methods</Link></li>
              <li><a href="#contact" className="hover:text-white">Dealer Partnerships</a></li>
              <li><a href="#contact" className="hover:text-white">Export Documentation</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4">ABOUT US</h4>
            <ul className="space-y-2.5 text-zinc-400">
              <li><a href="#about" className="hover:text-white">Nexora Motors Japan</a></li>
              <li><a href="#testimonials" className="hover:text-white">Client Deliveries</a></li>
              <li><a href="#about" className="hover:text-white">Yokohama Yard</a></li>
              <li><a href="#faq" className="hover:text-white">FAQ</a></li>
              <li><a href="#contact" className="hover:text-white">Contact Desk</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
          <p>&copy; 2026 Nexora Motors Japan Co., Ltd. All rights reserved. Inspection grades verified via JEVIC.</p>
          <div className="flex flex-wrap gap-5 uppercase tracking-wider text-[10px]">
            <a href="#faq" className="hover:text-white">Terms of Export</a>
            <a href="#faq" className="hover:text-white">Privacy Policy</a>
            <a href="#services" className="hover:text-white">Anti-Rollback Guarantee</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
