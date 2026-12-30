"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const isRepeat = (() => {
      try {
        if (sessionStorage.getItem("forvala_preloader_seen") === "1") return true;
        sessionStorage.setItem("forvala_preloader_seen", "1");
        return false;
      } catch {
        return false;
      }
    })();

    const isMobile = window.innerWidth < 768;
    const delay = isRepeat ? 0 : isMobile ? 650 : 1200;

    if (delay === 0) {
      const quickTimer = setTimeout(() => setIsLoading(false), 0);
      return () => clearTimeout(quickTimer);
    }

    // Lock scroll during introductory splash presentation
    document.documentElement.style.overflow = "hidden";

    const timer = setTimeout(() => {
      setIsLoading(false);
      document.documentElement.style.overflow = "";
    }, delay);

    return () => {
      clearTimeout(timer);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          className="fixed inset-0 z-[99999] pointer-events-none flex items-center justify-center overflow-hidden"
        >
          {/* Organic Curved SVG Veil (Architectural sweep lifting upwards) */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <motion.path
              initial={{ d: "M 0 0 L 100 0 L 100 100 Q 50 100 0 100 Z" }}
              exit={{
                d: "M 0 0 L 100 0 L 100 0 Q 50 -35 0 0 Z",
                transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
              }}
              fill="#090909"
            />
          </svg>

          {/* Center-Stage Monogram with Pure Contour Luminescence */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -45,
              scale: 0.9,
              transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
            }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex items-center justify-center w-48 sm:w-56 md:w-64 aspect-[3/2] select-none filter drop-shadow-[0_0_24px_rgba(255,255,255,0.45)]"
          >
            {/* The Crisp Monogram Logo — 100% Alpha-Masked (Zero Bleed into Background) */}
            <div
              className="relative w-full h-full overflow-hidden"
              style={{
                WebkitMaskImage: "url('/images/logo-forvala-new.png')",
                maskImage: "url('/images/logo-forvala-new.png')",
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
              }}
            >
              {/* Base Logo Fill (Crisp Platinum White) */}
              <div className="absolute inset-0 bg-[#F0F0F0]" />

              {/* Specular Liquid Light Sheen (Full smooth sweep across logo pixels) */}
              <motion.div
                initial={{ x: "-130%" }}
                animate={{ x: "230%" }}
                transition={{
                  duration: 0.85,
                  delay: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute inset-0 w-3/4 bg-gradient-to-r from-transparent via-white to-transparent skew-x-[-28deg]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
