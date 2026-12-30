"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor, X } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/animations";

const STORAGE_KEY = "forvala_desktop_tip_dismissed";

export function OrientationNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const check = () => {
      try {
        if (sessionStorage.getItem(STORAGE_KEY) === "1") {
          setVisible(false);
          return;
        }
      } catch {
        // Ignore storage errors
      }

      const isSmallScreen = window.innerWidth < 1024;
      setVisible(isSmallScreen);
    };

    const timer = setTimeout(check, 900);
    window.addEventListener("resize", check, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", check);
    };
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          className="lg:hidden fixed bottom-5 left-4 right-20 z-[70] pointer-events-auto"
          aria-label="Desktop viewing suggestion"
        >
          <div className="flex items-center gap-2.5 px-3 py-2.5 bg-white/95 border border-black/15 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
            <Monitor className="w-3.5 h-3.5 text-neutral-700 shrink-0" aria-hidden="true" />
            <p className="text-[11px] leading-snug text-neutral-700 flex-1 min-w-0">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-black font-semibold mr-1.5">
                Tip:
              </span>
              Open on desktop / laptop mode for the full experience.
            </p>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss desktop tip"
              className="w-7 h-7 flex items-center justify-center text-neutral-400 hover:text-black transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
