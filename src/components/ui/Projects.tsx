"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Wheat,
  FileSearch,
  Droplet,
  Flame,
  BookOpen,
  GraduationCap,
  Waves,
  ShoppingBag,
} from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { EASE_OUT_EXPO } from "@/lib/animations";

interface OverviewProject {
  title: string;
  category: string;
  description: string;
  tech: string[];
  logo?: string;
  icon?: typeof Wheat;
  href?: string;
}

// Spotlight order: Classinfy, PintuPosyandu, NotchVala
const projects: OverviewProject[] = [
  {
    title: "Classinfy",
    category: "Scrum Master · Feb – Mei 2026",
    description:
      "Sistem manajemen peminjaman ruang kelas dengan deteksi bentrok jadwal otomatis, penentuan prioritas peminjaman ruangan, dan sistem keamanan login bertingkat yang lulus pengujian pengguna.",
    tech: ["Node.js", "Express.js", "PostgreSQL", "JWT"],
    logo: "/images/logos/classinfy.svg",
    href: "https://classinfy.vercel.app/",
  },
  {
    title: "PintuPosyandu",
    category: "Project Manager · Agu – Des 2026",
    description:
      "Platform digitalisasi layanan posyandu hingga meraih Juara 1 mini proyek UnesaTechQuest (diliput unesa.ac.id). Mencakup pemantauan pertumbuhan balita, status gizi standar WHO, pengingat WhatsApp, dan pelaporan digital.",
    tech: ["Laravel", "MySQL", "Blade", "Tailwind CSS"],
    logo: "/images/logos/pintuposyandu.png",
    href: "https://pintuposyandu.vercel.app/",
  },
  {
    title: "NotchVala",
    category: "Open Source · Nov 2026",
    description:
      "Aplikasi lirik lagu sebaris (notch-style) untuk macOS dan Windows yang menyinkronkan pemutaran Spotify serta YouTube secara real-time melalui LRCLIB, lengkap dengan Ghost Mode.",
    tech: ["Electron", "Node.js", "JavaScript", "AppleScript"],
    logo: "/images/logos/notchvala.png",
    href: "https://github.com/atangorp/NotchVala-App",
  },
  {
    title: "Dayapala",
    category: "Web Prototype · AgriTech",
    description:
      "Platform ekosistem rantai pasok pangan yang menghubungkan petani, koperasi, dan vendor melalui dukungan AI Matching serta Alternative Credit Scoring.",
    tech: ["TypeScript", "Next.js", "AI Matching", "AgriTech"],
    icon: Wheat,
    href: "https://prototype-dayapala.vercel.app/",
  },
  {
    title: "AcuRatext",
    category: "Full-Stack Web & AI",
    description:
      "Platform deteksi plagiarisme dan analisis teks berbasis AI melalui integrasi bot Telegram dengan fokus pada privasi dokumen pengguna.",
    tech: ["TypeScript", "Next.js", "Telegram Bot", "AI"],
    icon: FileSearch,
    href: "https://acuratext.vercel.app/",
  },
  {
    title: "Lifeline",
    category: "Mobile App · Flutter",
    description:
      "Aplikasi komunitas donor darah dan permintaan darurat yang dilengkapi Smart Donor Readiness Score serta pelacakan kegiatan donor darah.",
    tech: ["Flutter", "Dart", "Firebase", "Mobile UI"],
    icon: Droplet,
    href: "/projects",
  },
  {
    title: "Indonesia Wildfire Big Data",
    category: "Lead Data Engineer · Big Data",
    description:
      "Analisis data satelit NASA FIRMS untuk pemantauan titik panas kebakaran hutan tropis Indonesia serta pemodelan risiko sebaran asap menggunakan TreeSHAP dan DSERI.",
    tech: ["Python", "PySpark MLlib", "SHAP", "Streamlit"],
    icon: Flame,
    href: "/projects",
  },
  {
    title: "Mi Libro",
    category: "Kontributor · Kolaborasi Tim",
    description:
      "Aplikasi perpustakaan digital berbasis Flutter dengan arsitektur BLoC (Cubit) dan Repository Pattern yang terintegrasi dengan Big Book API.",
    tech: ["Flutter", "Dart", "BLoC", "REST API"],
    icon: BookOpen,
    href: "https://github.com/Dammar-Sanggalie/Mi_Libro",
  },
  {
    title: "School Management System",
    category: "Kontributor · Kolaborasi Tim",
    description:
      "Sistem manajemen sekolah berbasis web menggunakan Django 5, Tailwind CSS, dan HTMX untuk mempermudah administrasi akademik secara dinamis.",
    tech: ["Django 5", "Tailwind CSS", "HTMX", "Python"],
    icon: GraduationCap,
    href: "https://github.com/DinkyTrady/school-management",
  },
  {
    title: "Smart Flood Detection",
    category: "Kontributor · IoT & Web",
    description:
      "Sistem pemantauan ketinggian air real-time berbasis ESP32 dan sensor ultrasonik HC-SR04 yang terhubung melalui MQTT, backend Go, dan dashboard Next.js.",
    tech: ["ESP32", "MQTT", "Go", "Next.js"],
    icon: Waves,
    href: "https://github.com/Dammar-Sanggalie/smart-flood-system",
  },
  {
    title: "Unesa Marketplace",
    category: "Kontributor · Mini Hackathon",
    description:
      "Aplikasi marketplace kampus berbasis Flutter yang dibangun bersama tim untuk memudahkan jual beli di lingkungan mahasiswa.",
    tech: ["Flutter", "Dart", "Marketplace"],
    icon: ShoppingBag,
    href: "https://Dammar-Sanggalie.github.io/Unesa-Marketplace/",
  },
];

// 3× track for seamless infinite looping in both directions
const TOTAL = projects.length;
const loopedProjects = [...projects, ...projects, ...projects];

// Silky ease with an ultra-subtle organic settle (zero stiff bounce)
function easeSilkySettle(t: number): number {
  const c1 = 0.32;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

export function Projects() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  // Auto-scroll pauses when cursor hovers the card track OR user holds down a card
  const isHeldRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isInViewRef = useRef(false);
  const animRef = useRef<number>(0);
  const activeDomIdxRef = useRef(TOTAL + 1); // Middle copy, PintuPosyandu centered
  const targetDomIdxRef = useRef(TOTAL + 1); // Tracks rapid keyboard/click steps
  const [activeDomIdx, setActiveDomIdx] = useState(TOTAL + 1);
  const displayIndex = ((activeDomIdx % TOTAL) + TOTAL) % TOTAL;

  const getCenteredScrollLeft = useCallback((domIdx: number) => {
    const container = scrollerRef.current;
    const card = cardRefs.current[domIdx];
    if (!container || !card) return 0;
    return card.offsetLeft - container.clientWidth / 2 + card.clientWidth / 2;
  }, []);

  const updatePerspective = useCallback(() => {
    const container = scrollerRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;

    let closestIdx = TOTAL;
    let closestDist = Infinity;

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const dist = Math.abs(cardCenter - containerCenter);
      const norm = Math.min(dist / (rect.width * 1.45), 1.6);

      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }

      // Prominent center card, smooth flanking cards, smaller outer cards
      const scale = Math.max(0.78, 1.02 - norm * 0.14);
      const opacity = Math.max(0.42, 1 - norm * 0.35);

      el.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
    });

    if (closestIdx !== activeDomIdxRef.current) {
      activeDomIdxRef.current = closestIdx;
      setActiveDomIdx(closestIdx);
    }
  }, []);

  // Silently re-center scroll position into middle copy to keep loop infinite
  const wrapIfNeeded = useCallback(() => {
    const container = scrollerRef.current;
    if (!container) return;
    const idx = activeDomIdxRef.current;
    if (idx < TOTAL) {
      const nextIdx = idx + TOTAL;
      container.scrollLeft = getCenteredScrollLeft(nextIdx);
      activeDomIdxRef.current = nextIdx;
      targetDomIdxRef.current = nextIdx;
      setActiveDomIdx(nextIdx);
      updatePerspective();
    } else if (idx >= TOTAL * 2) {
      const nextIdx = idx - TOTAL;
      container.scrollLeft = getCenteredScrollLeft(nextIdx);
      activeDomIdxRef.current = nextIdx;
      targetDomIdxRef.current = nextIdx;
      setActiveDomIdx(nextIdx);
      updatePerspective();
    }
  }, [getCenteredScrollLeft, updatePerspective]);

  // Smooth custom scroll with ultra-gentle organic settle at arrival
  const smoothScrollTo = useCallback(
    (targetDomIdx: number, duration = 900) => {
      const container = scrollerRef.current;
      if (!container) return;
      if (animRef.current) cancelAnimationFrame(animRef.current);

      // Clamp target within the 3x track safely (wrap back to middle copy if needed)
      let resolvedIdx = targetDomIdx;
      if (resolvedIdx < 0) {
        const shifted = activeDomIdxRef.current + TOTAL;
        container.scrollLeft = getCenteredScrollLeft(shifted);
        activeDomIdxRef.current = shifted;
        resolvedIdx = targetDomIdx + TOTAL;
      } else if (resolvedIdx >= TOTAL * 3) {
        const shifted = activeDomIdxRef.current - TOTAL;
        container.scrollLeft = getCenteredScrollLeft(shifted);
        activeDomIdxRef.current = shifted;
        resolvedIdx = targetDomIdx - TOTAL;
      }

      targetDomIdxRef.current = resolvedIdx;

      const start = container.scrollLeft;
      const end = getCenteredScrollLeft(resolvedIdx);
      const delta = end - start;
      const startTime = performance.now();

      const step = (now: number) => {
        if (isHeldRef.current) {
          animRef.current = 0;
          return;
        }
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeSilkySettle(progress);
        container.scrollLeft = start + delta * eased;
        updatePerspective();

        if (progress < 1) {
          animRef.current = requestAnimationFrame(step);
        } else {
          animRef.current = 0;
          targetDomIdxRef.current = activeDomIdxRef.current;
          wrapIfNeeded();
        }
      };

      animRef.current = requestAnimationFrame(step);
    },
    [getCenteredScrollLeft, updatePerspective, wrapIfNeeded]
  );

  // Initial mount: center PintuPosyandu (middle copy, index 1) flanked by Classinfy & NotchVala
  useEffect(() => {
    const container = scrollerRef.current;
    if (!container) return;

    container.scrollLeft = getCenteredScrollLeft(TOTAL + 1);
    targetDomIdxRef.current = TOTAL + 1;
    const initRaf = requestAnimationFrame(() => updatePerspective());

    let rafId = 0;
    let wrapTimer: ReturnType<typeof setTimeout> | null = null;

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          updatePerspective();
          rafId = 0;
        });
      }
      if (!animRef.current) {
        if (wrapTimer) clearTimeout(wrapTimer);
        wrapTimer = setTimeout(() => {
          targetDomIdxRef.current = activeDomIdxRef.current;
          wrapIfNeeded();
        }, 160);
      }
    };

    const releaseHold = () => {
      isHeldRef.current = false;
    };

    const onResize = () => updatePerspective();

    // Track whether Featured Work is visible so arrow keys only drive it when in view
    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (!isInViewRef.current && !isHoveredRef.current) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector("[role='dialog']")) return;

      e.preventDefault();
      isHeldRef.current = false;
      const dir = e.key === "ArrowRight" ? 1 : -1;
      const baseIdx = animRef.current ? targetDomIdxRef.current : activeDomIdxRef.current;
      smoothScrollTo(baseIdx + dir, 820);
    };

    container.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointerup", releaseHold, { passive: true });
    window.addEventListener("pointercancel", releaseHold, { passive: true });
    window.addEventListener("touchend", releaseHold, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    // Gentle auto-scroll every 4.2s — pauses when hovered OR held
    const interval = setInterval(() => {
      if (isHeldRef.current || isHoveredRef.current || animRef.current) return;
      smoothScrollTo(activeDomIdxRef.current + 1, 1250);
    }, 4200);

    return () => {
      clearInterval(interval);
      observer.disconnect();
      cancelAnimationFrame(initRaf);
      if (rafId) cancelAnimationFrame(rafId);
      if (animRef.current) cancelAnimationFrame(animRef.current);
      if (wrapTimer) clearTimeout(wrapTimer);
      container.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerup", releaseHold);
      window.removeEventListener("pointercancel", releaseHold);
      window.removeEventListener("touchend", releaseHold);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [getCenteredScrollLeft, updatePerspective, wrapIfNeeded, smoothScrollTo]);

  const handleStep = (dir: -1 | 1) => {
    isHeldRef.current = false;
    const baseIdx = animRef.current ? targetDomIdxRef.current : activeDomIdxRef.current;
    smoothScrollTo(baseIdx + dir, 820);
  };

  const handleHoldStart = () => {
    isHeldRef.current = true;
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = 0;
    }
  };

  const handleTrackPointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch") {
      isHoveredRef.current = true;
    }
  };

  const handleTrackPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch") {
      isHoveredRef.current = false;
    }
  };

  const handleCardClickCapture = (e: React.MouseEvent<HTMLDivElement>, domIdx: number) => {
    if (domIdx !== activeDomIdxRef.current) {
      e.preventDefault();
      e.stopPropagation();
      isHeldRef.current = false;
      smoothScrollTo(domIdx, 880);
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-20 sm:py-24 lg:py-36 bg-[#fafafa] border-y border-gray-100 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Section Header + Controls */}
        <div className="mb-14 lg:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-px bg-gray-300" />
              <p className="text-[11px] font-semibold tracking-[0.3em] text-gray-400 uppercase">
                Selected Projects · Showcase
              </p>
            </motion.div>

            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-[-0.04em] text-black leading-[1.05]">
              Featured{" "}
              <span className="inline-block bg-accent text-white px-3 py-0.5 leading-[1.0]">
                Work.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-[0.18em] text-gray-400 mr-2">
              {String(displayIndex + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
            </span>
            <MagneticButton strength={0.22}>
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Proyek sebelumnya"
                className="w-11 h-11 rounded-full border border-black/15 bg-white flex items-center justify-center text-black hover:border-black hover:bg-black hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </MagneticButton>
            <MagneticButton strength={0.22}>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Proyek berikutnya"
                className="w-11 h-11 rounded-full border border-black/15 bg-white flex items-center justify-center text-black hover:border-black hover:bg-black hover:text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Infinite Perspective Showcase Track — pauses on hover or hold; click side card to center */}
      <div
        ref={scrollerRef}
        onPointerEnter={handleTrackPointerEnter}
        onPointerLeave={handleTrackPointerLeave}
        onPointerDown={handleHoldStart}
        onTouchStart={handleHoldStart}
        className="flex gap-4 md:gap-6 overflow-x-auto py-8 px-[10vw] md:px-[calc(50vw-200px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden select-none"
      >
        {loopedProjects.map((project, domIdx) => {
          const Icon = project.icon;
          const isCenter = domIdx === activeDomIdx;

          return (
            <div
              key={`${project.title}-${domIdx}`}
              ref={(el) => {
                cardRefs.current[domIdx] = el;
              }}
              onClickCapture={(e) => handleCardClickCapture(e, domIdx)}
              style={{ willChange: "transform, opacity" }}
              className="shrink-0 w-[86vw] sm:w-[360px] md:w-[390px]"
            >
              <MagneticButton
                strength={0.07}
                href={project.href ?? "/projects"}
                ariaLabel={
                  isCenter
                    ? `${project.title} — open project`
                    : `Tampilkan ${project.title} di tengah`
                }
                className="w-full h-full text-left"
              >
                {/* Only the top black bar lights up at center; left/right/bottom borders light up ONLY on hover */}
                <div
                  className={`group bg-white border border-gray-200 hover:border-black p-8 lg:p-10 h-full min-h-[395px] flex flex-col transition-[border-color,box-shadow] duration-500 cursor-pointer relative overflow-hidden w-full shimmer-hover ${
                    isCenter
                      ? "shadow-[0_30px_70px_-24px_rgba(0,0,0,0.18)]"
                      : "shadow-[0_12px_30px_-20px_rgba(0,0,0,0.08)]"
                  }`}
                >
                  {/* Top black accent line — active when centered OR hovered */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-[2px] bg-black transition-transform duration-700 origin-left ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isCenter ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />

                  {/* Arrow */}
                  <ArrowUpRight className="absolute top-8 right-8 w-5 h-5 text-gray-300 group-hover:text-black group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-500" />

                  {/* Real Logo or Matching Icon */}
                  {project.logo ? (
                    <div className="w-12 h-12 relative rounded-xl border border-black/[0.08] bg-white overflow-hidden mb-7 p-1.5 group-hover:border-black/25 transition-all duration-500">
                      <Image
                        src={project.logo}
                        alt={`Logo ${project.title}`}
                        fill
                        className="object-contain p-1"
                        draggable={false}
                      />
                    </div>
                  ) : Icon ? (
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 group-hover:bg-black group-hover:text-white transition-all duration-500 mb-7">
                      <Icon className="w-5 h-5" />
                    </div>
                  ) : null}

                  {/* Category */}
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-3">
                    {project.category}
                  </p>

                  {/* Title */}
                  <h3 className="text-2xl lg:text-[26px] font-semibold text-black tracking-tight mb-3.5 leading-tight group-hover:translate-x-1 transition-transform duration-500">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-500 leading-relaxed font-light mb-7 flex-grow group-hover:text-gray-700 transition-colors duration-500">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 pt-5 border-t border-gray-100 group-hover:border-gray-200 transition-colors duration-500">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-semibold tracking-[0.12em] uppercase text-gray-500 bg-gray-50 group-hover:bg-black group-hover:text-white px-2.5 py-1 transition-colors duration-500"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </MagneticButton>
            </div>
          );
        })}
      </div>

      {/* Footer link to full Projects page */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mt-10 flex items-center justify-between gap-4">
        <p className="text-xs text-gray-400">
          Berjalan otomatis · Arahkan kursor untuk menjeda · Klik kartu samping untuk memusatkan · Tombol ← →
        </p>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] uppercase text-black hover:opacity-70 transition-opacity"
        >
          <span>Lihat Semua</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
