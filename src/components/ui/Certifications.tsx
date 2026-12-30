"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Trophy, Users, ArrowUpRight } from "lucide-react";
import { TextReveal } from "./TextReveal";
import { EASE_OUT_EXPO } from "@/lib/animations";

const awards = [
  {
    title: "Juara 1 — Studi Independen UNESA",
    desc: "PintuPosyandu — Juara 1 Mini Proyek UnesaTechQuest (Platform Layanan Posyandu Digital)",
    meta: "Des 2026 · Kediri, Indonesia",
    link: "https://unesa.ac.id/mahasiswa-unesatechquest-kembangkan-puluhan-inovasi-berbasis-kebutuhan-masyarakat-desa/",
    linkLabel: "Liputan unesa.ac.id",
  },
  {
    title: "Juara 3 — Film Pendek Nasional",
    desc: "UNMUTE FEST, Angstrom Education Center Indonesia (ACEnesia)",
    meta: "Malang, Indonesia · Apr 2026",
  },
  {
    title: "Juara 2 — Lomba Video Edukasi Ilmiah",
    desc: "UNBI Scientific Fair V",
    meta: "Denpasar, Indonesia · Apr 2025",
  },
];

const organizations = [
  {
    title: "Tim Media Sosial Prodi S1 Teknik Informatika UNESA",
    desc: "Content Creator & Video Editor — Mendesain konten grafis serta memproduksi video dokumentasi, informasi akademik, dan materi promosi resmi program studi.",
    meta: "Magetan, Indonesia · Jan 2025 – Des 2025",
  },
  {
    title: "HMPTICS UNESA (Himpunan Mahasiswa Prodi Teknik Informatika)",
    desc: "Staff Divisi Kominfo — Memproduksi video after movie kegiatan himpunan, mendesain materi visual event himpunan, dan mengelola publikasi digital.",
    meta: "Magetan, Indonesia · Jan 2025 – Des 2025",
  },
  {
    title: "PKKMB Fakultas UNESA 5",
    desc: "Sie Pemandu — Memandu kelompok mahasiswa baru selama rangkaian orientasi kampus dan menjaga kelancaran koordinasi peserta.",
    meta: "Magetan, Indonesia · Agu 2025",
  },
];

interface ListItemProps {
  item: { title: string; desc: string; meta: string; link?: string; linkLabel?: string };
  index: number;
  delay: number;
}

function ListItem({ item, index, delay }: ListItemProps) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.6, delay: delay + index * 0.06, ease: EASE_OUT_EXPO }}
      className="group py-8 lg:py-10 border-b border-gray-200 last:border-b-0 hover:border-gray-400 transition-colors duration-500 relative"
    >
      {/* Hover accent */}
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-black scale-y-0 origin-top group-hover:scale-y-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />

      <div className="flex items-start gap-5 group-hover:pl-3 transition-all duration-500">
        <span className="text-[10px] font-mono text-gray-300 tracking-wider mt-2 shrink-0 group-hover:text-black transition-colors duration-500">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <p className="font-semibold text-black text-xl lg:text-2xl mb-2 tracking-tight">
            {item.title}
          </p>
          <p className="text-gray-500 text-sm lg:text-base mb-3 font-light leading-relaxed group-hover:text-gray-700 transition-colors duration-500">
            {item.desc}
          </p>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-gray-400 uppercase">
            {item.meta}
          </p>
          {item.link && item.linkLabel && (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-3 text-xs font-medium text-accent hover:underline"
            >
              <span>{item.linkLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.li>
  );
}

export function Certifications() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["3%", "-3%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <section
      ref={ref}
      className="py-20 sm:py-24 lg:py-36 px-6 md:px-12 lg:px-24 bg-white relative overflow-hidden"
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-20 lg:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-px bg-gray-300" />
            <p className="text-[11px] font-semibold tracking-[0.3em] text-gray-400 uppercase">
              Penghargaan & Organisasi
            </p>
          </motion.div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-[-0.04em] text-black leading-[0.95]">
            <TextReveal delay={0}>Honors &amp; Leadership.</TextReveal>
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Column A: Awards */}
          <motion.div style={{ y: y1 }}>
            <div className="flex items-center gap-4 mb-8 pb-5 border-b-2 border-black">
              <div className="w-10 h-10 flex items-center justify-center bg-black text-white">
                <Trophy className="w-5 h-5" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-semibold text-black tracking-tight">
                Penghargaan
              </h3>
            </div>
            <ul>
              {awards.map((item, idx) => (
                <ListItem key={idx} item={item} index={idx} delay={0} />
              ))}
            </ul>
          </motion.div>

          {/* Column B: Organizations & Committees */}
          <motion.div style={{ y: y2 }}>
            <div className="flex items-center gap-4 mb-8 pb-5 border-b-2 border-black">
              <div className="w-10 h-10 flex items-center justify-center bg-black text-white">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-semibold text-black tracking-tight">
                Organisasi &amp; Kepanitiaan
              </h3>
            </div>
            <ul>
              {organizations.map((item, idx) => (
                <ListItem key={idx} item={item} index={idx} delay={0.1} />
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
