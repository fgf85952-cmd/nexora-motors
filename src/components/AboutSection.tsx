"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useApp } from "./AppContext";

const METRICS = [
  { value: "240,000+", label: "Weekly Japan Lots" },
  { value: "180-PT", label: "Yokohama Inspection" },
  { value: "22–26D", label: "Port Qasim Transit" },
  { value: "100%", label: "JEVIC Certified KM" }
];

export function AboutSection() {
  const { openInquiryModal } = useApp();

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-zinc-100 text-zinc-900 dark:bg-black dark:text-white border-t border-zinc-200 dark:border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-5 sm:space-y-6"
        >
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
            ABOUT NEXORA MOTORS JAPAN
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.05em] uppercase leading-[1.02]">
            BUILT IN YOKOHAMA FOR COLLECTORS &amp; IMPORTERS
          </h2>
          <p className="text-xs sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Operating directly from Daikoku-futo, Yokohama with a dedicated liaison desk in Karachi, Nexora Motors eliminates opaque export brokers. Every ready-stock vehicle in our yard is physically inspected by our team prior to listing, certified against odometer tampering, and invoiced transparently in JPY, USD, or PKR.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-zinc-300 dark:border-white/15">
            {METRICS.map((m) => (
              <div key={m.label}>
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#DA291C] block">{m.value}</span>
                <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-zinc-500 dark:text-zinc-400">
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openInquiryModal()}
            className="group inline-flex items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase pt-2"
          >
            <span>CONNECT WITH YOKOHAMA DESK</span>
            <span className="w-9 h-9 rounded-full border border-zinc-400 dark:border-white/35 flex items-center justify-center group-hover:bg-[#DA291C] group-hover:border-[#DA291C] group-hover:text-white transition">
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4"
        >
          <div className="col-span-2 aspect-[16/9] overflow-hidden border border-zinc-300 dark:border-white/15">
            <img
              src="/images/editorial-auction.jpg"
              alt="Yokohama Japan automotive export inspection bay at twilight"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[16/10] overflow-hidden border border-zinc-300 dark:border-white/15">
            <img
              src="/images/editorial-cockpit.jpg"
              alt="Precision Japanese performance steering wheel and gauges"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[16/10] overflow-hidden border border-zinc-300 dark:border-white/15">
            <img
              src="/images/car-crown.jpg"
              alt="Toyota Crown RS hybrid luxury sedan"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
