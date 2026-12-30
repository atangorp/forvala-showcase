"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { supabase, isSupabaseConfigured, stripAuthUrlArtifacts } from "@/lib/supabase";
import { User } from "@supabase/supabase-js";
import { HeroDesktop } from "./HeroDesktop";
import { HeroMobile } from "./HeroMobile";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  // Authenticate user session
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      stripAuthUrlArtifacts();
      setCurrentUser(session?.user ?? null);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setCurrentUser(session?.user ?? null);
      if (event === "SIGNED_IN" || event === "INITIAL_SESSION") {
        stripAuthUrlArtifacts();
      }
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  // Responsive device check to prevent phantom component mounting in memory
  useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkIsDesktop();
    window.addEventListener("resize", checkIsDesktop, { passive: true });
    return () => window.removeEventListener("resize", checkIsDesktop);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="min-h-[100svh] flex flex-col justify-center px-6 sm:px-8 md:px-12 lg:px-16 xl:px-24 bg-white selection:bg-black selection:text-white pt-16 pb-16 md:pt-20 md:pb-28 overflow-x-clip relative"
    >
      <motion.div style={{ y: textY }} className="w-full">
        {/* Conditional rendering: zero memory thrashing between desktop & mobile */}
        {isDesktop === null ? (
          // Initial SSR/hydration fallback: responsive CSS layout
          <div className="w-full">
            <div className="hidden lg:block">
              <HeroDesktop currentUser={currentUser} />
            </div>
            <div className="block lg:hidden">
              <HeroMobile currentUser={currentUser} />
            </div>
          </div>
        ) : isDesktop ? (
          // Desktop: only desktop components mounted in React tree
          <HeroDesktop currentUser={currentUser} />
        ) : (
          // Mobile: only mobile components mounted in React tree
          <HeroMobile currentUser={currentUser} />
        )}
      </motion.div>

      {/* Scroll indicator — shown on screens with vertical height */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 hero-scroll-indicator"
      >
        <span className="text-[9px] font-semibold tracking-[0.3em] text-gray-400 uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-black/30 to-transparent"
        />
      </motion.div>
    </section>
  );
}
