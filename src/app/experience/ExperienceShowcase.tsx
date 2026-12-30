"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Trophy, Users, Briefcase, Newspaper, GraduationCap, ArrowUpRight } from "lucide-react";
import { TextReveal } from "@/components/ui/TextReveal";
import { Footer } from "@/components/ui/Footer";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EASE_OUT_EXPO } from "@/lib/animations";

const experiences = [
  {
    company: "Yayasan Sagasitas Indonesia",
    role: "AI Trainer & Riset Komputasi",
    period: "Sep 2026 – Sekarang",
    location: "Surabaya, Indonesia",
    logo: "/images/logos/sagasitas.png",
    summary: (
      <>
        Menjadi trainer pada program persiapan sertifikasi{" "}
        <span className="inline-block bg-accent text-white px-1.5 py-0.5 font-normal leading-tight">
          AWS Certified AI Practitioner (AIF-C01)
        </span>{" "}
        dengan materi dasar Generative AI dan pemanfaatan layanan AI berbasis cloud.
      </>
    ),
    highlights: [
      "Membimbing mahasiswa berkebutuhan khusus di UNESA membuat aplikasi web sederhana dengan AWS PartyRock.",
      "Menyusun panduan pelatihan praktis untuk pengenalan konsep Generative AI dan riset komputasi.",
    ],
    tags: ["AWS AIF-C01", "Generative AI", "AWS PartyRock"],
  },
  {
    company: "Diginesa",
    role: "Desainer UI/UX",
    period: "Des 2024 – Des 2025",
    location: "Surabaya, Indonesia",
    logo: "/images/logos/diginesa.png",
    summary: (
      <>
        Merancang antarmuka dan tampilan visual website{" "}
        <span className="inline-block bg-accent text-white px-1.5 py-0.5 font-normal leading-tight">
          company profile
        </span>{" "}
        Diginesa di Figma sesuai identitas serta kebutuhan komunikasi perusahaan.
      </>
    ),
    highlights: [
      "Menyusun alur navigasi halaman layanan agar struktur informasi lebih jelas dan mudah dipahami pengunjung.",
      "Membangun komponen visual yang rapi dan konsisten untuk mendukung pengembangan antarmuka web.",
    ],
    tags: ["UI/UX Design", "Figma", "Company Profile"],
  },
];

const organizations = [
  {
    org: "Tim Media Sosial Prodi S1 Teknik Informatika UNESA",
    role: "Content Creator & Video Editor",
    period: "Jan 2025 – Des 2025",
    location: "Magetan, Indonesia",
    desc: "Mendesain konten grafis serta memproduksi video dokumentasi, informasi akademik, dan materi promosi resmi program studi untuk media sosial.",
  },
  {
    org: "HMPTICS UNESA",
    role: "Staff Divisi Kominfo",
    period: "Jan 2025 – Des 2025",
    location: "Magetan, Indonesia",
    desc: "Memproduksi video after movie kegiatan himpunan, mendesain materi visual untuk berbagai event himpunan, serta mengelola publikasi digital organisasi.",
  },
  {
    org: "PKKMB Fakultas UNESA 5",
    role: "Sie Pemandu",
    period: "Agu 2025",
    location: "Magetan, Indonesia",
    desc: "Memandu kelompok mahasiswa baru selama rangkaian orientasi kampus dan menjaga kelancaran koordinasi peserta di setiap sesi kegiatan.",
  },
];

const awards = [
  {
    index: "01",
    title: "Juara 1 — Studi Independen UNESA",
    detail: "Proyek PintuPosyandu · Juara 1 Mini Proyek UnesaTechQuest",
    meta: "Des 2026 · Kediri",
    link: "https://unesa.ac.id/mahasiswa-unesatechquest-kembangkan-puluhan-inovasi-berbasis-kebutuhan-masyarakat-desa/",
    linkLabel: "Liputan unesa.ac.id",
  },
  {
    index: "02",
    title: "Juara 3 — Film Pendek Nasional",
    detail: "UNMUTE FEST, Angstrom Education Center Indonesia (ACEnesia)",
    meta: "Apr 2026 · Malang",
  },
  {
    index: "03",
    title: "Juara 2 — Lomba Video Edukasi Ilmiah",
    detail: "UNBI Scientific Fair V",
    meta: "Apr 2025 · Denpasar",
  },
];

const pressFeatures = [
  {
    source: "unesa.ac.id · Humas UNESA",
    date: "17 Des 2026",
    location: "Desa Jarak, Kediri",
    title:
      "Mahasiswa UnesaTechQuest Kembangkan Puluhan Inovasi Berbasis Kebutuhan Masyarakat Desa",
    summary:
      "Artikel resmi Universitas Negeri Surabaya yang menyoroti 22 karya inovasi dari 315 mahasiswa UnesaTechQuest (kolaborasi UNESA × Yayasan Sagasitas Indonesia), termasuk PintuPosyandu karya Fathan Orvala dan tim yang meraih Juara 1 mini proyek dengan fitur pemantauan pertumbuhan balita, status gizi standar WHO, pelaporan digital, pengingat WhatsApp, dan identifikasi risiko gagal tumbuh berbasis AI.",
    href: "https://unesa.ac.id/mahasiswa-unesatechquest-kembangkan-puluhan-inovasi-berbasis-kebutuhan-masyarakat-desa/",
    ctaLabel: "Baca Berita di unesa.ac.id",
    tags: ["PintuPosyandu", "UnesaTechQuest", "Juara 1", "Liputan Resmi"],
  },
];

export default function ExperienceShowcase() {
  return (
    <div className="min-h-screen bg-white text-black">
      <main id="main-content" className="pt-36 md:pt-44 pb-32 px-6 md:px-12 lg:px-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-35 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Centered Monumental Header */}
          <div className="text-center max-w-3xl mx-auto mb-24 md:mb-28">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.15, ease: EASE_OUT_EXPO }}
              className="text-[11px] font-semibold tracking-[0.35em] text-gray-400 uppercase mb-6"
            >
              Karier, Organisasi &amp; Prestasi
            </motion.p>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.045em] text-black leading-[0.95] mb-6">
              <TextReveal delay={0.08} className="justify-center">Experience.</TextReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.25, ease: EASE_OUT_EXPO }}
              className="text-base md:text-lg text-gray-500 font-light leading-relaxed"
            >
              Jejak{" "}
              <span className="inline-block bg-accent text-white px-1.5 py-0.5 font-medium leading-none">
                pengalaman profesional
              </span>
              , kontribusi aktif di{" "}
              <span className="inline-block bg-accent text-white px-1.5 py-0.5 font-medium leading-none">
                organisasi kampus
              </span>
              , dan capaian kompetisi yang membentuk cara saya membangun solusi.
            </motion.p>
          </div>

          {/* 1. Balanced 2-Column Professional Experience Panels */}
          <section className="mb-28 md:mb-36">
            <div className="flex items-center gap-3 mb-10 pb-4 border-b border-black/[0.08]">
              <Briefcase className="w-4 h-4 text-black" />
              <h2 className="text-xs font-semibold tracking-[0.28em] uppercase text-black">
                Pengalaman Profesional
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
              {experiences.map((exp, idx) => (
                <motion.article
                  key={exp.company}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 1.2, delay: idx * 0.16, ease: EASE_OUT_EXPO }}
                  className="h-full"
                >
                  <MagneticButton strength={0.04} className="w-full h-full">
                    <div className="group flex flex-col w-full h-full rounded-2xl overflow-hidden border border-black/[0.08] bg-white hover:border-black/40 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.12)] transition-all duration-700">
                      {/* Balanced visual logo band */}
                      <div className="h-44 sm:h-48 bg-[#fafafa] border-b border-black/[0.06] flex items-center justify-center px-10 relative">
                        <div className="relative h-20 w-56 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                          <Image
                            src={exp.logo}
                            alt={`Logo ${exp.company}`}
                            fill
                            className="object-contain"
                          />
                        </div>
                        <span className="absolute top-5 right-5 text-[11px] font-medium text-gray-400">
                          0{idx + 1}
                        </span>
                      </div>

                      {/* Balanced content body */}
                      <div className="p-8 lg:p-10 flex flex-col flex-grow">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400 uppercase tracking-[0.12em] mb-4">
                          <span className="font-semibold text-gray-700">{exp.period}</span>
                          <span>{exp.location}</span>
                        </div>

                        <h3 className="text-2xl lg:text-3xl font-semibold tracking-[-0.025em] text-black mb-1">
                          {exp.company}
                        </h3>
                        <p className="text-base text-gray-400 font-medium mb-6">
                          {exp.role}
                        </p>

                        <p className="text-sm lg:text-[15px] text-gray-600 font-light leading-[1.8] mb-5">
                          {exp.summary}
                        </p>

                        <ul className="space-y-2.5 mb-7 flex-grow">
                          {exp.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2.5 text-sm text-gray-500 font-light leading-relaxed"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-black/30 mt-2 shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-2 pt-5 border-t border-black/[0.06]">
                          {exp.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 text-xs font-medium text-gray-600 bg-[#f6f6f6] rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </MagneticButton>
                </motion.article>
              ))}
            </div>
          </section>

          {/* 1.5 Education — Clean Single Editorial Row */}
          <section className="mb-28 md:mb-36">
            <div className="flex items-center gap-3 mb-10 pb-4 border-b border-black/[0.08]">
              <GraduationCap className="w-4 h-4 text-black" />
              <h2 className="text-xs font-semibold tracking-[0.28em] uppercase text-black">
                Pendidikan
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.15, ease: EASE_OUT_EXPO }}
              className="py-6 md:py-8 border-b border-black/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <h3 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-black">
                  Universitas Negeri Surabaya (UNESA)
                </h3>
                <p className="text-sm md:text-base text-gray-500 font-light mt-1.5">
                  S1 Teknik Informatika ·{" "}
                  <span className="font-medium text-black">IPK 3,95 / 4,00</span>
                </p>
              </div>
              <span className="text-xs font-medium tracking-[0.15em] uppercase text-gray-400 md:text-right shrink-0">
                Agu 2024 – Sekarang · Surabaya
              </span>
            </motion.div>
          </section>

          {/* 2. Organizations & Committees — Clean 3-Column Editorial Strip */}
          <section className="mb-28 md:mb-36">
            <div className="flex items-center gap-3 mb-10 pb-4 border-b border-black/[0.08]">
              <Users className="w-4 h-4 text-black" />
              <h2 className="text-xs font-semibold tracking-[0.28em] uppercase text-black">
                Organisasi &amp; Kepanitiaan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/[0.08] border-y border-black/[0.08]">
              {organizations.map((item, idx) => (
                <motion.div
                  key={item.org}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 1.15, delay: idx * 0.14, ease: EASE_OUT_EXPO }}
                  className="py-10 md:py-12 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col"
                >
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-gray-400 mb-4">
                    {item.period} · {item.location}
                  </p>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-black mb-1.5 leading-snug">
                    {item.org}
                  </h3>
                  <p className="text-sm font-medium text-gray-500 mb-4">
                    {item.role}
                  </p>
                  <p className="text-sm text-gray-600 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* 3. Honors & Awards — Full-width Clean Editorial Rows */}
          <section className="mb-28 md:mb-36">
            <div className="flex items-center gap-3 mb-10 pb-4 border-b border-black/[0.08]">
              <Trophy className="w-4 h-4 text-black" />
              <h2 className="text-xs font-semibold tracking-[0.28em] uppercase text-black">
                Penghargaan
              </h2>
            </div>

            <div className="divide-y divide-black/[0.08] border-b border-black/[0.08]">
              {awards.map((award, idx) => (
                <motion.div
                  key={award.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 1.15, delay: idx * 0.14, ease: EASE_OUT_EXPO }}
                  className="group py-8 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:pl-3 transition-all duration-500"
                >
                  <div className="flex items-baseline gap-6">
                    <span className="text-xs font-mono text-gray-300 group-hover:text-black transition-colors">
                      {award.index}
                    </span>
                    <div>
                      <h3 className="text-xl md:text-2xl font-semibold tracking-[-0.02em] text-black">
                        {idx === 0 ? (
                          <>
                            <span className="inline-block bg-accent text-white px-2 py-0.5 leading-tight mr-1.5">
                              Juara 1
                            </span>
                            Studi Independen UNESA
                          </>
                        ) : (
                          award.title
                        )}
                      </h3>
                      <p className="text-sm text-gray-500 font-light mt-1">
                        {award.detail}
                      </p>
                      {award.link && award.linkLabel && (
                        <a
                          href={award.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 mt-2.5 text-xs font-medium text-accent hover:underline"
                        >
                          <span>{award.linkLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                  <span className="text-xs font-medium tracking-[0.15em] uppercase text-gray-400 md:text-right shrink-0 pl-10 md:pl-0">
                    {award.meta}
                  </span>
                </motion.div>
              ))}
            </div>
          </section>

          {/* 4. Press & Media Coverage */}
          <section>
            <div className="flex items-center gap-3 mb-10 pb-4 border-b border-black/[0.08]">
              <Newspaper className="w-4 h-4 text-black" />
              <h2 className="text-xs font-semibold tracking-[0.28em] uppercase text-black">
                Liputan Media
              </h2>
            </div>

            <div className="divide-y divide-black/[0.08] border-b border-black/[0.08]">
              {pressFeatures.map((item, idx) => (
                <motion.article
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 1.15, delay: idx * 0.14, ease: EASE_OUT_EXPO }}
                  className="group py-8 md:py-12"
                >
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-[0.18em] uppercase text-gray-400 mb-4">
                    <span className="text-black font-semibold">{item.source}</span>
                    <span>·</span>
                    <span>{item.date}</span>
                    <span>·</span>
                    <span>{item.location}</span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-semibold tracking-[-0.025em] text-black leading-snug mb-4 max-w-4xl">
                    {item.title}
                  </h3>

                  <p className="text-sm md:text-[15px] text-gray-600 font-light leading-[1.85] mb-6 max-w-3xl">
                    {item.summary}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-6">
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-medium text-gray-600 bg-[#f6f6f6] border border-black/[0.06]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <MagneticButton
                      strength={0.2}
                      href={item.href}
                      ariaLabel={item.ctaLabel}
                    >
                      <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-black text-white text-xs font-medium tracking-[0.12em] uppercase hover:bg-neutral-800 transition-colors">
                        <span>{item.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </MagneticButton>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
