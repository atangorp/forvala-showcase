"use client";

import { motion } from "framer-motion";
import { CountUp } from "./CountUp";
import { EASE_OUT_EXPO } from "@/lib/animations";

const stats = [
  { value: 2, suffix: "+", label: "Years Experience" },
  { value: 3, suffix: "", label: "SINTA Publications" },
  { value: 11, suffix: "", label: "Selected Projects" },
];

export function Stats() {
  return (
    <section data-theme="dark" className="py-20 sm:py-24 lg:py-36 px-6 md:px-12 lg:px-24 bg-black text-white relative overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 grid-bg-dark opacity-60 pointer-events-none" />

      {/* Corner accents */}
      <div className="absolute top-8 left-8 w-12 h-12 border-l border-t border-white/[0.06]" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-r border-b border-white/[0.06]" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: EASE_OUT_EXPO }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-16 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: EASE_OUT_EXPO }}
              className={`flex flex-col items-center justify-center text-center group ${
                i !== 0 ? "pt-12 sm:pt-0" : ""
              }`}
            >
              <span className="text-6xl md:text-7xl lg:text-[7.5rem] font-extralight tracking-tighter leading-none inline-flex items-center mb-6 group-hover:tracking-[-0.08em] transition-all duration-700">
                <CountUp end={stat.value} suffix={stat.suffix} duration={2.5} />
              </span>
              <span className="text-[10px] md:text-xs font-semibold tracking-[0.3em] text-gray-500 uppercase group-hover:text-gray-300 transition-colors duration-500">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
