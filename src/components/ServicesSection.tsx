"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileCheck, Gauge, Gavel, ShieldCheck, Ship, Video } from "lucide-react";
import { SERVICES } from "@/data/nexoraData";
import { ServiceFeature } from "@/types";

const ICON_MAP: Record<ServiceFeature["iconName"], React.ReactNode> = {
  Gavel: <Gavel className="w-5 h-5" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5" />,
  Video: <Video className="w-5 h-5" />,
  Ship: <Ship className="w-5 h-5" />,
  FileCheck: <FileCheck className="w-5 h-5" />,
  Gauge: <Gauge className="w-5 h-5" />
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-white text-zinc-900 dark:bg-[#08080a] dark:text-white border-t border-zinc-200 dark:border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
          <div>
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
              END-TO-END JAPAN EXPORT INFRASTRUCTURE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.06em] uppercase mt-1">
              SERVICES &amp; VERIFICATION
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Zero middleman guesswork. Every step from Yokohama stock yard inspection to Port Qasim vessel berth is audited by Nexora engineers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((srv, idx) => (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="p-6 sm:p-8 bg-zinc-50/80 dark:bg-white/[0.03] backdrop-blur-md border border-zinc-200 dark:border-white/10 hover:border-[#DA291C]/70 transition-colors group"
            >
              <div className="w-11 h-11 flex items-center justify-center border border-zinc-300 dark:border-white/20 text-[#DA291C] group-hover:bg-[#DA291C] group-hover:text-white group-hover:border-[#DA291C] transition-colors">
                {ICON_MAP[srv.iconName]}
              </div>
              <span className="block mt-5 text-[10px] font-semibold tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                {srv.subtitle}
              </span>
              <h3 className="font-display text-2xl font-semibold tracking-[0.05em] uppercase mt-1">
                {srv.title}
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{srv.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
