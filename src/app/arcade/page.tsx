import type { Metadata } from "next";
import { DinoGame } from "@/components/arcade/DinoGame";
import Link from "next/link";
import { ArrowLeft, Play, Cpu, Activity } from "lucide-react";

export const metadata: Metadata = {
  title: "Dino Runner · Swiss Brutalist Arcade",
  description:
    "Interactive offline T-Rex jumping runner built with native Canvas 2D and programmatic acoustic Web Audio synthesis.",
  alternates: { canonical: "/arcade" },
  robots: { index: false, follow: true },
};

export default function ArcadePage() {
  return (
    <div id="main-content" role="main" className="min-h-screen bg-black text-white pt-28 pb-24 px-4 sm:px-6 md:px-12 flex flex-col items-center justify-center relative overflow-hidden font-mono">
      {/* Precision Sub-pixel Background Grid */}
      <div className="absolute inset-0 grid-bg-dark opacity-30 pointer-events-none" />

      <div className="w-full max-w-4xl relative z-10 flex flex-col items-center">
        {/* Top Back Navigation Bar */}
        <div className="w-full flex items-center justify-between pb-6 mb-8 border-b border-white/[0.08]">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 text-[11px] font-mono font-semibold tracking-[0.25em] uppercase text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Kembali ke Beranda</span>
          </Link>

          <div className="inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.25em] text-white/70 uppercase bg-white/[0.04] px-3 py-1 border border-white/10">
            <span className="w-1.5 h-1.5 bg-white animate-pulse" />
            <span>FIG. 04 // OFFLINE RUNNER</span>
          </div>
        </div>

        {/* Monumental Headline */}
        <div className="text-center mb-10 font-sans max-w-2xl">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Play className="w-3.5 h-3.5 text-white/50 fill-current" />
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-neutral-400">
              ARCADE // ZERO LATENCY CHROME RUNNER
            </span>
          </div>

          <h1 className="text-[clamp(2.25rem,5vw,4rem)] font-bold tracking-[-0.04em] text-white mb-4 leading-[0.95]">
            T-Rex Dino Runner
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed font-sans">
            Game lompat dinosaurus klasik offline bergaya Swiss-Brutalist monokrom. Dijalankan dengan native Canvas 2D 120 FPS tanpa library eksternal dan disintesis secara akustik melalui Web Audio API.
          </p>
        </div>

        {/* The Game Engine Chassis */}
        <div className="w-full mb-12">
          <DinoGame />
        </div>

        {/* Technical Architecture Specifications */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-white/[0.08] text-left font-mono">
          <div className="p-5 bg-white/[0.015] border border-white/[0.08]">
            <div className="flex items-center gap-2 text-white/80 mb-2">
              <Play className="w-3.5 h-3.5 fill-current" />
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em]">SPEC. 01 // ACCELERATION PHYSICS</h4>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
              Kecepatan meningkat bertahap seiring jarak lari, dengan mekanik lompatan presisi dan fast-fall saat merunduk di udara.
            </p>
          </div>

          <div className="p-5 bg-white/[0.015] border border-white/[0.08]">
            <div className="flex items-center gap-2 text-white/80 mb-2">
              <Cpu className="w-3.5 h-3.5" />
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em]">SPEC. 02 // ZERO FRAME DROPS</h4>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
              100% Canvas 2D dengan siklus rendering bersih tanpa memory leak, decoupled state, dan zero layout reflow.
            </p>
          </div>

          <div className="p-5 bg-white/[0.015] border border-white/[0.08]">
            <div className="flex items-center gap-2 text-white/80 mb-2">
              <Activity className="w-3.5 h-3.5" />
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em]">SPEC. 03 // ACOUSTIC SYNTHESIS</h4>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
              Efek suara lompatan, milestone 100 poin, dan benturan dihasilkan secara programatik via Web Audio API tanpa file audio eksternal.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
