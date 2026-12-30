"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { User } from "@supabase/supabase-js";
import { EASE_OUT_EXPO } from "@/lib/animations";
import { SPEECH_MESSAGES, BUBBLE_POSITIONS, getUserFirstName } from "./types";

interface InteractivePhotoProps {
  currentUser: User | null;
}

export function InteractivePhoto({ currentUser }: InteractivePhotoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPersonHovered, setIsPersonHovered] = useState(false);
  const rawMagX = useMotionValue(0);
  const rawMagY = useMotionValue(0);
  const rawMagRotX = useMotionValue(0);
  const rawMagRotY = useMotionValue(0);

  const springConfig = { stiffness: 160, damping: 24, mass: 0.2 };
  const magX = useSpring(rawMagX, springConfig);
  const magY = useSpring(rawMagY, springConfig);
  const magRotX = useSpring(rawMagRotX, springConfig);
  const magRotY = useSpring(rawMagRotY, springConfig);

  const pixelDataRef = useRef<Uint8ClampedArray | null>(null);

  const [isBubbleDismissed, setIsBubbleDismissed] = useState(false);
  const [bubbleMsgIndex, setBubbleMsgIndex] = useState(0);
  const [isThinking, setIsThinking] = useState(true);
  const thinkingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!currentUser) return;

    setIsThinking(true);
    const enterTimer = setTimeout(() => {
      setIsThinking(true);
      thinkingTimeoutRef.current = setTimeout(() => {
        setIsThinking(false);
      }, 550);
    }, 1400);

    return () => {
      clearTimeout(enterTimer);
      if (thinkingTimeoutRef.current) clearTimeout(thinkingTimeoutRef.current);
    };
  }, [currentUser]);

  const firstName = getUserFirstName(currentUser);

  // 150x200 canvas matches aspect-[3/4] of the container
  const CANVAS_W = 150;
  const CANVAS_H = 200;

  useEffect(() => {
    let isMounted = true;
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = "/images/foto_fathan.png";

    img.onload = () => {
      if (!isMounted) return;
      try {
        const canvas = document.createElement("canvas");
        canvas.width = CANVAS_W;
        canvas.height = CANVAS_H;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;

        const scale = CANVAS_W / img.naturalWidth;
        const renderHeight = img.naturalHeight * scale;
        ctx.drawImage(img, 0, 0, CANVAS_W, renderHeight);

        const imgData = ctx.getImageData(0, 0, CANVAS_W, CANVAS_H);
        pixelDataRef.current = imgData.data;
      } catch (err) {
        console.error("Alpha map initialization error:", err);
      }
    };

    return () => {
      isMounted = false;
    };
  }, []);

  const rafMoveRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
    if (!containerRef.current) return;

    if (rafMoveRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    rafMoveRef.current = requestAnimationFrame(() => {
      rafMoveRef.current = null;
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const relX = (clientX - rect.left) / rect.width;
      const relY = (clientY - rect.top) / rect.height;

      let isPerson = false;

      if (pixelDataRef.current && relX >= 0 && relX <= 1 && relY >= 0 && relY <= 1) {
        const px = Math.min(CANVAS_W - 1, Math.max(0, Math.floor(relX * CANVAS_W)));
        const py = Math.min(CANVAS_H - 1, Math.max(0, Math.floor(relY * CANVAS_H)));
        const alphaIndex = (py * CANVAS_W + px) * 4 + 3;
        const alpha = pixelDataRef.current[alphaIndex];

        if (alpha > 35) {
          isPerson = true;
        }
      }

      if (isPerson) {
        if (!isPersonHovered) {
          setIsPersonHovered(true);
        }
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const pullX = (clientX - centerX) * 0.045;
        const pullY = (clientY - centerY) * 0.045;
        const rotX = -((clientY - centerY) / (rect.height / 2)) * 2.2;
        const rotY = ((clientX - centerX) / (rect.width / 2)) * 2.2;

        rawMagX.set(pullX);
        rawMagY.set(pullY);
        rawMagRotX.set(rotX);
        rawMagRotY.set(rotY);
      } else {
        if (isPersonHovered) {
          setIsPersonHovered(false);
        }
        rawMagX.set(0);
        rawMagY.set(0);
        rawMagRotX.set(0);
        rawMagRotY.set(0);
      }
    });
  };

  const handleMouseLeave = () => {
    if (isPersonHovered) {
      setIsPersonHovered(false);
    }
    rawMagX.set(0);
    rawMagY.set(0);
    rawMagRotX.set(0);
    rawMagRotY.set(0);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    let isPerson = isPersonHovered;
    if (!isPerson && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      if (pixelDataRef.current && relX >= 0 && relX <= 1 && relY >= 0 && relY <= 1) {
        const px = Math.min(CANVAS_W - 1, Math.max(0, Math.floor(relX * CANVAS_W)));
        const py = Math.min(CANVAS_H - 1, Math.max(0, Math.floor(relY * CANVAS_H)));
        const alphaIndex = (py * CANVAS_W + px) * 4 + 3;
        isPerson = pixelDataRef.current[alphaIndex] > 35;
      } else {
        isPerson = true;
      }
    }

    if (isPerson && currentUser) {
      if (thinkingTimeoutRef.current) {
        clearTimeout(thinkingTimeoutRef.current);
      }

      if (isBubbleDismissed) {
        setIsBubbleDismissed(false);
        setIsThinking(true);
        thinkingTimeoutRef.current = setTimeout(() => {
          setIsThinking(false);
        }, 500);
      } else {
        const nextIndex = (bubbleMsgIndex + 1) % SPEECH_MESSAGES.length;
        setBubbleMsgIndex(nextIndex);
        setIsThinking(true);

        thinkingTimeoutRef.current = setTimeout(() => {
          setIsThinking(false);
        }, 500);
      }
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      data-cursor-hover={isPersonHovered ? "true" : "false"}
      style={{
        cursor: currentUser && isPersonHovered ? "pointer" : "default",
        perspective: 1000,
      }}
      className="relative w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[420px] xl:max-w-[460px] aspect-[3/4] select-none"
    >
      <motion.div
        style={{
          x: magX,
          y: magY,
          rotateX: magRotX,
          rotateY: magRotY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full transform-gpu will-change-transform"
      >
        {/* Soft silhouette drop shadow wrapper */}
        <div
          className="relative w-full h-full pointer-events-none transition-[filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            filter: isPersonHovered
              ? "drop-shadow(0 26px 36px rgba(0, 0, 0, 0.11)) drop-shadow(0 8px 14px rgba(0, 0, 0, 0.05))"
              : "drop-shadow(0 16px 26px rgba(0, 0, 0, 0.065)) drop-shadow(0 4px 8px rgba(0, 0, 0, 0.035))",
          }}
        >
          {/* Image with gradient fade mask */}
          <div
            className="relative w-full h-full overflow-hidden"
            style={{
              WebkitMaskImage: "linear-gradient(to bottom, black 65%, transparent 98%)",
              maskImage: "linear-gradient(to bottom, black 65%, transparent 98%)",
            }}
          >
            <Image
              src="/images/foto_fathan.png"
              alt="Fathan Orvala — Artificial Intelligence Trainer"
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              priority
              className={`object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isPersonHovered ? "grayscale-0 scale-[1.015]" : "grayscale scale-100"
              }`}
            />
          </div>
        </div>

        {/* Floating Spec Badge */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.9, ease: EASE_OUT_EXPO }}
          style={{ transform: "translateZ(40px)" }}
          className="absolute bottom-6 lg:bottom-10 -right-2 lg:-right-6 group z-30 pointer-events-auto select-none"
        >
          <div className="relative overflow-hidden bg-white/95 backdrop-blur-md border border-gray-200 px-4 py-2.5 shadow-[0_10px_25px_rgba(0,0,0,0.08)] transition-all duration-500 hover:border-black hover:shadow-[0_15px_30px_rgba(0,0,0,0.15)] select-none">
            <span className="absolute inset-0 bg-black scale-x-0 origin-right group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]" />
            <span className="relative z-10 flex items-center gap-1.5 text-[10px] font-mono tracking-[0.2em] text-black/70 uppercase group-hover:text-white transition-colors duration-500">
              <span>FIG. 01</span>
              <span className="mx-1 text-black/25 group-hover:text-white/30 transition-colors duration-500">/</span>
              <span className="font-bold text-black group-hover:text-white transition-colors duration-500">AI.TRAINER</span>
            </span>
          </div>
        </motion.div>

        {/* Floating Personalized Speech Bubble (Exclusive to logged-in users) */}
        <AnimatePresence mode="wait">
          {currentUser && !isBubbleDismissed && (
            <motion.div
              key={bubbleMsgIndex}
              initial={{ opacity: 0, scale: 0.85, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 4 }}
              transition={{ duration: 0.25, delay: bubbleMsgIndex === 0 ? 1.5 : 0, ease: "easeOut" }}
              style={{ transform: "translateZ(50px)" }}
              className={`absolute z-40 w-max max-w-[195px] sm:max-w-[215px] pointer-events-auto select-none ${
                BUBBLE_POSITIONS[bubbleMsgIndex % BUBBLE_POSITIONS.length].className
              }`}
            >
              <motion.div
                layout
                transition={{
                  layout: { duration: 0.25, ease: "easeOut" },
                  y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
                }}
                animate={{ y: [0, -4, 0] }}
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className="relative bg-white text-neutral-950 px-3.5 py-2.5 rounded-2xl border border-neutral-300/90 shadow-[0_12px_28px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.16)] transition-shadow duration-300"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsBubbleDismissed(true);
                  }}
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-neutral-100 hover:bg-neutral-200 text-neutral-500 hover:text-neutral-900 rounded-full flex items-center justify-center border border-neutral-300 shadow-xs cursor-pointer transition-colors z-20"
                  title="Close greeting"
                >
                  <X className="w-2.5 h-2.5" />
                </button>

                <div className="relative min-h-[20px] flex items-center">
                  <AnimatePresence mode="wait" initial={false}>
                    {isThinking ? (
                      <motion.div
                        key="thinking"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center gap-1.5 py-1 px-1 h-[20px]"
                      >
                        <motion.span
                          animate={{ y: [0, -3.5, 0], opacity: [0.35, 1, 0.35] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                          className="w-1.5 h-1.5 rounded-full bg-neutral-800 block"
                        />
                        <motion.span
                          animate={{ y: [0, -3.5, 0], opacity: [0.35, 1, 0.35] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                          className="w-1.5 h-1.5 rounded-full bg-neutral-800 block"
                        />
                        <motion.span
                          animate={{ y: [0, -3.5, 0], opacity: [0.35, 1, 0.35] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                          className="w-1.5 h-1.5 rounded-full bg-neutral-800 block"
                        />
                      </motion.div>
                    ) : (
                      <motion.p
                        key="text"
                        initial={{ opacity: 0, y: 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="text-[11.5px] sm:text-xs font-semibold text-neutral-950 leading-snug tracking-tight pr-3"
                        style={{ color: "#0a0a0a" }}
                      >
                        {SPEECH_MESSAGES[bubbleMsgIndex](firstName)}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div
                  className={`absolute w-3 h-3 bg-white border-neutral-300/90 rotate-45 ${
                    BUBBLE_POSITIONS[bubbleMsgIndex % BUBBLE_POSITIONS.length].tailClassName
                  }`}
                  aria-hidden="true"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
