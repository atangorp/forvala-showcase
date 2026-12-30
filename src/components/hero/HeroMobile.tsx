"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import { User } from "@supabase/supabase-js";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EASE_OUT_EXPO, EASE_CINEMATIC } from "@/lib/animations";
import { CV_URL } from "@/data/contact";

interface HeroMobileProps {
  currentUser: User | null;
}

export function HeroMobile({ currentUser: _currentUser }: HeroMobileProps) {
  void _currentUser;
  const [isColor, setIsColor] = useState(false);

  return (
    <div className="w-full relative hero-mobile-landscape-grid">
      {/* TEXT CONTENT */}
      <div className="w-full flex flex-col items-start relative z-10 hero-mobile-landscape-text">
        {/* Eyebrow — pure name, no campus suffix */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay: 0.1 }}
          className="flex items-center gap-2.5 mb-3 sm:mb-4 hero-mobile-landscape-eyebrow"
        >
          <div className="w-6 h-px bg-black/35 origin-left" />
          <p className="text-[10px] sm:text-[11px] font-mono font-semibold tracking-[0.26em] text-neutral-500 uppercase">
            Fathan Orvala
          </p>
        </motion.div>

        {/* Main headline */}
        <h1 className="mb-3 sm:mb-4 leading-[0.88] text-left w-full hero-mobile-landscape-title-wrapper">
          <div className="overflow-hidden">
            <motion.span
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease: EASE_CINEMATIC, delay: 0.15 }}
              className="block text-[clamp(3.4rem,18vw,5.25rem)] font-bold tracking-[-0.055em] text-black will-change-transform hero-mobile-landscape-title"
            >
              FORVALA
            </motion.span>
          </div>
        </h1>

        {/* Subtitle */}
        <div className="max-w-md mb-6 sm:mb-8 text-left w-full hero-mobile-landscape-subtitle-wrap">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: EASE_OUT_EXPO }}
            className="text-[1.25rem] sm:text-2xl text-black font-semibold leading-[1.25] tracking-[-0.025em] hero-mobile-landscape-subtitle"
          >
            In Every Flow, We Build{" "}
            <span className="inline-block bg-accent text-white px-2 py-0.5 leading-[1.08]">
              For Value
            </span>
          </motion.p>
          {/* Description shown in taller landscape mode (portrait uses the editorial block below) */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: EASE_OUT_EXPO }}
            className="hidden hero-mobile-landscape-desc text-[13.5px] text-neutral-500 leading-relaxed font-light mt-2"
          >
            Informatics Engineering student focusing on full-stack web apps, UI/UX design, and AI-assisted workflow automation.
          </motion.p>
        </div>

        {/* MOBILE PORTRAIT: Pure Swiss editorial hairline split (raw portrait + copy + CTAs) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35, ease: EASE_OUT_EXPO }}
          className="hero-mobile-portrait-card w-full pt-6 border-t border-black/[0.1] grid grid-cols-[124px_1fr] sm:grid-cols-[164px_1fr] gap-4 sm:gap-6 items-stretch"
        >
          <button
            type="button"
            onClick={() => setIsColor((prev) => !prev)}
            className="relative w-full aspect-[3/4] overflow-hidden bg-neutral-100 border border-black/[0.08] block cursor-pointer"
            aria-label="Toggle portrait color"
          >
            <Image
              src="/images/foto_fathan.png"
              alt="Fathan Orvala"
              fill
              priority
              sizes="(max-width: 640px) 124px, 164px"
              className={`object-cover object-top transition-all duration-500 ${
                isColor ? "grayscale-0 scale-[1.03]" : "grayscale scale-100"
              }`}
            />
          </button>

          <div className="flex flex-col justify-between min-w-0">
            <p className="text-[13px] sm:text-[15px] text-neutral-600 leading-[1.55] font-light">
              Informatics Engineering student building full-stack web apps, clean interfaces, and workflow automation.
            </p>

            <div className="flex flex-col gap-2 mt-4">
              <a
                href="#experience"
                className="w-full min-h-[44px] px-4 bg-black text-white text-[12.5px] font-medium tracking-wide flex items-center justify-between transition-colors active:bg-neutral-800"
              >
                <span>View Work</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={CV_URL}
                download
                aria-label="Download CV (PDF)"
                className="w-full min-h-[44px] px-4 bg-white text-black border border-black/20 text-[12.5px] font-medium tracking-wide flex items-center justify-between transition-colors active:border-black"
              >
                <span>Resume</span>
                <Download className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* MOBILE LANDSCAPE ACTIONS (shown only in landscape CSS block) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: EASE_OUT_EXPO }}
          className="hidden hero-mobile-landscape-actions"
        >
          <MagneticButton href="#experience">
            <div className="group flex items-center justify-center gap-2.5 min-h-[42px] bg-black text-white px-5 py-2.5 text-xs font-medium tracking-wide border border-black">
              <span>View Work</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </div>
          </MagneticButton>
          <MagneticButton href={CV_URL} download ariaLabel="Download CV (PDF)">
            <div className="group flex items-center justify-center gap-2.5 min-h-[42px] bg-white text-black px-5 py-2.5 text-xs font-medium border border-black/20">
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>Resume</span>
            </div>
          </MagneticButton>
        </motion.div>
      </div>

      {/* MOBILE LANDSCAPE: Raw portrait photo on the right */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.25, ease: EASE_OUT_EXPO }}
        className="hidden hero-mobile-landscape-photo"
      >
        <button
          type="button"
          onClick={() => setIsColor((prev) => !prev)}
          className="relative w-full max-w-[190px] aspect-[3/4] max-h-[64svh] overflow-hidden border border-black/10 bg-neutral-100 block"
          aria-label="Toggle portrait color"
        >
          <Image
            src="/images/foto_fathan.png"
            alt="Fathan Orvala"
            fill
            sizes="190px"
            className={`object-cover object-top transition-all duration-500 ${
              isColor ? "grayscale-0 scale-[1.03]" : "grayscale scale-100"
            }`}
          />
        </button>
      </motion.div>
    </div>
  );
}
