"use client";

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useState, useCallback, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { MagneticButton } from "./MagneticButton";
import { EngageModal } from "./EngageModal";
import { ArcadeModal } from "@/components/arcade/ArcadeModal";
import { EASE_OUT_EXPO } from "@/lib/animations";
import Image from "next/image";

interface NavItem {
  label: string;
  href: string;
  isExternalPage?: boolean;
}

const mainNavItems: NavItem[] = [
  { label: "Overview", href: "/" },
  { label: "Experience", href: "/experience", isExternalPage: true },
  { label: "Projects", href: "/projects", isExternalPage: true },
  { label: "Design", href: "/design", isExternalPage: true },
  { label: "Research", href: "/research", isExternalPage: true },
];

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [engageModalOpen, setEngageModalOpen] = useState(false);
  const [arcadeModalOpen, setArcadeModalOpen] = useState(false);

  const isDarkPage = pathname === "/arcade";
  const isArcadeCurrent = pathname === "/arcade" || arcadeModalOpen;

  useMotionValueEvent(scrollY, "change", (latest: number) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 50);

    // Close menu automatically on scroll
    if (Math.abs(latest - previous) > 10 && mobileOpen) {
      setMobileOpen(false);
    }

    if (latest > 150 && latest > previous) {
      setHidden(true);
      setMobileOpen(false);
    } else {
      setHidden(false);
    }
  });

  // Close mobile navigation on Escape
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  // Track on-page scroll sections if on homepage ("/")
  useEffect(() => {
    if (pathname !== "/") return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const sections = ["hero", "ethos", "experience", "research", "projects"];
          let current = "hero";

          for (const section of sections) {
            const element = document.getElementById(section);
            if (element) {
              const rect = element.getBoundingClientRect();
              if (rect.top <= 180 && rect.bottom >= 180) {
                current = section;
              }
            }
          }
          setActiveSection((prev) => (prev !== current ? current : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const toggleMobile = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  if (pathname === "/deck") return null;

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 px-6 md:px-12 lg:px-24 ${
          scrolled || mobileOpen
            ? isDarkPage
              ? "bg-neutral-950/90 backdrop-blur-md py-4 shadow-[0_1px_0_rgba(255,255,255,0.08)]"
              : "bg-white/93 backdrop-blur-md py-4 shadow-[0_1px_0_rgba(0,0,0,0.06)]"
            : "bg-transparent py-6 lg:py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          {/* Logo */}
          <MagneticButton>
            <Link
              href="/"
              className="group relative cursor-pointer flex items-center justify-center overflow-hidden px-2 py-1"
            >
              <div
                className={`absolute inset-0 scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                  isDarkPage ? "bg-white" : "bg-black"
                }`}
              />
              <Image
                src="/images/logo-forvala-new.png"
                alt="FORVALA Logo"
                width={360}
                height={234}
                priority
                className={`h-11 w-auto object-contain relative z-10 transition-all duration-500 ease-in-out group-hover:scale-95 ${
                  isDarkPage
                    ? "invert group-hover:invert-0"
                    : "group-hover:invert"
                }`}
              />
            </Link>
          </MagneticButton>

          {/* Desktop Nav */}
          <nav
            className={`hidden md:flex items-center gap-6 sm:gap-8 lg:gap-10 text-[11px] font-semibold tracking-[0.25em] uppercase ${
              isDarkPage ? "text-gray-400" : "text-gray-400"
            }`}
          >
            {mainNavItems.map((item) => {
              const isCurrent =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors duration-500 relative group overflow-hidden py-2 ${
                    isCurrent
                      ? isDarkPage
                        ? "text-white font-bold"
                        : "text-black font-bold"
                      : isDarkPage
                      ? "hover:text-white"
                      : "hover:text-black"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 right-[0.25em] bottom-0 h-[1.5px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isDarkPage ? "bg-white" : "bg-black"
                    } ${
                      isCurrent
                        ? "translate-x-0"
                        : "-translate-x-[101%] group-hover:translate-x-0"
                    }`}
                  />
                </Link>
              );
            })}

            {/* ARCADE hidden temporarily per request; files remain intact */}

            {/* ENGAGE BUTTON */}
            <MagneticButton
              onClick={() => {
                navigator.clipboard.writeText("fathanorvala1@gmail.com");
                setEngageModalOpen(true);
              }}
            >
              <div
                className={`relative overflow-hidden px-5 sm:px-7 py-2.5 sm:py-3 text-[11px] tracking-[0.25em] transition-all duration-500 shadow-lg group ${
                  isDarkPage
                    ? "bg-white text-black shadow-white/5"
                    : "bg-black text-white shadow-black/5"
                }`}
              >
                <span
                  className={`absolute inset-0 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                    isDarkPage ? "bg-gray-200" : "bg-gray-800"
                  }`}
                />
                <span className="relative z-10">ENGAGE</span>
              </div>
            </MagneticButton>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={toggleMobile}
            className="md:hidden flex flex-col gap-[5px] p-3 relative z-[60]"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`block w-6 h-[1.5px] origin-center ${
                isDarkPage && !mobileOpen ? "bg-white" : "bg-black"
              }`}
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className={`block w-6 h-[1.5px] ${
                isDarkPage && !mobileOpen ? "bg-white" : "bg-black"
              }`}
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`block w-6 h-[1.5px] origin-center ${
                isDarkPage && !mobileOpen ? "bg-white" : "bg-black"
              }`}
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Expanded Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="md:hidden fixed top-[76px] right-4 z-40 flex flex-col items-end gap-2 pointer-events-none">
            {mainNavItems.map((item, i) => {
              const isCurrent =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: 20, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.04, ease: EASE_OUT_EXPO }}
                  className="pointer-events-auto"
                >
                  <Link
                    href={item.href}
                    onClick={closeMobile}
                    className={`flex items-center justify-end px-5 py-2.5 bg-white/95 backdrop-blur-xl border border-black/[0.08] shadow-[0_8px_20px_rgba(0,0,0,0.06)] text-[10px] font-mono font-medium tracking-[0.25em] uppercase transition-colors ${
                      isCurrent ? "text-black font-bold" : "text-neutral-500 hover:text-black"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isCurrent && (
                      <span className="w-1.5 h-1.5 bg-black ml-3" />
                    )}
                  </Link>
                </motion.div>
              );
            })}

            {/* Mobile Arcade hidden temporarily per request */}

            {/* Mobile Engage Button */}
            <motion.button
              onClick={() => {
                closeMobile();
                navigator.clipboard.writeText("fathanorvala1@gmail.com");
                setEngageModalOpen(true);
              }}
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              transition={{
                duration: 0.4,
                delay: (mainNavItems.length + 1) * 0.04,
                ease: EASE_OUT_EXPO,
              }}
              className="pointer-events-auto mt-1 flex items-center justify-end px-6 py-3 bg-black text-white text-[10px] font-mono font-medium tracking-[0.25em] uppercase shadow-lg shadow-black/10"
            >
              <span>ENGAGE</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Modals */}
      <EngageModal
        isOpen={engageModalOpen}
        onClose={() => setEngageModalOpen(false)}
      />

      <ArcadeModal
        isOpen={arcadeModalOpen}
        onClose={() => setArcadeModalOpen(false)}
      />
    </>
  );
}
