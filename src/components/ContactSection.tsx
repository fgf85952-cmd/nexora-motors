"use client";

import React, { useState } from "react";
import { Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { PORT_FREIGHT_USD } from "@/data/nexoraData";
import { useApp } from "./AppContext";

export function ContactSection() {
  const { logOrder, showToast, contactWhatsapp } = useApp();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [port, setPort] = useState("Karachi / Port Qasim (PK)");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const whatsappDigits = contactWhatsapp.replace(/\D/g, "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !vehicle.trim()) return;
    logOrder(vehicle.trim(), port, notes.trim(), name.trim(), phone.trim());
    showToast(`Thank you, ${name.trim()}. Yokohama desk received your inquiry for ${vehicle.trim()}.`);
    setSubmitted(true);
    setName("");
    setPhone("");
    setEmail("");
    setVehicle("");
    setNotes("");
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-zinc-100 text-zinc-900 dark:bg-black dark:text-white border-t border-zinc-200 dark:border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12">
        <div className="lg:col-span-5 space-y-5 sm:space-y-6">
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
            DIRECT YOKOHAMA &amp; KARACHI DESK
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.05em] uppercase leading-tight">
            START YOUR JAPAN IMPORT ORDER
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Request ready yard stock details, JEVIC inspection reports, or CIF shipping quotes straight from our Yokohama export yard.
          </p>

          <div className="space-y-4 pt-4 border-t border-zinc-300 dark:border-white/15 text-xs sm:text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#DA291C] shrink-0 mt-1" />
              <div>
                <strong className="block text-xs tracking-[0.14em] uppercase">JAPAN HQ</strong>
                <span className="text-zinc-600 dark:text-zinc-400">
                  Daikoku-futo, Tsurumi-ku, Yokohama 230-0054, Japan
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#DA291C] shrink-0 mt-1" />
              <div>
                <strong className="block text-xs tracking-[0.14em] uppercase">PAKISTAN LIAISON</strong>
                <span className="text-zinc-600 dark:text-zinc-400">
                  Shahrah-e-Faisal, Karachi &bull; Port Qasim Clearance Desk
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
              {whatsappDigits ? (
                <a
                  href={`https://wa.me/${whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition"
                >
                  CHAT ON WHATSAPP · {contactWhatsapp}
                </a>
              ) : (
                <span className="text-zinc-500">WhatsApp contact coming soon</span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#DA291C] shrink-0" />
              <span>exports@nexoramotors.jp</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 p-6 sm:p-10 bg-white dark:bg-[#111113] border border-zinc-200 dark:border-white/15 space-y-4 sm:space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase mb-1.5">
                FULL NAME *
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Hamza Tariq"
                className="w-full bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 px-3.5 py-3 text-sm outline-none focus:border-[#DA291C]"
              />
            </label>
            <label className="block">
              <span className="block text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase mb-1.5">
                WHATSAPP / PHONE *
              </span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+92 300 0000000"
                className="w-full bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 px-3.5 py-3 text-sm outline-none focus:border-[#DA291C]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase mb-1.5">
                EMAIL ADDRESS
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 px-3.5 py-3 text-sm outline-none focus:border-[#DA291C]"
              />
            </label>
            <label className="block">
              <span className="block text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase mb-1.5">
                DESTINATION PORT
              </span>
              <select
                value={port}
                onChange={(e) => setPort(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 px-3.5 py-3 text-sm outline-none focus:border-[#DA291C]"
              >
                {Object.keys(PORT_FREIGHT_USD).map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="block text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase mb-1.5">
              TARGET BRAND / MODEL / CHASSIS *
            </span>
            <input
              type="text"
              required
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              placeholder="e.g. 2023 Toyota Land Cruiser 300 ZX or Nissan GT-R"
              className="w-full bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 px-3.5 py-3 text-sm outline-none focus:border-[#DA291C]"
            />
          </label>

          <label className="block">
            <span className="block text-[10px] font-semibold tracking-[0.16em] text-zinc-500 uppercase mb-1.5">
              INSPECTION GRADE &amp; BUDGET NOTES
            </span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Minimum Grade 4.5, preferred exterior color, max mileage..."
              className="w-full bg-zinc-50 dark:bg-black/60 border border-zinc-300 dark:border-white/15 px-3.5 py-3 text-sm outline-none focus:border-[#DA291C]"
            />
          </label>

          <button
            type="submit"
            className="w-full py-4 inline-flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase bg-[#DA291C] hover:bg-[#FF2800] text-white transition"
          >
            <Send className="w-4 h-4" />
            SUBMIT TO YOKOHAMA EXPORT DESK
          </button>

          {submitted && (
            <p className="text-xs font-medium text-emerald-500 text-center">
              Inquiry logged successfully. Our Yokohama desk will reach out shortly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
