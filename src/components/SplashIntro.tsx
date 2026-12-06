"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function SplashIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1850);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.85, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_45%,#151518_0%,#000000_72%)] text-white"
          aria-label="Nexora Motors Loading"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center text-center px-6"
          >
            <svg className="w-20 h-24 sm:w-24 sm:h-28 mb-5 drop-shadow-[0_0_28px_rgba(218,41,28,0.28)]" viewBox="0 0 88 104" fill="none">
              <motion.path
                initial={{ strokeDashoffset: 320 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                strokeDasharray={320}
                d="M4 6H84V58C84 81 44 99 44 99C44 99 4 81 4 58V6Z"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                fill="#050505"
              />
              <rect x="8" y="10" width="72" height="9" fill="#DA291C" />
              <path d="M26 72V32H35L53 58.4V32H62V72H53L35 45.6V72H26Z" fill="#FFFFFF" />
              <circle cx="44" cy="85" r="3.2" fill="#DA291C" />
            </svg>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[0.22em] sm:tracking-[0.28em]">
              NEXORA MOTORS
            </h1>
            <p className="mt-2 text-[9px] sm:text-[10px] font-semibold tracking-[0.22em] sm:tracking-[0.3em] text-zinc-400 uppercase">
              DIRECT JAPAN EXPORTS &bull; YOKOHAMA &bull; KARACHI
            </p>

            <div className="mt-7 w-56 sm:w-64 h-[2px] bg-white/15 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-[#DA291C] origin-left"
              />
            </div>
          </motion.div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute bottom-8 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-white/50 hover:text-white transition"
          >
            ENTER SHOWROOM <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
