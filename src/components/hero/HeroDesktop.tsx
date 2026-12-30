"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { User } from "@supabase/supabase-js";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EASE_OUT_EXPO, EASE_CINEMATIC } from "@/lib/animations";
import { CV_URL } from "@/data/contact";
import { InteractivePhoto } from "./InteractivePhoto";

interface HeroDesktopProps {
  currentUser: User | null;
}

export function HeroDesktop({ currentUser }: HeroDesktopProps) {
  return (
    <>
      {/* Floating geometric accents — desktop only */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute bottom-[25%] left-[5%] w-3 h-3 bg-black/[0.06] rounded-full pulse-dot" />
        <div className="absolute top-[60%] right-[15%] w-8 h-px bg-black/[0.06] float-medium" />
        <div className="absolute top-[30%] left-[12%] w-2 h-2 border border-black/[0.05] rounded-full float-medium" style={{ animationDelay: "2s" }} />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-12 items-center gap-12 xl:gap-16 relative">
        {/* TEXT CONTENT — 7 columns */}
        <div className="w-full col-span-7 flex flex-col items-start order-1 relative z-10">
          {/* Eyebrow with animated line */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.2 }}
            className="flex items-center justify-start gap-3 mb-6 sm:mb-8 lg:mb-8 w-full"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: EASE_CINEMATIC }}
              className="w-10 h-px bg-black/30 origin-left"
            />
            <p className="text-xs font-semibold tracking-[0.3em] text-gray-400 uppercase">
              Fathan Orvala
            </p>
          </motion.div>

          {/* Main headline */}
          <h1 className="mb-5 sm:mb-6 lg:mb-7 leading-[0.88] text-left w-full">
            <div className="overflow-hidden">
              <motion.span
                initial={{ y: "110%", rotateX: -20 }}
                animate={{ y: "0%", rotateX: 0 }}
                transition={{ duration: 1.4, ease: EASE_CINEMATIC, delay: 0.25 }}
                className="block text-[clamp(3.5rem,7.5vw,7.5rem)] font-bold tracking-[-0.05em] text-black will-change-transform"
                style={{ transformOrigin: "bottom" }}
              >
                FORVALA
              </motion.span>
            </div>
          </h1>

          {/* Subtitle — two lines with staggered reveal */}
          <div className="max-w-xl mx-0 mb-10 sm:mb-12 lg:mb-12 space-y-3 sm:space-y-4 text-left w-full">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4, ease: EASE_OUT_EXPO }}
              className="text-2xl md:text-3xl lg:text-[2rem] xl:text-[2.25rem] text-black font-semibold leading-[1.3] tracking-[-0.02em]"
            >
              In Every Flow, We Build{" "}
              <span className="inline-block bg-accent text-white px-2.5 py-0.5 leading-[1.1]">
                For Value
              </span>
            </motion.p>
            <div className="text-base md:text-lg lg:text-lg xl:text-xl text-gray-500 leading-relaxed font-light">
              <TextReveal delay={0.55} className="justify-start">
                Mahasiswa Teknik Informatika UNESA yang berfokus pada pengembangan web, desain UI/UX, dan otomasi alur kerja digital.
              </TextReveal>
            </div>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: EASE_OUT_EXPO }}
            className="flex flex-row gap-4 sm:gap-5 items-center justify-start w-full"
          >
            <MagneticButton href="#experience">
              <div className="group flex items-center justify-center gap-3 bg-black text-white px-7 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-medium tracking-wide transition-all duration-500 hover:shadow-2xl hover:shadow-black/20 border border-black relative overflow-hidden">
                <span className="absolute inset-0 bg-white scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]" />
                <span className="relative z-10 flex items-center gap-3 group-hover:text-black transition-colors duration-500">
                  Discover My Work
                  <ArrowRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 group-hover:translate-x-1.5 transition-transform duration-500" />
                </span>
              </div>
            </MagneticButton>

            <MagneticButton href={CV_URL} download ariaLabel="Download CV (PDF)">
              <div className="group flex items-center justify-center gap-3 bg-white text-black px-7 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-medium border border-gray-200 transition-all duration-500 hover:border-black hover:shadow-lg hover:shadow-black/5 relative overflow-hidden">
                <span className="absolute inset-0 bg-black scale-x-0 origin-right group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]" />
                <span className="relative z-10 flex items-center gap-3 group-hover:text-white transition-colors duration-500">
                  <Download className="w-4 h-4 sm:w-4.5 sm:h-4.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  Download Resume
                </span>
              </div>
            </MagneticButton>
          </motion.div>
        </div>

        {/* PHOTO CARD — 5 columns */}
        <div className="w-full col-span-5 relative order-2 flex justify-end items-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.25, ease: EASE_CINEMATIC }}
            className="w-full flex justify-end items-center"
          >
            <InteractivePhoto currentUser={currentUser} />
          </motion.div>
        </div>
      </div>
    </>
  );
}
