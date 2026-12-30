"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Target, Shield, Layers } from "lucide-react";
import { TextReveal } from "./TextReveal";
import { EASE_OUT_EXPO } from "@/lib/animations";

const pillars = [
  {
    title: "Problem-First Build",
    description:
      "Membangun aplikasi dari kebutuhan nyata pengguna—mulai dari pencatatan posyandu, penjadwalan ruang kelas, hingga otomasi layanan akademik.",
    icon: Target,
    num: "01",
  },
  {
    title: "Structured Engineering",
    description:
      "Berkomitmen pada arsitektur modular yang rapi, koordinasi tim yang jelas, serta aplikasi yang siap dipakai hingga tahap rilis.",
    icon: Shield,
    num: "02",
  },
  {
    title: "Knowledge Sharing",
    description:
      "Aktif membimbing mahasiswa dan guru dalam literasi digital, desain materi ajar, serta pengenalan dasar layanan cloud dan Generative AI.",
    icon: Layers,
    num: "03",
  },
];

export function Ethos() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["15%", "-15%"]);

  return (
    <section
      id="ethos"
      ref={ref}
      className="py-32 lg:py-40 px-6 md:px-12 lg:px-24 bg-[#fafafa] border-y border-gray-100 overflow-hidden relative"
    >
      {/* Animated section divider line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: EASE_OUT_EXPO }}
        className="absolute top-0 left-[5%] right-[5%] h-px bg-gradient-to-r from-transparent via-black/10 to-transparent origin-left"
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 relative z-10">
        {/* Left — Text content */}
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-px bg-gray-300" />
            <p className="text-[11px] font-semibold tracking-[0.3em] text-gray-400 uppercase">
              Ethos & Philosophy
            </p>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="text-3xl md:text-4xl lg:text-5xl text-black font-semibold leading-[1.2] mb-10 tracking-[-0.03em]"
          >
            Committed to{" "}
            <span className="inline-block bg-accent text-white px-2.5 py-0.5 leading-[1.08]">
              practical products,
            </span>{" "}
            structured code, and continuous learning.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE_OUT_EXPO }}
            className="text-base lg:text-lg text-gray-500 leading-[1.8] max-w-xl font-light"
          >
            Saya berfokus membangun aplikasi web, merancang antarmuka yang bersih di Figma, serta mengotomasi alur kerja menggunakan n8n dan integrasi API. Di luar proyek teknis, saya aktif menjadi trainer dasar Generative AI di Yayasan Sagasitas Indonesia serta terlibat dalam pengabdian masyarakat dan publikasi ilmiah.
          </motion.p>
        </div>

        {/* Right — Pillar cards with 3D tilt hover */}
        <motion.div
          style={{ y }}
          className="flex flex-col justify-center gap-0"
        >
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{
                duration: 0.8,
                delay: index * 0.12,
                ease: EASE_OUT_EXPO,
              }}
              className="group flex items-start py-10 border-b border-gray-200 last:border-b-0 first:pt-0 transition-all duration-500 relative"
            >
              {/* Hover accent bar */}
              <div className="absolute left-0 top-10 bottom-0 w-[2px] bg-black scale-y-0 origin-top group-hover:scale-y-100 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />

              {/* Number indicator */}
              <div className="flex-shrink-0 mr-8 group-hover:ml-3 transition-all duration-500">
                <span className="text-[11px] font-mono text-gray-300 tracking-wider group-hover:text-black transition-colors duration-500">
                  {pillar.num}
                </span>
              </div>

              {/* Icon */}
              <div className="flex-shrink-0 mt-0.5 mr-6">
                <div className="w-12 h-12 flex items-center justify-center bg-white border border-gray-200 group-hover:border-black group-hover:bg-black group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-lg group-hover:shadow-black/10 group-hover:-translate-y-0.5">
                  <pillar.icon className="w-5 h-5 transition-transform duration-500 group-hover:scale-90" />
                </div>
              </div>

              {/* Text */}
              <div className="group-hover:translate-x-1 transition-transform duration-500">
                <h3 className="text-xl lg:text-2xl font-semibold text-black mb-2 tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-sm lg:text-base text-gray-500 leading-relaxed font-light group-hover:text-gray-700 transition-colors duration-500">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
