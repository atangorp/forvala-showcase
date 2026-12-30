"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Droplet, Flame, BookOpen, GraduationCap, Waves } from "lucide-react";
import { TextReveal } from "@/components/ui/TextReveal";
import { Footer } from "@/components/ui/Footer";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EASE_OUT_EXPO } from "@/lib/animations";

interface ProjectItem {
  id: string;
  title: string;
  role: string;
  period: string;
  location: string;
  badge?: string;
  description: string;
  tags: string[];
  logo?: string;
  fallbackIcon?: "droplet" | "flame" | "book" | "school" | "waves";
  preview: string | null;
  previewSubtitle?: string;
  previewMeta?: string;
  imagePosition: string;
  darkStage: boolean;
  actionLabel?: string;
  actionHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

const projects: ProjectItem[] = [
  {
    id: "pintuposyandu",
    title: "PintuPosyandu",
    role: "Project Manager",
    period: "Agu 2026 – Des 2026",
    location: "Surabaya & Kediri, Indonesia",
    badge: "Juara 1 UnesaTechQuest",
    description:
      "Platform digitalisasi layanan posyandu berbasis web yang meraih Juara 1 mini proyek UnesaTechQuest (Studi Independen UNESA × Yayasan Sagasitas Indonesia) dan diliput di unesa.ac.id. Mencakup pemantauan pertumbuhan balita, status gizi standar WHO, pelaporan digital, pengingat WhatsApp, serta identifikasi risiko gagal tumbuh berbasis AI (divalidasi bidan).",
    tags: ["Laravel", "MySQL", "Blade", "Tailwind CSS"],
    logo: "/images/logos/pintuposyandu.png",
    preview: "/images/previews/pintuposyandu.png",
    imagePosition: "object-center",
    darkStage: false,
    actionLabel: "Kunjungi Website",
    actionHref: "https://pintuposyandu.vercel.app/",
    secondaryLabel: "Liputan UNESA",
    secondaryHref:
      "https://unesa.ac.id/mahasiswa-unesatechquest-kembangkan-puluhan-inovasi-berbasis-kebutuhan-masyarakat-desa/",
  },
  {
    id: "classinfy",
    title: "Classinfy",
    role: "Scrum Master",
    period: "Feb 2026 – Mei 2026",
    location: "Surabaya, Indonesia",
    description:
      "Sistem manajemen peminjaman ruang kelas dengan fitur deteksi bentrok jadwal otomatis, penentuan prioritas peminjaman ruangan, dan sistem keamanan login bertingkat yang lulus pengujian pengguna.",
    tags: ["Node.js", "Express.js", "PostgreSQL", "JWT"],
    logo: "/images/logos/classinfy.svg",
    preview: "/images/previews/classinfy.png",
    imagePosition: "object-top",
    darkStage: false,
    actionLabel: "Kunjungi Website",
    actionHref: "https://classinfy.vercel.app/",
  },
  {
    id: "notchvala",
    title: "NotchVala",
    role: "Proyek Mandiri · Open Source",
    period: "Nov 2026",
    location: "Surabaya, Indonesia",
    badge: "macOS & Windows",
    description:
      "Aplikasi lirik lagu sebaris (notch-style) untuk macOS dan Windows yang menyinkronkan pemutaran Spotify serta YouTube secara real-time melalui LRCLIB, lengkap dengan Ghost Mode dan paket instalasi siap pakai.",
    tags: ["Electron", "Node.js", "JavaScript", "AppleScript"],
    logo: "/images/logos/notchvala.png",
    preview: null,
    previewSubtitle: "Dynamic Notch Lyrics",
    previewMeta: "Spotify · YouTube · LRCLIB",
    imagePosition: "object-center",
    darkStage: true,
    actionLabel: "Lihat di GitHub",
    actionHref: "https://github.com/atangorp/NotchVala-App",
  },
  {
    id: "dayapala",
    title: "Dayapala",
    role: "Web Prototype · AgriTech",
    period: "Nov 2026",
    location: "Surabaya, Indonesia",
    badge: "Live Prototype",
    description:
      "Platform ekosistem rantai pasok pangan yang menghubungkan petani, koperasi, dan vendor melalui dukungan AI Matching serta Alternative Credit Scoring.",
    tags: ["TypeScript", "Next.js", "AI Matching", "AgriTech"],
    preview: "/images/previews/dayapala.png",
    imagePosition: "object-top",
    darkStage: false,
    actionLabel: "Kunjungi Website",
    actionHref: "https://prototype-dayapala.vercel.app/",
  },
  {
    id: "acuratext",
    title: "AcuRatext",
    role: "Full-Stack Web & AI",
    period: "Okt 2026",
    location: "Surabaya, Indonesia",
    badge: "Live Web App",
    description:
      "Platform deteksi plagiarisme dan analisis teks berbasis AI melalui integrasi bot Telegram dengan fokus pada privasi dokumen pengguna.",
    tags: ["TypeScript", "Next.js", "Telegram Bot", "AI Analysis"],
    preview: "/images/previews/acuratext.png",
    imagePosition: "object-top",
    darkStage: false,
    actionLabel: "Kunjungi Website",
    actionHref: "https://acuratext.vercel.app/",
  },
  {
    id: "lifeline",
    title: "Lifeline",
    role: "Mobile App · Flutter & Firebase",
    period: "Nov 2026",
    location: "Surabaya, Indonesia",
    badge: "Mobile App",
    description:
      "Aplikasi komunitas donor darah dan permintaan darurat yang dilengkapi Smart Donor Readiness Score serta pelacakan kegiatan donor darah.",
    tags: ["Flutter", "Dart", "Firebase", "Mobile UI"],
    fallbackIcon: "droplet",
    preview: null,
    previewSubtitle: "Donor Darah & Darurat",
    previewMeta: "Flutter · Firebase · Readiness Score",
    imagePosition: "object-center",
    darkStage: true,
  },
  {
    id: "wildfire-bigdata",
    title: "Indonesia Wildfire Big Data Analytics",
    role: "Lead Data Engineer & Pipeline Architecture",
    period: "Nov 2026",
    location: "Surabaya, Indonesia",
    badge: "Big Data & XAI",
    description:
      "Analisis data satelit NASA FIRMS untuk pemantauan titik panas kebakaran hutan tropis di Indonesia serta pemodelan risiko sebaran asap menggunakan TreeSHAP (Explainable AI) dan DSERI.",
    tags: ["Python", "PySpark MLlib", "SHAP (XAI)", "Streamlit"],
    fallbackIcon: "flame",
    preview: null,
    previewSubtitle: "Hotspot & Smoke Risk Analytics",
    previewMeta: "NASA FIRMS · Apache Spark · TreeSHAP",
    imagePosition: "object-center",
    darkStage: true,
  },
  {
    id: "mi-libro",
    title: "Mi Libro",
    role: "Kontributor · Kolaborasi Tim",
    period: "Des 2025",
    location: "Surabaya, Indonesia",
    badge: "Mobile App · Team",
    description:
      "Aplikasi perpustakaan digital berbasis Flutter dengan arsitektur BLoC (Cubit) dan Repository Pattern yang terintegrasi dengan Big Book API untuk pencarian dan katalog buku.",
    tags: ["Flutter", "Dart", "BLoC (Cubit)", "REST API"],
    fallbackIcon: "book",
    preview: null,
    previewSubtitle: "Digital Library Mobile App",
    previewMeta: "Flutter · BLoC · Big Book API",
    imagePosition: "object-center",
    darkStage: true,
    actionLabel: "Lihat di GitHub",
    actionHref: "https://github.com/Dammar-Sanggalie/Mi_Libro",
  },
  {
    id: "school-management",
    title: "School Management System",
    role: "Kontributor · Kolaborasi Tim",
    period: "Des 2026",
    location: "Surabaya, Indonesia",
    badge: "Web App · Team",
    description:
      "Sistem manajemen sekolah berbasis web menggunakan Django 5, Tailwind CSS, dan HTMX untuk mempermudah administrasi akademik serta koordinasi data siswa dan guru secara dinamis.",
    tags: ["Django 5", "Tailwind CSS", "HTMX", "Python"],
    fallbackIcon: "school",
    preview: null,
    previewSubtitle: "Academic & Admin Platform",
    previewMeta: "Django 5 · Tailwind · HTMX",
    imagePosition: "object-center",
    darkStage: true,
    actionLabel: "Lihat di GitHub",
    actionHref: "https://github.com/DinkyTrady/school-management",
  },
  {
    id: "smart-flood-system",
    title: "Smart Flood Detection System",
    role: "Kontributor · Kolaborasi Tim",
    period: "Okt 2026",
    location: "Surabaya, Indonesia",
    badge: "IoT & Web · Team",
    description:
      "Sistem pemantauan ketinggian air secara real-time berbasis ESP32 dan sensor ultrasonik HC-SR04 yang terhubung melalui MQTT, backend Go, serta dashboard web Next.js.",
    tags: ["ESP32", "MQTT", "Go", "Next.js"],
    fallbackIcon: "waves",
    preview: null,
    previewSubtitle: "Real-Time Flood Monitoring",
    previewMeta: "ESP32 · MQTT · Go · Next.js",
    imagePosition: "object-center",
    darkStage: true,
    actionLabel: "Lihat di GitHub",
    actionHref: "https://github.com/Dammar-Sanggalie/smart-flood-system",
  },
  {
    id: "unesa-marketplace",
    title: "Unesa Marketplace",
    role: "Kontributor · Mini Hackathon",
    period: "Sep 2026",
    location: "Surabaya, Indonesia",
    badge: "Live Demo · Flutter",
    description:
      "Aplikasi marketplace kampus berbasis Flutter yang dibangun bersama tim dalam proyek Mini Hackathon untuk memudahkan jual beli di lingkungan mahasiswa.",
    tags: ["Flutter", "Dart", "Marketplace", "Mini Hackathon"],
    preview: "/images/previews/unesa-marketplace.png",
    imagePosition: "object-top",
    darkStage: false,
    actionLabel: "Kunjungi Demo",
    actionHref: "https://Dammar-Sanggalie.github.io/Unesa-Marketplace/",
  },
];

export default function ProjectsCatalog() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-black">
      <main id="main-content" className="pt-36 md:pt-44 pb-32 px-6 md:px-12 lg:px-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Centered Monumental Header */}
          <div className="text-center max-w-3xl mx-auto mb-24 md:mb-32">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.15, ease: EASE_OUT_EXPO }}
              className="text-[11px] font-semibold tracking-[0.35em] text-gray-400 uppercase mb-6"
            >
              Karya &amp; Produk Digital
            </motion.p>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.045em] text-black leading-[0.95] mb-6">
              <TextReveal delay={0.08} className="justify-center">Projects.</TextReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.25, ease: EASE_OUT_EXPO }}
              className="text-base md:text-lg text-gray-500 font-light leading-relaxed"
            >
              Pilihan aplikasi{" "}
              <span className="inline-block bg-accent text-white px-1.5 py-0.5 font-medium leading-none">
                web, mobile, desktop
              </span>
              , dan analitik data yang dibangun dari tahap perancangan hingga rilis.
            </motion.p>
          </div>

          {/* Alternating Visual Feature Spreads */}
          <div className="space-y-28 md:space-y-40">
            {projects.map((project, idx) => {
              const reversed = idx % 2 === 1;
              const stageContent = project.preview ? (
                <Image
                  src={project.preview}
                  alt={`Tampilan ${project.title}`}
                  fill
                  className={`object-cover ${project.imagePosition} transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center relative px-8 text-center">
                  {project.logo ? (
                    <div className="w-28 h-28 md:w-36 md:h-36 relative transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:-translate-y-1">
                      <Image
                        src={project.logo}
                        alt={`Logo ${project.title}`}
                        fill
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-20 h-20 rounded-2xl border border-white/15 bg-white/[0.04] flex items-center justify-center text-white transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                      {project.fallbackIcon === "droplet" ? (
                        <Droplet className="w-9 h-9" />
                      ) : project.fallbackIcon === "flame" ? (
                        <Flame className="w-9 h-9" />
                      ) : project.fallbackIcon === "book" ? (
                        <BookOpen className="w-9 h-9" />
                      ) : project.fallbackIcon === "waves" ? (
                        <Waves className="w-9 h-9" />
                      ) : (
                        <GraduationCap className="w-9 h-9" />
                      )}
                    </div>
                  )}
                  <p className="mt-5 text-white/85 text-sm tracking-[0.18em] uppercase font-medium">
                    {project.previewSubtitle}
                  </p>
                  <p className="mt-1.5 text-white/40 text-xs">
                    {project.previewMeta}
                  </p>
                </div>
              );

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 48 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-12%" }}
                  transition={{ duration: 1.3, delay: 0.08, ease: EASE_OUT_EXPO }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
                >
                  {/* Visual Stage — magnetic on every card */}
                  <div
                    className={`lg:col-span-7 ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <MagneticButton
                      strength={0.035}
                      href={project.actionHref}
                      ariaLabel={project.actionHref ? `Buka ${project.title}` : undefined}
                      className="w-full"
                    >
                      <div
                        className={`group relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.14)] border border-black/[0.06] hover:border-black/35 transition-colors duration-500 ${
                          project.darkStage ? "bg-[#0a0a0a]" : "bg-white"
                        }`}
                      >
                        {stageContent}
                        {project.badge && (
                          <span
                            className={`absolute top-5 left-5 px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.06em] backdrop-blur-md ${
                              project.darkStage
                                ? "bg-white/10 text-white border border-white/15"
                                : "bg-white/90 text-black border border-black/[0.08] shadow-sm"
                            }`}
                          >
                            {project.badge}
                          </span>
                        )}
                      </div>
                    </MagneticButton>
                  </div>

                  {/* Editorial Narrative */}
                  <div
                    className={`lg:col-span-5 ${
                      reversed ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:pl-4"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 mb-5">
                      {project.logo && (
                        <div className="w-11 h-11 relative rounded-xl bg-white border border-black/[0.08] shadow-xs overflow-hidden shrink-0">
                          <Image
                            src={project.logo}
                            alt={`Logo ${project.title}`}
                            fill
                            className="object-contain p-1.5"
                          />
                        </div>
                      )}
                      <span className="text-xs font-mono tracking-[0.2em] text-gray-400">
                        {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                      </span>
                    </div>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-black mb-3 leading-tight">
                      {project.title}
                    </h2>

                    <p className="text-sm text-gray-400 mb-6">
                      <span className="font-medium text-gray-800">{project.role}</span> · {project.period} · {project.location}
                    </p>

                    <p className="text-base text-gray-600 font-light leading-[1.8] mb-7">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-medium text-gray-600 bg-white border border-black/[0.06] rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.actionHref && project.actionLabel && (
                      <div className="flex flex-wrap items-center gap-3">
                        <MagneticButton
                          strength={0.2}
                          href={project.actionHref}
                          ariaLabel={project.actionLabel}
                        >
                          <div className="group/btn inline-flex items-center gap-2 px-6 py-3 bg-black text-white text-xs font-medium tracking-[0.12em] uppercase hover:bg-neutral-800 transition-colors">
                            <span>{project.actionLabel}</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </div>
                        </MagneticButton>

                        {project.secondaryHref && project.secondaryLabel && (
                          <MagneticButton
                            strength={0.2}
                            href={project.secondaryHref}
                            ariaLabel={project.secondaryLabel}
                          >
                            <div className="group/btn inline-flex items-center gap-2 px-5 py-3 border border-black/20 text-black text-xs font-medium tracking-[0.12em] uppercase hover:border-black transition-colors">
                              <span>{project.secondaryLabel}</span>
                              <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                            </div>
                          </MagneticButton>
                        )}
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
