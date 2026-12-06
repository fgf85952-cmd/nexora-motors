"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/nexoraData";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 bg-zinc-100 text-zinc-900 dark:bg-black dark:text-white border-t border-zinc-200 dark:border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
          <div>
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
              VERIFIED CLIENT DELIVERIES
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.06em] uppercase mt-1">
              IMPORTER &amp; DEALER REVIEWS
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Trusted by private collectors and automotive showrooms across Karachi, Lahore, Islamabad, and Dubai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="p-6 sm:p-8 bg-white dark:bg-[#111113] border border-zinc-200 dark:border-white/15 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <Quote className="w-6 h-6 text-[#DA291C]" />
                  <div className="flex gap-1 text-[#DA291C]">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-7 pt-5 border-t border-zinc-200 dark:border-white/10">
                <strong className="block font-display text-xl tracking-[0.04em] uppercase">{item.name}</strong>
                <span className="block text-xs text-zinc-500 dark:text-zinc-400">
                  {item.role} &bull; {item.city}
                </span>
                <span className="inline-block mt-2 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#DA291C]">
                  {item.vehicle}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
