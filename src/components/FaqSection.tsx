"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/nexoraData";

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 bg-white text-zinc-900 dark:bg-[#08080a] dark:text-white border-t border-zinc-200 dark:border-white/10"
    >
      <div className="max-w-[960px] mx-auto px-5 sm:px-6">
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#DA291C] uppercase">
            IMPORT INTELLIGENCE
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.06em] uppercase mt-1">
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </div>

        <div className="divide-y divide-zinc-200 dark:divide-white/15 border-y border-zinc-200 dark:border-white/15">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left font-medium text-sm sm:text-lg hover:text-[#DA291C] transition"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#DA291C]" : "text-zinc-500"
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 sm:pb-6 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
