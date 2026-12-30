"use client";

import { motion } from "framer-motion";
import {
  SiNextdotjs, SiReact, SiTailwindcss,
  SiFlutter, SiLaravel, SiJavascript, SiTypescript, SiPhp, SiCplusplus, SiPython, SiDart,
  SiPytorch, SiOpencv, SiScikitlearn, SiGooglecolab, SiKaggle, SiN8N, SiSupabase, SiPostgresql, SiMysql, SiGit, SiDocker, SiFigma, SiNotion
} from "react-icons/si";
import { EASE_OUT_EXPO } from "@/lib/animations";
import { type IconType } from "react-icons";

interface Tool {
  name: string;
  icon: IconType;
}

const languagesAndFrameworks: Tool[] = [
  { name: "Python", icon: SiPython },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "C++", icon: SiCplusplus },
  { name: "PHP", icon: SiPhp },
  { name: "Dart", icon: SiDart },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "Flutter", icon: SiFlutter },
  { name: "Laravel", icon: SiLaravel },
  { name: "Tailwind CSS", icon: SiTailwindcss },
];

const aiAndSystems: Tool[] = [
  { name: "PyTorch", icon: SiPytorch },
  { name: "OpenCV", icon: SiOpencv },
  { name: "Scikit-Learn", icon: SiScikitlearn },
  { name: "Google Colab", icon: SiGooglecolab },
  { name: "Kaggle", icon: SiKaggle },
  { name: "n8n", icon: SiN8N },
  { name: "Supabase", icon: SiSupabase },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MySQL", icon: SiMysql },
  { name: "Git", icon: SiGit },
  { name: "Docker", icon: SiDocker },
  { name: "Figma", icon: SiFigma },
  { name: "Notion", icon: SiNotion },
];

const MarqueeRow = ({ items, reverse = false, speed = 50, label }: { items: Tool[], reverse?: boolean, speed?: number, label: string }) => {
  const duplicatedItems = [...items, ...items];

  return (
    <div className="w-full">
      {/* Category label */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? 20 : -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        className={`px-6 md:px-12 lg:px-24 mb-5 ${reverse ? "text-right" : "text-left"}`}
      >
        <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-gray-300">
          {label}
        </span>
      </motion.div>

      <div className="flex w-full overflow-hidden relative py-4">
        <div
          className={`flex whitespace-nowrap will-change-transform ${reverse ? 'animate-marquee-right' : 'animate-marquee-left'}`}
          style={{ animationDuration: `${speed}s` }}
        >
          {duplicatedItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.name}-${idx}`}
                className="icon-wrapper flex-shrink-0 flex flex-col items-center justify-center gap-3 w-[140px] md:w-[180px] group cursor-pointer relative"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white border border-gray-100 shadow-sm flex items-center justify-center rounded-xl group-hover:bg-black group-hover:border-black group-hover:shadow-xl group-hover:shadow-black/10 group-hover:-translate-y-1 transition-all duration-500 will-change-transform">
                  <Icon className="w-7 h-7 md:w-8 md:h-8 text-black/70 group-hover:text-white transition-colors duration-500" />
                </div>
                <span className="text-[9px] md:text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 group-hover:text-black transition-colors duration-500 text-center px-2">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export function TechStack() {
  return (
    <section className="py-24 md:py-32 w-full bg-white relative overflow-hidden border-t border-gray-100" id="toolkit">
      <style>{`
        @keyframes marqueeLeft {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        .animate-marquee-left {
          animation: marqueeLeft linear infinite;
        }
        .animate-marquee-right {
          animation: marqueeRight linear infinite;
        }

        .marquee-container-global {
          contain: content;
          transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .icon-wrapper {
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          opacity: 1;
        }

        .marquee-container-global:hover .icon-wrapper {
          opacity: 0.3;
          filter: grayscale(100%);
          transform: scale(0.98);
        }

        .marquee-container-global .icon-wrapper:hover {
          opacity: 1 !important;
          filter: grayscale(0%) !important;
          transform: scale(1.05) !important;
          z-index: 50;
        }
      `}</style>

      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-gray-300" />
            <span className="text-[11px] font-semibold tracking-[0.3em] text-gray-400 uppercase">
              Technical Stack
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-[-0.04em] text-black leading-[0.95]">
            Tools & <span className="text-gray-300">Technologies</span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee rows */}
      <div className="w-full flex flex-col gap-8 marquee-container-global relative py-6">
        {/* Fade overlays */}
        <div className="absolute inset-y-0 left-0 w-[8%] md:w-[12%] bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-[8%] md:w-[12%] bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <MarqueeRow items={languagesAndFrameworks} speed={55} label="Languages & Frameworks" />
        <MarqueeRow items={aiAndSystems} reverse speed={55} label="AI, Systems & Infrastructure" />
      </div>
    </section>
  );
}
