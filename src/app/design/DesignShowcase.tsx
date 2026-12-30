"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sun, Moon, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { TextReveal } from "@/components/ui/TextReveal";
import { Footer } from "@/components/ui/Footer";
import { EASE_OUT_EXPO } from "@/lib/animations";

type Category = "all" | "brand" | "evolution" | "product";

interface DesignItem {
  id: string;
  title: string;
  category: Exclude<Category, "all">;
  year: string;
  client: string;
  kindLabel: string;
  image: string;
  darkImage?: string;
  defaultDark?: boolean;
  aspect?: "square" | "wide";
  description: string;
  details: string[];
  linkedHref?: string;
  linkedLabel?: string;
}

const evolutionSteps = [
  {
    era: "Era 01",
    year: "Awal",
    title: "Flame FV Monogram",
    image: "/images/logo_forvala.png",
    dark: false,
    note: "Inisial F dan V dalam bentuk api dinamis — personal, ekspresif, dan berani untuk identifikasi awal.",
  },
  {
    era: "Era 02",
    year: "Transisi",
    title: "Split-Star Draft",
    image: "/images/design/forvala-era-02.png",
    dark: false,
    note: "Konsep bintang terbelah horizontal pertama. Siluet ikonik, tetapi rasio 2.09:1 terlalu pipih dan ujungnya masih tumpul.",
  },
  {
    era: "Era 03 · Final",
    year: "2026",
    title: "R01 Razor Star",
    image: "/images/design/forvala-r01-light.png",
    dark: true,
    note: "Kurva Bézier disempurnakan dengan ujung lancip solid tanpa silang, lebih proporsional (1.65:1), dan dipasangkan tipografi Sora.",
  },
];

const designWorks: DesignItem[] = [
  {
    id: "forvala-system",
    title: "Forvala Flagship Identity",
    category: "brand",
    year: "2026",
    client: "Personal Brand",
    kindLabel: "Lockup & Sistem Brand",
    image: "/images/design/forvala-lockup-dark.png",
    darkImage: "/images/design/forvala-lockup-light.png",
    defaultDark: false,
    aspect: "wide",
    description:
      "Sistem identitas utama Forvala yang memadukan monogram bintang terbelah R01 dengan wordmark Sora Bold (Titlecase 'Forvala'). Dirancang tajam di layar retina, favicon 16px, hingga media cetak monokrom.",
    details: ["R01 Split-Star", "Sora Bold 700", "Monochrome + Cobalt"],
  },
  {
    id: "vala-star",
    title: "VALA-STAR Mascot",
    category: "brand",
    year: "2026",
    client: "Forvala Companion",
    kindLabel: "Karakter & Maskot Brand",
    image: "/images/design/vala-star-cobalt.png",
    darkImage: "/images/design/vala-star-light.png",
    defaultDark: false,
    aspect: "square",
    description:
      "Maskot pendamping yang diturunkan langsung dari geometri bintang 4 sudut Forvala. Sudutnya dibulatkan ramah tanpa hidung atau mulut agar tetap fleksibel untuk ikon, animasi pendek, dan interaksi kursor di website.",
    details: ["4-Point Star DNA", "Cobalt #1D4ED8", "Cursor Companion"],
  },
  {
    id: "forvala-avatars",
    title: "Social & App Icon System",
    category: "brand",
    year: "2026",
    client: "Personal Brand",
    kindLabel: "Avatar & App Icon",
    image: "/images/design/forvala-avatar-black.png",
    darkImage: "/images/design/forvala-avatar-cobalt.png",
    defaultDark: true,
    aspect: "square",
    description:
      "Varian avatar lingkaran dan squircle untuk Instagram, GitHub, serta tab browser (favicon.ico / apple-icon.png) dengan kontras tinggi pada mode terang maupun gelap.",
    details: ["1080×1080 IG Ready", "Light / Dark / Cobalt", "Favicon 16–512px"],
  },
  {
    id: "forvala-evolution-card",
    title: "Evolusi Logo R01",
    category: "evolution",
    year: "2024 – 2026",
    client: "Forvala",
    kindLabel: "Redesign Logomark",
    image: "/images/design/forvala-r01-dark.png",
    darkImage: "/images/design/forvala-r01-light.png",
    defaultDark: true,
    aspect: "wide",
    description:
      "Penyempurnaan presisi dari draf awal hingga menjadi R01 final: menghilangkan ujung tumpul seperti spidol serta memperbaiki persilangan kurva pada puncak atas dan bawah agar meruncing solid dan seimbang.",
    details: ["Single-Cubic Bézier", "180° Point Symmetry", "Solid Taper Tips"],
  },
  {
    id: "pintuposyandu-brand",
    title: "PintuPosyandu",
    category: "product",
    year: "2026",
    client: "UnesaTechQuest · Juara 1",
    kindLabel: "Logo Produk Web",
    image: "/images/logos/pintuposyandu.png",
    defaultDark: false,
    aspect: "square",
    description:
      "Identitas visual platform digitalisasi layanan posyandu yang meraih Juara 1 UnesaTechQuest. Mengutamakan kesan ramah, bersih, dan mudah dikenali oleh kader desa maupun orang tua.",
    details: ["Product Logo", "Health Tech", "Web Platform"],
    linkedHref: "/projects",
    linkedLabel: "Lihat di Projects",
  },
  {
    id: "notchvala-brand",
    title: "NotchVala",
    category: "product",
    year: "2026",
    client: "Open Source Utility",
    kindLabel: "App Icon macOS & Windows",
    image: "/images/logos/notchvala.png",
    darkImage: "/images/design/notchvala-dark.png",
    defaultDark: false,
    aspect: "square",
    description:
      "Ikon piringan hitam minimalis dengan label tengah Cobalt VALA-STAR bermata melengkung ramah untuk utilitas lirik real-time di macOS dan Windows.",
    details: ["Vinyl + VALA-STAR", "macOS & Windows", "App Icon"],
    linkedHref: "/projects",
    linkedLabel: "Lihat di Projects",
  },
  {
    id: "classinfy-brand",
    title: "Classinfy",
    category: "product",
    year: "2026",
    client: "Sistem Akademik",
    kindLabel: "Logomark SVG",
    image: "/images/logos/classinfy.svg",
    defaultDark: false,
    aspect: "square",
    description:
      "Mark vektor minimal untuk sistem manajemen peminjaman ruang kelas berbasis web dengan deteksi bentrok otomatis. Dibuat ringan dalam format SVG murni.",
    details: ["Pure SVG", "Minimal Mark", "Campus System"],
    linkedHref: "/projects",
    linkedLabel: "Lihat di Projects",
  },
];

const filters: Array<{ key: Category; label: string }> = [
  { key: "all", label: "All" },
  { key: "brand", label: "Brand Identity" },
  { key: "evolution", label: "Evolution" },
  { key: "product", label: "Product Logos" },
];

export default function DesignShowcase() {
  const [active, setActive] = useState<Category>("all");
  const [selected, setSelected] = useState<DesignItem | null>(null);
  const [modalDark, setModalDark] = useState(false);

  const visibleWorks =
    active === "all"
      ? designWorks
      : designWorks.filter((w) => w.category === active);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <div className="min-h-screen bg-[#fafafa] text-black">
      <main
        id="main-content"
        className="pt-36 md:pt-44 pb-32 px-6 md:px-12 lg:px-24 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20 md:mb-24">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.05, ease: EASE_OUT_EXPO }}
              className="text-[11px] font-semibold tracking-[0.35em] text-gray-400 uppercase mb-6"
            >
              Identitas Visual, Logo &amp; Sistem Brand
            </motion.p>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.045em] text-black leading-[0.95] mb-6">
              <TextReveal delay={0.08} className="justify-center">
                Design.
              </TextReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.15, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="text-base md:text-lg text-gray-500 font-light leading-relaxed"
            >
              Kumpulan{" "}
              <span className="inline-block bg-accent text-white px-1.5 py-0.5 font-medium leading-none">
                branding, logo produk
              </span>
              , dan eksplorasi visual — terpisah dari halaman rekayasa perangkat lunak di{" "}
              <Link
                href="/projects"
                className="underline underline-offset-4 text-black hover:text-accent transition-colors"
              >
                Projects
              </Link>
              .
            </motion.p>
          </div>

          {/* Forvala Brand Evolution Strip */}
          <motion.section
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.3, ease: EASE_OUT_EXPO }}
            className="mb-20 md:mb-28 border border-black/[0.08] bg-white"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-6 md:px-10 py-6 border-b border-black/[0.06]">
              <div>
                <p className="text-[10px] font-mono tracking-[0.25em] uppercase text-gray-400 mb-2">
                  Studi Kasus Utama
                </p>
                <h2 className="text-2xl md:text-3xl font-bold tracking-[-0.03em]">
                  Evolusi Identitas Forvala
                </h2>
              </div>
              <p className="text-[11px] font-mono tracking-[0.18em] uppercase text-gray-400">
                2024 → 2026 · 3 Era
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/[0.06]">
              {evolutionSteps.map((step) => (
                <div key={step.era} className="flex flex-col">
                  <div
                    className={`h-56 md:h-64 flex items-center justify-center p-10 relative ${
                      step.dark ? "bg-[#0a0a0a]" : "bg-[#fafafa]"
                    }`}
                  >
                    <div className="relative w-full h-full max-w-[180px] max-h-[120px]">
                      <Image
                        src={step.image}
                        alt={`${step.era} — ${step.title}`}
                        fill
                        sizes="180px"
                        className="object-contain"
                      />
                    </div>
                    <span
                      className={`absolute top-4 left-5 text-[9.5px] font-mono tracking-[0.2em] uppercase ${
                        step.dark ? "text-white/45" : "text-black/40"
                      }`}
                    >
                      {step.era}
                    </span>
                    <span
                      className={`absolute top-4 right-5 text-[9.5px] font-mono tracking-[0.2em] ${
                        step.dark ? "text-white/45" : "text-black/40"
                      }`}
                    >
                      {step.year}
                    </span>
                  </div>
                  <div className="p-6 md:p-7">
                    <h3 className="text-lg font-bold tracking-[-0.02em] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-500 font-light leading-relaxed">
                      {step.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.08] pb-5 mb-12">
            <div className="flex flex-wrap items-center gap-2">
              {filters.map((f) => {
                const isActive = active === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setActive(f.key)}
                    className={`px-4 py-2 text-[10px] font-mono font-medium tracking-[0.22em] uppercase transition-colors border ${
                      isActive
                        ? "bg-black text-white border-black"
                        : "bg-white text-neutral-500 border-black/[0.08] hover:text-black hover:border-black/25"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
            <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-gray-400">
              {visibleWorks.length} Karya
            </span>
          </div>

          {/* Curated Editorial Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleWorks.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                className="group border border-black/[0.08] bg-white flex flex-col overflow-hidden hover:border-black/25 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => {
                    setModalDark(Boolean(item.defaultDark));
                    setSelected(item);
                  }}
                  className={`relative w-full h-64 overflow-hidden flex items-center justify-center p-10 cursor-zoom-in ${
                    item.defaultDark ? "bg-[#0a0a0a]" : "bg-[#f5f5f6]"
                  }`}
                  aria-label={`Perbesar ${item.title}`}
                >
                  <div
                    className={`relative w-full h-full ${
                      item.aspect === "wide" ? "max-w-[280px]" : "max-w-[160px]"
                    } transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]`}
                  >
                    <Image
                      src={
                        item.defaultDark && item.darkImage
                          ? item.darkImage
                          : item.image
                      }
                      alt={item.title}
                      fill
                      sizes="280px"
                      className="object-contain"
                    />
                  </div>
                  <span
                    className={`absolute top-4 left-4 text-[9px] font-mono tracking-[0.18em] uppercase px-2 py-1 border ${
                      item.defaultDark
                        ? "border-white/15 text-white/60"
                        : "border-black/[0.08] text-black/50 bg-white/70"
                    }`}
                  >
                    {item.kindLabel}
                  </span>
                </button>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono tracking-[0.18em] uppercase text-gray-400 mb-2">
                      <span>{item.client}</span>
                      <span>{item.year}</span>
                    </div>
                    <h3 className="text-xl font-bold tracking-[-0.025em] text-black mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 font-light leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-black/[0.06]">
                    <div className="flex flex-wrap gap-1.5">
                      {item.details.slice(0, 2).map((d) => (
                        <span
                          key={d}
                          className="text-[9.5px] font-mono tracking-[0.1em] uppercase text-neutral-500 bg-neutral-100 px-2 py-1"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                    {item.linkedHref ? (
                      <Link
                        href={item.linkedHref}
                        className="inline-flex items-center gap-1 text-[10px] font-mono tracking-[0.16em] uppercase text-black hover:text-accent transition-colors shrink-0"
                      >
                        {item.linkedLabel}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                    setModalDark(Boolean(item.defaultDark));
                    setSelected(item);
                  }}
                        className="text-[10px] font-mono tracking-[0.16em] uppercase text-black hover:text-accent transition-colors shrink-0"
                      >
                        Detail
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Note on Upcoming Banner & Social Archive */}
          <div className="mt-16 border border-dashed border-black/15 bg-white/70 px-6 md:px-10 py-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-gray-400 mb-1.5">
                Arsip Visual Berikutnya
              </p>
              <p className="text-sm text-gray-600 font-light">
                Koleksi banner, iklan kampanye, dan desain feeds sosial pilihan akan ditambahkan bertahap ke halaman ini.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-[10.5px] font-mono font-semibold tracking-[0.2em] uppercase text-black hover:text-accent transition-colors shrink-0"
            >
              Lihat Projects Software
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-white border border-black/15 overflow-hidden shadow-2xl"
            >
              <div
                className={`relative h-80 md:h-[420px] flex items-center justify-center p-12 md:p-16 transition-colors duration-300 ${
                  modalDark ? "bg-[#0a0a0a]" : "bg-[#f5f5f6]"
                }`}
              >
                <div
                  className={`relative w-full h-full ${
                    selected.aspect === "wide" ? "max-w-[460px]" : "max-w-[260px]"
                  }`}
                >
                  <Image
                    src={
                      modalDark && selected.darkImage
                        ? selected.darkImage
                        : selected.image
                    }
                    alt={selected.title}
                    fill
                    sizes="460px"
                    className="object-contain"
                  />
                </div>

                {selected.darkImage && (
                  <button
                    type="button"
                    onClick={() => setModalDark((d) => !d)}
                    className={`absolute bottom-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 text-[10px] font-mono tracking-[0.16em] uppercase border transition-colors ${
                      modalDark
                        ? "border-white/20 text-white hover:bg-white/10"
                        : "border-black/15 text-black bg-white hover:bg-neutral-100"
                    }`}
                  >
                    {modalDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                    {modalDark ? "Light" : "Dark"}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Tutup preview"
                  className={`absolute top-4 right-4 p-2 border transition-colors ${
                    modalDark
                      ? "border-white/20 text-white hover:bg-white/10"
                      : "border-black/15 text-black bg-white hover:bg-neutral-100"
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono tracking-[0.2em] uppercase text-gray-400 mb-2">
                  <span>{selected.client} · {selected.kindLabel}</span>
                  <span>{selected.year}</span>
                </div>
                <h3 className="text-2xl font-bold tracking-[-0.03em] mb-3">
                  {selected.title}
                </h3>
                <p className="text-sm md:text-base text-gray-600 font-light leading-relaxed mb-5">
                  {selected.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {selected.details.map((d) => (
                    <span
                      key={d}
                      className="text-[10px] font-mono tracking-[0.14em] uppercase bg-neutral-100 text-neutral-700 px-2.5 py-1"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
