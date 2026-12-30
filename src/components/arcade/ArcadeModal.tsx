"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Play } from "lucide-react";
import { useEffect } from "react";
import { EASE_OUT_EXPO } from "@/lib/animations";
import { useDialogA11y } from "@/lib/useDialogA11y";
import { DinoGame } from "./DinoGame";
import Link from "next/link";

interface ArcadeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ArcadeModal({ isOpen, onClose }: ArcadeModalProps) {
  const panelRef = useDialogA11y<HTMLDivElement>(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-2xl"
          />

          {/* Modal Chassis */}
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Arcade — Dino Runner"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className="relative w-full max-w-4xl z-10 flex flex-col my-auto outline-none"
          >
            {/* Top Bar with Precision Spec */}
            <div className="flex items-center justify-between pb-3 px-1 text-white font-mono">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-white/[0.04] text-white/80 border border-white/10">
                  <Play className="w-3.5 h-3.5 fill-current" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white flex items-center gap-2">
                    FIG. 04 // OFFLINE RUNNER
                    <span className="text-[9px] text-neutral-500 font-normal">v2.0</span>
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/arcade"
                  onClick={onClose}
                  className="hidden sm:inline-flex items-center gap-1.5 text-[10px] tracking-wider uppercase text-neutral-400 hover:text-white transition-colors"
                >
                  <span>Fullscreen Mode</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>

                <button
                  onClick={onClose}
                  className="p-1.5 bg-white/[0.04] hover:bg-white/15 text-neutral-400 hover:text-white transition-colors border border-white/10"
                  aria-label="Close Arcade"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Simulation Canvas Box */}
            <DinoGame />

            {/* Micro Caption */}
            <div className="pt-3 px-1 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
              <span>FORVALA Offline Dino Jumping Runner // Swiss Brutalist Edition</span>
              <span className="hidden sm:inline">Press <kbd className="text-white bg-white/10 px-1.5 py-0.5 border border-white/10 text-[9px]">ESC</kbd> to dismiss</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
