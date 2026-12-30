"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { User } from "@supabase/supabase-js";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EASE_OUT_EXPO, EASE_CINEMATIC } from "@/lib/animations";
import { CV_URL } from "@/data/contact";
import { MobileIDCard } from "./MobileIDCard";
import { InteractivePhoto } from "./InteractivePhoto";

interface HeroMobileProps {
  currentUser: User | null;
}

export function HeroMobile({ currentUser }: HeroMobileProps) {
  return (
    <div className="w-full relative hero-mobile-landscape-grid">
      {/* TEXT CONTENT */}
      <div className="w-full flex flex-col items-center order-1 relative z-10 mt-6 hero-mobile-landscape-text">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-6 sm:mb-8 w-full hero-mobile-landscape-eyebrow"
        >
          <div className="hidden sm:block w-8 h-px bg-black/30 origin-left" />
          <p className="text-xs font-semibold tracking-[0.3em] text-gray-400 uppercase">
            Fathan Orvala
          </p>
        </motion.div>

        {/* Main headline */}
        <h1 className="mb-4 sm:mb-6 leading-[0.88] text-center w-full hero-mobile-landscape-title-wrapper">
          <div className="overflow-hidden">
            <motion.span
              initial={{ y: "110%", rotateX: -20 }}
              animate={{ y: "0%", rotateX: 0 }}
              transition={{ duration: 1.4, ease: EASE_CINEMATIC, delay: 0.25 }}
              className="block text-[clamp(3.2rem,11vw,4.5rem)] font-bold tracking-[-0.05em] text-black will-change-transform hero-mobile-landscape-title"
              style={{ transformOrigin: "bottom" }}
            >
              FORVALA
            </motion.span>
          </div>
        </h1>

        {/* Subtitle & Description */}
        <div className="max-w-md mx-auto mb-10 sm:mb-12 space-y-3 sm:space-y-4 text-center w-full hero-mobile-landscape-subtitle-wrap">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: EASE_OUT_EXPO }}
            className="text-xl sm:text-2xl text-black font-semibold leading-[1.3] tracking-[-0.02em] hero-mobile-landscape-subtitle"
          >
            In Every Flow, We Build{" "}
            <span className="inline-block bg-accent text-white px-2 py-0.5 leading-[1.1]">
              For Value
            </span>
          </motion.p>
          <div className="text-sm sm:text-base text-gray-500 leading-relaxed font-light hero-mobile-landscape-desc">
            <TextReveal delay={0.55} className="justify-center">
              Mahasiswa Teknik Informatika UNESA yang berfokus pada pengembangan web, desain UI/UX, dan otomasi alur kerja digital.
            </TextReveal>
          </div>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: EASE_OUT_EXPO }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-center justify-center w-full hero-mobile-landscape-actions"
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

      {/* MOBILE DRAGGABLE ID CARDS (PORTRAIT ONLY) */}
      <div className="hero-mobile-landscape-idcards">
        <MobileIDCard position="left" type="brand" />
        <MobileIDCard position="right" type="person" currentUser={currentUser} />
      </div>

      {/* MOBILE LANDSCAPE COMPACT PHOTO (STRICTLY HEIGHT <= 520PX IN LANDSCAPE) */}
      <div className="hidden hero-mobile-landscape-photo">
        <InteractivePhoto currentUser={currentUser} />
      </div>
    </div>
  );
}
