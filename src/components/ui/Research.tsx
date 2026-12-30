"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { BookOpen, Newspaper, Workflow, FileCheck2, ArrowUpRight } from "lucide-react";
import { TextReveal } from "./TextReveal";
import { EASE_OUT_EXPO } from "@/lib/animations";

const researches = [
  {
    type: "SINTA 4 Accredited Publication",
    role: "Penulis Bersama · Riset Sistem",
    title:
      "Event-Driven Conversational Workflow Architecture for Academic Service Automation Using n8n",
    description:
      "Arsitektur otomasi layanan akademik 4-lapis yang menyatukan chatbot WhatsApp (WAHA API), orkestrasi n8n, Supabase PostgreSQL & Vector Store, dan Google Gemini (RAG) untuk basis pengetahuan otomatis, layanan informasi 24/7, serta persetujuan dokumen 2 tahap (Admin–Kaprodi). Mencapai akurasi deteksi intent ~90% dan waktu respons rata-rata 2,1 detik pada 20 skenario uji.",
    meta: "DOI: 10.33005/ijconsist.v7i2.189",
    journal: "IJCONSIST · Vol. 7 No. 2 · Mar 2026",
    link: "https://ijconsist.org/index.php/ijconsist/article/view/189",
    icon: Workflow,
    featured: true,
    tags: ["n8n", "RAG & Gemini", "WAHA API", "Supabase"],
  },
  {
    type: "SINTA 5 Accredited Publication",
    role: "Penulis & Trainer",
    title:
      "Optimalisasi Akun Belajar Guru untuk Peningkatan Kreativitas dan Efektifitas Pembelajaran",
    description:
      "Melatih para guru di SMKS Islam Kanigoro memanfaatkan akun belajar.id dan Canva for Education hingga mampu menghasilkan materi ajar digital interaktif untuk pembelajaran kelas.",
    meta: "DOI: 10.53624/kontribusi.v6i1.808",
    journal: "Jurnal Kontribusi · Nov 2025",
    link: "https://doi.org/10.53624/kontribusi.v6i1.808",
    icon: BookOpen,
    tags: ["belajar.id", "Canva for Education", "SMKS Islam Kanigoro", "Literasi Digital"],
  },
  {
    type: "SINTA 5 Accredited Publication",
    role: "Penulis & Pengembang Web",
    title:
      "Peningkatan Promosi Desa Wisata Soco Melalui Digitalisasi Objek Wisata dan Edukasi Komunitas",
    description:
      "Membangun situs profil pariwisata wisatasocomagetan.com yang responsif dan terindeks Google Search, memproduksi video profil desa untuk YouTube bersama tim, serta melatih pengelola desa dalam publikasi media digital.",
    meta: "DOI: 10.53624/kontribusi.v6i1.747",
    journal: "Jurnal Kontribusi · Okt 2025",
    link: "https://doi.org/10.53624/kontribusi.v6i1.747",
    icon: Newspaper,
    tags: ["Desa Wisata Soco", "Web Development", "Video Profil", "Edukasi Digital"],
  },
];

export function Research() {
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      id="research"
      ref={ref}
      data-theme="dark"
      className="py-32 lg:py-40 px-6 md:px-12 lg:px-24 bg-[#0a0a0a] text-white overflow-hidden relative"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg-dark opacity-50 pointer-events-none" />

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
            <div className="w-8 h-px bg-white/30" />
            <p className="text-[11px] font-semibold tracking-[0.3em] text-white/40 uppercase">
              Publikasi Ilmiah & Pengabdian
            </p>
          </motion.div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-[-0.04em] text-white leading-[1.05]">
            Knowledge into{" "}
            <span className="inline-block bg-accent text-white px-3 py-0.5 leading-[1.0]">
              execution.
            </span>
          </h2>
        </div>

        {/* Research Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-white/[0.08] border border-white/[0.08]">
          {researches.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{
                duration: 0.8,
                delay: index * 0.08,
                ease: EASE_OUT_EXPO,
              }}
              className={`bg-[#0a0a0a] p-10 lg:p-14 hover:bg-white transition-all duration-700 flex flex-col h-full group relative cursor-pointer overflow-hidden ${
                item.featured ? "md:col-span-2" : ""
              }`}
            >
              {/* Corner accent */}
              <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-transparent group-hover:border-black/20 transition-colors duration-700" />

              {/* Arrow indicator */}
              <ArrowUpRight className="absolute top-10 right-10 w-7 h-7 text-white/10 group-hover:text-black group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-500 opacity-0 group-hover:opacity-100" />

              {/* Type & Role */}
              <div className="flex items-center gap-5 mb-10">
                <div className="p-3.5 bg-white/[0.04] group-hover:bg-black/[0.04] transition-colors duration-500 group-hover:shadow-sm">
                  <item.icon className="w-5 h-5 text-white/60 group-hover:text-black transition-colors duration-500" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 group-hover:text-black/40 transition-colors duration-500">
                      {item.type}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-white/70 group-hover:text-black transition-colors duration-500">
                    {item.role}
                  </p>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl lg:text-2xl font-semibold text-white group-hover:text-black mb-5 tracking-tight leading-snug transition-colors duration-500 group-hover:translate-x-1 transition-transform">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm lg:text-base text-white/40 group-hover:text-black/60 font-light leading-relaxed mb-8 flex-grow transition-colors duration-500">
                {item.description}
              </p>

              {/* Tags */}
              {item.tags && (
                <div className="flex flex-wrap gap-2 mb-8">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono tracking-wider text-white/40 group-hover:text-black/70 bg-white/[0.04] group-hover:bg-black/[0.05] border border-white/[0.08] group-hover:border-black/10 px-3 py-1 transition-colors duration-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Meta/DOI & Journal */}
              <div className="pt-5 border-t border-white/[0.08] group-hover:border-black/10 mt-auto transition-colors duration-500 relative z-20 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-mono tracking-wider text-white/40 group-hover:text-black/80 transition-colors duration-500 hover:!text-black hover:underline inline-flex items-center gap-1.5"
                >
                  <span>{item.meta}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100" />
                </a>
                <span className="text-[10px] font-mono tracking-wider text-white/30 group-hover:text-black/50 transition-colors duration-500">
                  {item.journal}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* HKI Compact Hairline Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 0.8, delay: 0.16, ease: EASE_OUT_EXPO }}
          className="border border-t-0 border-white/[0.08] bg-[#0a0a0a] p-8 lg:px-14 lg:py-9 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-5">
            <div className="p-3 bg-white/[0.04] shrink-0 mt-0.5">
              <FileCheck2 className="w-5 h-5 text-white/60" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-1.5">
                Hak Cipta (HKI) · LPPM UNESA · 2024
              </p>
              <h3 className="text-lg lg:text-xl font-semibold text-white tracking-tight">
                Gerbang Logika NOR, NAND, XOR, XNOR dan Contoh Kasusnya
              </h3>
              <p className="text-xs lg:text-sm text-white/40 font-light mt-1">
                Status: Diterima / Aktif · Terindeks SINTA · Karya tulis/modul pembelajaran sistem digital
              </p>
            </div>
          </div>

          <a
            href="/research"
            className="text-[10px] font-mono tracking-[0.18em] uppercase text-white/60 hover:text-white inline-flex items-center gap-1.5 shrink-0 transition-colors"
          >
            <span>Lihat Detail</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
