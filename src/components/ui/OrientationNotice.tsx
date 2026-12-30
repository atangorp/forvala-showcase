"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/animations";

export function OrientationNotice() {
  const [shouldShow, setShouldShow] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const checkOrientation = () => {
      if (typeof window === "undefined") return;

      // Check if user already dismissed it in this browser session
      try {
        if (sessionStorage.getItem("forvala_rotate_dismissed") === "1") {
          setShouldShow(false);
          return;
        }
      } catch {
        // Fallback if sessionStorage is disabled
      }

      const mqlPortrait = window.matchMedia("(orientation: portrait)");
      const mqlWidth = window.matchMedia("(max-width: 840px)");

      const isPortrait = mqlPortrait.matches || window.innerHeight > window.innerWidth;
      const isMobileWidth = mqlWidth.matches || window.innerWidth <= 840;

      // Show on mobile width in portrait orientation
      if (isPortrait && isMobileWidth) {
        setShouldShow(true);
      } else {
        setShouldShow(false);
      }
    };

    // Brief check after preloader
    const timer = setTimeout(() => {
      checkOrientation();
    }, 1250);

    const mql = window.matchMedia("(orientation: portrait)");
    const handleMqlChange = () => checkOrientation();

    mql.addEventListener("change", handleMqlChange);
    window.addEventListener("resize", checkOrientation, { passive: true });
    window.addEventListener("orientationchange", checkOrientation);

    return () => {
      clearTimeout(timer);
      mql.removeEventListener("change", handleMqlChange);
      window.removeEventListener("resize", checkOrientation);
      window.removeEventListener("orientationchange", checkOrientation);
    };
  }, []);

  const handleDismiss = () => {
    setShouldShow(false);
    try {
      sessionStorage.setItem("forvala_rotate_dismissed", "1");
    } catch {
      // Ignore storage errors
    }
  };

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-[99990] bg-black/60 backdrop-blur-2xl flex flex-col items-center justify-center p-6 text-center select-none"
          role="dialog"
          aria-modal="true"
          aria-label="Rotate device prompt"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className="flex flex-col items-center max-w-xs text-center"
          >
            {/* Minimalist Title */}
            <h2 className="text-xl sm:text-2xl font-light tracking-tight text-white/95 mb-2">
              Rotate your device
            </h2>

            {/* Subtle short description */}
            <p className="text-xs text-white/45 font-light mb-8">
              For the best widescreen experience
            </p>

            {/* Clean minimal action button */}
            <button
              type="button"
              onClick={handleDismiss}
              className="text-[11px] font-mono tracking-widest uppercase text-white/50 hover:text-white border-b border-white/20 hover:border-white pb-1 transition-all duration-300 active:opacity-70"
            >
              Continue in portrait mode
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
