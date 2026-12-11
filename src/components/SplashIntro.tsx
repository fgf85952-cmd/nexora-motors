"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function SplashIntro() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [playId, setPlayId] = useState(1);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  // Trigger logo video on initial site load, browser refresh, and any page route change
  useEffect(() => {
    setVisible(true);
    setPlayId((prev) => prev + 1);
  }, [pathname]);

  useEffect(() => {
    if (!visible) {
      clearTimer();
      return;
    }

    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = 0;
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // If browser blocks autoplay unexpectedly, dismiss cleanly after brief delay
          clearTimer();
          fallbackTimerRef.current = window.setTimeout(() => setVisible(false), 1200);
        });
      }
    }

    // Safety fallback timeout in case metadata/end event stalls
    clearTimer();
    fallbackTimerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, 10000);

    return () => clearTimer();
  }, [visible, playId]);

  const handleClose = () => {
    clearTimer();
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="global-logo-splash"
          initial={{ y: 0, opacity: 1 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black text-white overflow-hidden"
          aria-label="Nexora Motors Logo Intro"
        >
          <div className="relative flex items-center justify-center w-52 h-52 sm:w-64 sm:h-64">
            <video
              key={playId}
              ref={videoRef}
              src="/videos/logo-animation.mp4"
              autoPlay
              muted
              playsInline
              preload="auto"
              onLoadedMetadata={() => {
                const dur = videoRef.current?.duration;
                if (dur && Number.isFinite(dur) && dur > 0) {
                  clearTimer();
                  fallbackTimerRef.current = window.setTimeout(
                    () => setVisible(false),
                    Math.ceil(dur * 1000) + 500
                  );
                }
              }}
              onEnded={handleClose}
              onError={handleClose}
              className="w-full h-full object-contain mix-blend-screen pointer-events-none select-none [mask-image:radial-gradient(closest-side,white_72%,transparent_100%)]"
            />
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 px-4 py-2 bg-black/70 hover:bg-[#DA291C] border border-white/25 text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] text-white/90 hover:text-white inline-flex items-center gap-2 transition backdrop-blur-sm"
          >
            SKIP INTRO <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
