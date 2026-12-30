"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TextReveal } from "./TextReveal";
import { EASE_OUT_EXPO } from "@/lib/animations";

const experiences: {
  role: string;
  company: string;
  location: string;
  period: string;
  link?: string;
  description: string;
  index: string;
}[] = [
  {
    company: "Yayasan Sagasitas Indonesia",
    role: "AI Trainer & Riset Komputasi",
    location: "Surabaya, Indonesia",
    period: "Sep 2026 – Sekarang",
    description:
      "Menjadi trainer pada program persiapan sertifikasi AWS Certified AI Practitioner (AIF-C01) dengan materi dasar Generative AI dan pemanfaatan layanan AI berbasis cloud. Membimbing mahasiswa berkebutuhan khusus di UNESA dalam membuat aplikasi web sederhana menggunakan AWS PartyRock.",
    index: "01",
  },
  {
    company: "Diginesa",
    role: "Desainer UI/UX",
    location: "Surabaya, Indonesia",
    period: "Des 2024 – Des 2025",
    description:
      "Merancang antarmuka dan tampilan visual website company profile Diginesa di Figma sesuai identitas serta kebutuhan komunikasi perusahaan. Menyusun alur navigasi halaman layanan agar struktur informasi lebih jelas dan mudah dipahami pengunjung.",
    index: "02",
  },
];

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.8], ["0%", "100%"]);

  return (
    <section
      id="experience"
      ref={ref}
      className="py-32 lg:py-40 px-6 md:px-12 lg:px-24 bg-white relative overflow-hidden"
    >
      {/* Subtle grid background */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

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
              Pengalaman Profesional
            </p>
          </motion.div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-[-0.04em] text-black leading-[1.05]">
            Work{" "}
            <span className="inline-block bg-accent text-white px-3 py-0.5 leading-[1.0]">
              Experience.
            </span>
          </h2>
        </div>

        {/* Experience Items with animated timeline */}
        <div className="pb-8 relative">
          {/* Animated vertical timeline line — desktop only */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-0 top-0 w-px bg-black hidden lg:block origin-top"
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              {/* Top border */}
              <div className="h-px w-full bg-gray-200 group-hover:bg-black transition-colors duration-700" />

              {/* Hover background */}
              <div className="absolute inset-0 -left-6 -right-6 lg:-left-12 lg:-right-12 bg-[#fafafa] scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none -z-10" />

              {/* Timeline dot — desktop */}
              <div className="absolute -left-[5px] top-14 md:top-20 lg:top-24 w-[10px] h-[10px] border-2 border-gray-300 bg-white rounded-full group-hover:border-black group-hover:bg-black group-hover:scale-125 transition-all duration-500 hidden lg:block z-10" />

              <div className="py-14 md:py-20 lg:py-24 relative z-10 lg:pl-10">
                <div className="flex flex-col lg:flex-row lg:items-start gap-10 lg:gap-20">
                  {/* Left column: Company first, Role below (consistent with CV) */}
                  <div className="lg:w-[38%] shrink-0">
                    <motion.span className="text-[11px] font-mono text-gray-300 tracking-wider block mb-5 group-hover:text-gray-500 transition-colors duration-500">
                      {exp.index}
                    </motion.span>

                    {exp.link ? (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-2xl md:text-3xl lg:text-4xl font-semibold text-black tracking-[-0.02em] mb-2 group-hover:translate-x-2 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group/link"
                      >
                        <span className="underline underline-offset-4 decoration-gray-300 group-hover/link:decoration-black">
                          {exp.company}
                        </span>
                        <ArrowUpRight className="w-5 h-5 opacity-60 group-hover/link:opacity-100" />
                      </a>
                    ) : (
                      <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-black tracking-[-0.02em] mb-2 group-hover:translate-x-2 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                        {exp.company}
                      </h3>
                    )}

                    <p className="text-lg md:text-xl font-medium text-gray-400 group-hover:text-gray-600 transition-colors duration-500 mb-6">
                      {exp.role}
                    </p>

                    <div className="inline-flex items-center px-4 py-1.5 w-max border border-gray-200 rounded-full text-[10px] font-semibold tracking-[0.2em] text-gray-400 uppercase group-hover:border-black group-hover:bg-black group-hover:text-white transition-all duration-500">
                      {exp.period} · {exp.location}
                    </div>
                  </div>

                  {/* Right column */}
                  <div className="lg:w-[62%]">
                    <p className="text-base lg:text-lg text-gray-500 leading-[1.8] font-light group-hover:text-gray-700 transition-colors duration-500 max-w-2xl">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          {/* Final border */}
          <div className="h-px w-full bg-gray-200" />
        </div>
      </div>
    </section>
  );
}
