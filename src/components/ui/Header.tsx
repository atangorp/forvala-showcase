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
  const [engageModalOpen, setEngageModalOpen] = useState(false);
  const [arcadeModalOpen, setArcadeModalOpen] = useState(false);

  const isDarkPage = pathname === "/arcade";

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
            className="md:hidden flex flex-col gap-[5px] p-3 relative z-[60] min-w-[44px] min-h-[44px] items-center justify-center"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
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

        {/* Mobile Menu Expanded Panel — single clean editorial dropdown synced with exact header bottom */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              aria-label="Mobile navigation"
              className={`md:hidden absolute top-full left-0 right-0 border-t border-b shadow-[0_18px_40px_rgba(0,0,0,0.08)] ${
                isDarkPage
                  ? "bg-neutral-950/98 border-white/10 text-white"
                  : "bg-white/98 border-black/[0.08] text-black"
              }`}
            >
              <div className="max-w-7xl mx-auto px-6 py-2 flex flex-col">
                {mainNavItems.map((item) => {
                  const isCurrent =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMobile}
                      className={`flex items-center justify-between py-3.5 min-h-[48px] border-b text-[11px] font-mono tracking-[0.24em] uppercase transition-colors ${
                        isDarkPage
                          ? "border-white/[0.08]"
                          : "border-black/[0.06]"
                      } ${
                        isCurrent
                          ? isDarkPage
                            ? "text-white font-bold"
                            : "text-black font-bold"
                          : isDarkPage
                          ? "text-neutral-400"
                          : "text-neutral-500"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isCurrent ? (
                        <span className="w-1.5 h-1.5 bg-accent" />
                      ) : (
                        <span className="text-[10px] opacity-30">→</span>
                      )}
                    </Link>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    closeMobile();
                    navigator.clipboard.writeText("fathanorvala1@gmail.com");
                    setEngageModalOpen(true);
                  }}
                  className={`mt-4 mb-3 w-full min-h-[46px] flex items-center justify-center text-[11px] font-mono font-semibold tracking-[0.25em] uppercase transition-colors ${
                    isDarkPage
                      ? "bg-white text-black"
                      : "bg-black text-white"
                  }`}
                >
                  ENGAGE
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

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
