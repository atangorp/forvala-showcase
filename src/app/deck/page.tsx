"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Printer,
  ArrowLeft,
  Globe,
  Mail,
  Award,
  Trophy,
  Workflow,
  BookOpen,
  Layers,
  Sparkles,
  ArrowUpRight,
  Grid,
  Code,
  CheckCircle2,
  Calendar,
} from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

export default function PresentationDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewMode, setViewMode] = useState<"presentation" | "all">("presentation");
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const totalSlides = 8;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Touch Swipe Handlers for Mobile
  const minSwipeDistance = 45;
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prevSlide();
      } else if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      } else if (e.key === "p" || e.key === "P") {
        if (e.ctrlKey || e.metaKey) return;
        handlePrint();
      } else if (e.key >= "1" && e.key <= "8") {
        setCurrentSlide(Number(e.key) - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div id="main-content" role="main" className="min-h-screen bg-[#070707] text-white selection:bg-white selection:text-black font-sans antialiased">
      {/* ─────────────────────────────────────────────────────────────
          SCREEN NAVIGATION & CONTROLS (Hidden during Print)
      ───────────────────────────────────────────────────────────── */}
      <header className="no-print fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/10 px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 shadow-xl">
        {/* Left: Prominent Back Button & Brand */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <Link
            href="/"
            className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 hover:border-white transition-all text-xs font-mono font-medium tracking-wider group shadow-sm shrink-0"
            title="Kembali ke Halaman Web Portfolio"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            <span className="inline sm:hidden">Back</span>
            <span className="hidden sm:inline">Back to Portfolio</span>
          </Link>

          <div className="h-4 w-px bg-white/15 hidden sm:block" />

          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs font-bold tracking-tight text-white">FORVALA</span>
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase hidden md:inline">
              Portfolio Deck 2026
            </span>
          </div>
        </div>

        {/* Center: Slide indicator & Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="p-1 sm:p-1.5 rounded text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-20 disabled:pointer-events-none transition-all cursor-pointer"
            title="Previous Slide (Left Arrow)"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-[11px] sm:text-xs font-mono tracking-wider text-white/90 px-2 sm:px-2.5 py-0.5 bg-white/5 border border-white/10 rounded font-medium">
            {String(currentSlide + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
          </span>

          <button
            onClick={nextSlide}
            disabled={currentSlide === totalSlides - 1}
            className="p-1 sm:p-1.5 rounded text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-20 disabled:pointer-events-none transition-all cursor-pointer"
            title="Next Slide (Right Arrow)"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right action controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Mode Switcher */}
          <button
            onClick={() => setViewMode(viewMode === "presentation" ? "all" : "presentation")}
            className="flex items-center gap-1.5 text-[11px] font-mono tracking-wider text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 sm:px-3 py-1.5 rounded transition-all cursor-pointer"
            title="Switch between single slide view and all slides"
          >
            <Grid className="w-3.5 h-3.5" />
            <span className="hidden md:inline">
              {viewMode === "presentation" ? "Show All Slides" : "Single Slide"}
            </span>
          </button>

          {/* Fullscreen Button (desktop) */}
          <button
            onClick={toggleFullscreen}
            className="hidden sm:flex p-1.5 sm:p-2 text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded transition-all cursor-pointer"
            title="Toggle Fullscreen (F)"
            aria-label="Toggle Fullscreen"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>

          {/* Print to PDF Button */}
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-black bg-white hover:bg-gray-200 px-2.5 sm:px-3 py-1.5 rounded shadow transition-all cursor-pointer shrink-0"
            title="Export / Print as PDF (Ctrl/Cmd + P)"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print PDF</span>
          </button>
        </div>
      </header>

      {/* Floating Bottom Left Back Pill (Quick return from anywhere) */}
      <div className="no-print fixed bottom-4 left-4 z-40">
        <Link
          href="/"
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0a0a0a]/90 backdrop-blur-md border border-white/15 text-white/70 hover:text-white hover:border-white/40 text-xs font-mono tracking-wider shadow-2xl transition-all group"
          title="Return to Main Website"
        >
          <ArrowLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
          <span className="hidden sm:inline">Web Portfolio</span>
        </Link>
      </div>

      {/* Slide dots quick jump bar (Screen mode only) */}
      <div className="no-print fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-[#0a0a0a]/90 backdrop-blur-md border border-white/10 px-3 sm:px-4 py-2 rounded-full flex items-center gap-2 shadow-2xl">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              currentSlide === index
                ? "w-6 sm:w-8 h-2 bg-white"
                : "w-2 h-2 bg-white/20 hover:bg-white/50"
            }`}
            title={`Go to slide ${index + 1}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SLIDES WRAPPER
          In Presentation Mode: Shows active slide, responsive min-height on mobile, 16:9 widescreen on desktop.
          In All Slides Mode: Shows all 8 slides vertically.
          In Print Mode: Prints all 8 slides seamlessly 1 per page.
      ───────────────────────────────────────────────────────────── */}
      <main
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        className={`pt-16 pb-20 px-3 sm:px-6 md:px-8 flex flex-col items-center justify-center ${
          viewMode === "presentation" ? "min-h-[calc(100vh-4rem)]" : "gap-8 sm:gap-12"
        }`}
      >
        {/* SLIDE 1: COVER */}
        <section
          className={`print-slide w-full max-w-[1440px] min-h-[600px] lg:aspect-[16/9] lg:min-h-0 bg-[#0a0a0a] text-white border border-white/10 shadow-2xl relative flex flex-col justify-between p-6 sm:p-8 md:p-12 lg:p-16 rounded-2xl md:rounded-3xl ${
            viewMode === "presentation" && currentSlide !== 0 ? "hidden print:flex" : "flex"
          }`}
          data-slide-index="0"
        >
          {/* Subtle grid background */}
          <div className="absolute inset-0 grid-bg-dark opacity-40 pointer-events-none rounded-2xl md:rounded-3xl" />

          {/* Corner Framing Markers */}
          <div className="hidden sm:block absolute top-6 left-6 w-8 h-8 border-l border-t border-white/30" />
          <div className="hidden sm:block absolute top-6 right-6 w-8 h-8 border-r border-t border-white/30" />
          <div className="hidden sm:block absolute bottom-6 left-6 w-8 h-8 border-l border-b border-white/30" />
          <div className="hidden sm:block absolute bottom-6 right-6 w-8 h-8 border-r border-b border-white/30" />

          {/* Top Metadata Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] uppercase text-white/50">
                FORVALA // EXECUTIVE PORTFOLIO DECK
              </span>
            </div>
            <div className="flex items-center gap-3 text-[9px] sm:text-[10px] font-mono tracking-wider text-white/40">
              <Link
                href="/"
                className="text-white/60 hover:text-white hover:underline flex items-center gap-1 transition-colors"
              >
                <span>← Back to Web</span>
              </Link>
              <span>•</span>
              <span>16:9 WIDESCREEN</span>
            </div>
          </div>

          {/* Main Hero Body */}
          <div className="relative z-10 grid grid-cols-12 gap-6 lg:gap-8 items-center my-auto py-4">
            {/* Left Column: Typography */}
            <div className="col-span-12 lg:col-span-8 lg:pr-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-px bg-white/40" />
                <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/70">
                  Fathan Orvala
                </p>
              </div>

              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-[-0.06em] leading-[0.9] text-white mb-4 sm:mb-6">
                FORVALA
              </h1>

              <p className="text-lg sm:text-2xl font-light text-white/90 tracking-tight mb-3">
                In Every Flow, We Build For Value.
              </p>

              <p className="text-xs sm:text-sm md:text-base text-white/60 font-light leading-relaxed max-w-xl mb-6">
                Informatics Engineering student &amp; AI Trainer specializing in Computer Vision, Deep Learning,
                and workflow automation systems.
              </p>

              {/* Focus Pillars */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {[
                  "Systems Architecture",
                  "Conversational AI & RAG",
                  "Workflow Automation (n8n)",
                  "Agile / Scrum Leadership",
                  "Full-Stack Engineering",
                ].map((item) => (
                  <span
                    key={item}
                    className="text-[9px] sm:text-[10px] font-mono tracking-wider text-white/75 bg-white/[0.05] border border-white/10 px-2.5 sm:px-3 py-1 rounded"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Sleek Portrait with Minimalist Frame */}
            <div className="col-span-12 lg:col-span-4 flex flex-col items-center justify-center mt-4 lg:mt-0">
              <div className="relative w-full max-w-[220px] sm:max-w-[260px] aspect-[4/5] p-2 bg-white/[0.03] border border-white/15 rounded-xl shadow-2xl backdrop-blur-sm">
                <div className="relative w-full h-full rounded-lg overflow-hidden bg-black/40">
                  <Image
                    src="/images/foto_fathan.png"
                    alt="Fathan Orvala"
                    fill
                    sizes="300px"
                    priority
                    className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-center">
                    <span className="text-[9px] font-mono tracking-[0.25em] text-white/80 uppercase bg-black/60 backdrop-blur-md px-2.5 py-1 border border-white/10">
                      FIG. 01 / AI.TRAINER
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footer Info */}
          <div className="relative z-10 flex flex-wrap items-center justify-between border-t border-white/10 pt-3 text-[9px] sm:text-[10px] font-mono tracking-widest text-white/40 uppercase gap-2">
            <span>Universitas Negeri Surabaya · Informatics Engineering</span>
            <span>Slide 01 of 08</span>
            <span>forvala.me</span>
          </div>
        </section>

        {/* SLIDE 2: PHILOSOPHY & CORE ETHOS */}
        <section
          className={`print-slide w-full max-w-[1440px] min-h-[600px] lg:aspect-[16/9] lg:min-h-0 bg-white text-black border border-gray-200 shadow-2xl relative flex flex-col justify-between p-6 sm:p-8 md:p-12 lg:p-16 rounded-2xl md:rounded-3xl ${
            viewMode === "presentation" && currentSlide !== 1 ? "hidden print:flex" : "flex"
          }`}
          data-slide-index="1"
        >
          {/* Subtle grid */}
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none rounded-2xl md:rounded-3xl" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-gray-200 pb-4 mb-4">
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.3em] uppercase text-gray-400">
              01 / PHILOSOPHY &amp; CORE ETHOS
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-gray-400">
              FORVALA DECK // SLIDE 02
            </span>
          </div>

          {/* Content */}
          <div className="relative z-10 my-auto py-2">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-black max-w-4xl mb-3 leading-tight">
              A purposeful synthesis of technical rigor and minimalist design.
            </h2>
            <p className="text-xs sm:text-base text-gray-600 font-light max-w-2xl mb-6 md:mb-8 leading-relaxed">
              Every workflow must eliminate friction, ensure operational transparency, and deliver
              measurable value from conception to deployment.
            </p>

            {/* 3 Pillars Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <div className="p-5 sm:p-6 lg:p-8 border border-gray-200 bg-[#fafafa] rounded-xl flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-gray-400">01</span>
                    <Layers className="w-5 h-5 text-black" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 tracking-tight text-black">System Architecture</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                    Designing scalable, loosely coupled event-driven architectures (n8n, Supabase,
                    WhatsApp API) that transform fragmented bureaucracy into automated, observable
                    pipelines.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-200 mt-4">
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-gray-500 font-medium">
                    Precision &amp; Decoupling
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 lg:p-8 border border-gray-200 bg-[#fafafa] rounded-xl flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-gray-400">02</span>
                    <Sparkles className="w-5 h-5 text-black" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 tracking-tight text-black">Agile Iteration</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                    Facilitating Agile sprint workflows and iterative milestones to deliver features
                    reliably, maintain clear team communication, and ship user-centric products.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-200 mt-4">
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-gray-500 font-medium">
                    Predictable Delivery
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 lg:p-8 border border-gray-200 bg-[#fafafa] rounded-xl flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-gray-400">03</span>
                    <BookOpen className="w-5 h-5 text-black" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 tracking-tight text-black">Research-Backed Rigor</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                    Bridging empirical academic scholarship with software engineering: published in
                    SINTA 4 &amp; SINTA 5 journals on workflow automation, AI/RAG, and digitalization.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-200 mt-4">
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-gray-500 font-medium">
                    Empirical Validation
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-between border-t border-gray-200 pt-3 text-[9px] sm:text-[10px] font-mono tracking-widest text-gray-400 uppercase">
            <span>Core Pillars &amp; Methodological Standard</span>
            <span>Slide 02 of 08</span>
          </div>
        </section>

        {/* SLIDE 3: TRACK RECORD & IMPACT METRICS */}
        <section
          className={`print-slide w-full max-w-[1440px] min-h-[600px] lg:aspect-[16/9] lg:min-h-0 bg-[#0a0a0a] text-white border border-white/10 shadow-2xl relative flex flex-col justify-between p-6 sm:p-8 md:p-12 lg:p-16 rounded-2xl md:rounded-3xl ${
            viewMode === "presentation" && currentSlide !== 2 ? "hidden print:flex" : "flex"
          }`}
          data-slide-index="2"
        >
          <div className="absolute inset-0 grid-bg-dark opacity-40 pointer-events-none rounded-2xl md:rounded-3xl" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4 mb-4">
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.3em] uppercase text-white/50">
              02 / TRACK RECORD &amp; IMPACT
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-white/40">
              FORVALA DECK // SLIDE 03
            </span>
          </div>

          {/* Content */}
          <div className="relative z-10 my-auto py-2">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 md:mb-8 leading-tight">
              Measurable Value Delivered.
            </h2>

            {/* 3 Large Monumental Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-6">
              <div className="p-6 md:p-8 bg-white/[0.03] border border-white/10 rounded-xl flex flex-col justify-between">
                <div>
                  <span className="text-5xl sm:text-6xl md:text-8xl font-extralight tracking-tighter text-white block mb-2 sm:mb-4">
                    2<span className="text-white/40">+</span>
                  </span>
                  <p className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-white/70 uppercase mb-2">
                    Years Experience
                  </p>
                  <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
                    Multidisciplinary background executing UI/UX architecture, Scrum PM leadership,
                    and modern full-stack development.
                  </p>
                </div>
              </div>

              <div className="p-6 md:p-8 bg-white/[0.03] border border-white/10 rounded-xl flex flex-col justify-between">
                <div>
                  <span className="text-5xl sm:text-6xl md:text-8xl font-extralight tracking-tighter text-white block mb-2 sm:mb-4">
                    3
                  </span>
                  <p className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-white/70 uppercase mb-2">
                    Accredited Publications
                  </p>
                  <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
                    Peer-reviewed research in national accredited journals (SINTA 4 &amp; SINTA 5)
                    covering n8n orchestration, RAG, and community digitalization.
                  </p>
                </div>
              </div>

              <div className="p-6 md:p-8 bg-white/[0.03] border border-white/10 rounded-xl flex flex-col justify-between">
                <div>
                  <span className="text-5xl sm:text-6xl md:text-8xl font-extralight tracking-tighter text-white block mb-2 sm:mb-4">
                    4<span className="text-white/40">+</span>
                  </span>
                  <p className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-white/70 uppercase mb-2">
                    Major Systems Engineered
                  </p>
                  <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
                    Architected computer vision pipelines, algorithmic scheduling platforms, RAG automation workflows, and healthcare web systems.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom 3 Micro Performance Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-6 pt-4 border-t border-white/10 text-[11px] sm:text-xs font-mono text-white/60">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 bg-white rounded-full shrink-0" />
                <span>90% Intent Detection Accuracy in AI Chatbots</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 bg-white rounded-full shrink-0" />
                <span>&lt; 2.1s Average RAG Query Latency</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 bg-white rounded-full shrink-0" />
                <span>60% Digital Literacy Increase in Training</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 text-[9px] sm:text-[10px] font-mono tracking-widest text-white/40 uppercase">
            <span>Verified Execution &amp; Performance Benchmarks</span>
            <span>Slide 03 of 08</span>
          </div>
        </section>

        {/* SLIDE 4: CAREER ARCHITECTURE & LEADERSHIP */}
        <section
          className={`print-slide w-full max-w-[1440px] min-h-[600px] lg:aspect-[16/9] lg:min-h-0 bg-white text-black border border-gray-200 shadow-2xl relative flex flex-col justify-between p-6 sm:p-8 md:p-12 lg:p-16 rounded-2xl md:rounded-3xl ${
            viewMode === "presentation" && currentSlide !== 3 ? "hidden print:flex" : "flex"
          }`}
          data-slide-index="3"
        >
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none rounded-2xl md:rounded-3xl" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-gray-200 pb-4 mb-4">
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.3em] uppercase text-gray-400">
              03 / PROFESSIONAL EXPERIENCE
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-gray-400">
              FORVALA DECK // SLIDE 04
            </span>
          </div>

          {/* Content */}
          <div className="relative z-10 my-auto py-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-black">
                Work Experience.
              </h2>
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                Reverse Chronological Timeline
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Exp 1 - Computational Research Trainer */}
              <div className="p-5 border border-gray-200 bg-[#fafafa] rounded-xl flex flex-col justify-between shadow-sm hover:border-black/30 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-gray-400">01</span>
                    <span className="text-[9px] font-mono tracking-wider uppercase text-black bg-gray-100 font-semibold px-2 py-0.5 rounded">
                      Sep 2026 – Present
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-black mb-0.5 leading-snug">Computational Research Trainer</h3>
                  <p className="text-xs font-medium text-gray-500 mb-2.5">Yayasan Sagasitas Indonesia</p>
                  <p className="text-[11px] text-gray-600 leading-relaxed font-light mb-3">
                    Mentoring students and educators in computational research and applied AI pipelines for national scientific competitions.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1 pt-2.5 border-t border-gray-200">
                  {["Research Mentorship", "Curriculum Design", "Applied AI"].map((t) => (
                    <span
                      key={t}
                      className="text-[8px] font-mono tracking-wide uppercase text-gray-600 bg-white border border-gray-200 px-1.5 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Exp 2 - Project Manager */}
              <div className="p-5 border border-gray-200 bg-[#fafafa] rounded-xl flex flex-col justify-between shadow-sm hover:border-black/30 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-gray-400">02</span>
                    <span className="text-[9px] font-mono tracking-wider uppercase text-black bg-gray-100 font-semibold px-2 py-0.5 rounded">
                      Aug 2026 – Present
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-black mb-0.5 leading-snug">Project Manager</h3>
                  <p className="text-xs font-medium text-gray-500 mb-2.5">Unesa Tech Quest 10 (PintuPosyandu)</p>
                  <p className="text-[11px] text-gray-600 leading-relaxed font-light mb-3">
                    Leading full-lifecycle development of digital healthcare platform built with Laravel &amp; MySQL. Managing sprint backlog and RBAC security.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1 pt-2.5 border-t border-gray-200">
                  {["Laravel", "MySQL", "Tailwind CSS", "RBAC"].map((t) => (
                    <span
                      key={t}
                      className="text-[8px] font-mono tracking-wide uppercase text-gray-600 bg-white border border-gray-200 px-1.5 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Exp 3 - Scrum Master */}
              <div className="p-5 border border-gray-200 bg-[#fafafa] rounded-xl flex flex-col justify-between shadow-sm hover:border-black/30 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-gray-400">03</span>
                    <span className="text-[9px] font-mono tracking-wider uppercase text-gray-600 bg-gray-200 px-2 py-0.5 rounded">
                      Feb 2026 – May 2026
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-black mb-0.5 leading-snug">Scrum Master &amp; Lead Web Architect</h3>
                  <p className="text-xs font-medium text-gray-500 mb-2.5">CLASSINFY</p>
                  <p className="text-[11px] text-gray-600 leading-relaxed font-light mb-3">
                    Led 5 Scrum sprints architecting a web-based classroom reservation system for UNESA 5 Magetan. Built Dynamic Priority Scoring algorithm, &lt;1.4s Conflict Detection Engine, and 4-tier RBAC + JWT security.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1 pt-2.5 border-t border-gray-200">
                  {["Node.js", "Express", "PostgreSQL", "Scrum", "RBAC"].map((t) => (
                    <span
                      key={t}
                      className="text-[8px] font-mono tracking-wide uppercase text-gray-600 bg-white border border-gray-200 px-1.5 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Exp 4 - UI/UX Designer */}
              <div className="p-5 border border-gray-200 bg-[#fafafa] rounded-xl flex flex-col justify-between shadow-sm hover:border-black/30 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-gray-400">04</span>
                    <span className="text-[9px] font-mono tracking-wider uppercase text-gray-600 bg-gray-200 px-2 py-0.5 rounded">
                      Dec 2024 – Dec 2025
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-black mb-0.5 leading-snug">UI/UX Designer</h3>
                  <p className="text-xs font-medium text-gray-500 mb-2.5">Diginesa</p>
                  <p className="text-[11px] text-gray-600 leading-relaxed font-light mb-3">
                    Crafted responsive web interfaces and reusable Figma design systems. Streamlined information architecture to boost usability and accessibility.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1 pt-2.5 border-t border-gray-200">
                  {["Figma", "UI/UX", "Design Systems"].map((t) => (
                    <span
                      key={t}
                      className="text-[8px] font-mono tracking-wide uppercase text-gray-600 bg-white border border-gray-200 px-1.5 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-between border-t border-gray-200 pt-3 text-[9px] sm:text-[10px] font-mono tracking-widest text-gray-400 uppercase">
            <span>Leadership &amp; Execution Roles</span>
            <span>Slide 04 of 08</span>
          </div>
        </section>

        {/* SLIDE 5: FEATURED ENGINEERING PROJECTS */}
        <section
          className={`print-slide w-full max-w-[1440px] min-h-[600px] lg:aspect-[16/9] lg:min-h-0 bg-[#fafafa] text-black border border-gray-200 shadow-2xl relative flex flex-col justify-between p-6 sm:p-8 md:p-12 lg:p-16 rounded-2xl md:rounded-3xl ${
            viewMode === "presentation" && currentSlide !== 4 ? "hidden print:flex" : "flex"
          }`}
          data-slide-index="4"
        >
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none rounded-2xl md:rounded-3xl" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-gray-200 pb-4 mb-4">
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.3em] uppercase text-gray-400">
              04 / SELECTED ENGINEERING WORK
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-gray-400">
              FORVALA DECK // SLIDE 05
            </span>
          </div>

          {/* Content */}
          <div className="relative z-10 my-auto py-2">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-black mb-6 leading-tight">
              Featured Projects.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {/* Project 1 */}
              <div className="p-6 sm:p-8 bg-white border border-gray-200 rounded-xl flex flex-col justify-between shadow-sm">
                <div>
                  <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center mb-4">
                    <Code className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 block mb-1.5">
                    NLP &amp; Machine Learning
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Hoax Detection Pipeline</h3>
                  <p className="text-xs text-gray-600 font-light leading-relaxed mb-4">
                    Machine learning text classification pipeline for Indonesian news verification using Support Vector Machine (SVM) and TF-IDF feature extraction.
                  </p>
                </div>
                <div className="pt-3 border-t border-gray-100 flex flex-wrap gap-1.5">
                  {["Python", "Scikit-Learn", "SVM", "TF-IDF", "NLP"].map((tech) => (
                    <span
                      key={tech}
                      className="text-[9px] font-mono uppercase bg-gray-50 border border-gray-200 px-2 py-0.5 text-gray-600 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project 2 */}
              <div className="p-6 sm:p-8 bg-white border border-gray-200 rounded-xl flex flex-col justify-between shadow-sm">
                <div>
                  <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center mb-4">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 block mb-1.5">
                    Web Systems · Facility Management
                  </span>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg sm:text-xl font-bold text-black">CLASSINFY Platform</h3>
                    <a
                      href="https://classinfy.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-neutral-600 hover:text-black hover:underline"
                    >
                      <span>Live App</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <p className="text-xs text-gray-600 font-light leading-relaxed mb-4">
                    Web-based campus classroom scheduling system with Dynamic Priority Scoring algorithm, 3-layer Conflict Detection Engine (&lt;1.4s latency), FSM negotiation, and 4-tier RBAC for UNESA 5 Magetan.
                  </p>
                </div>
                <div className="pt-3 border-t border-gray-100 flex flex-wrap gap-1.5">
                  {["Node.js / Express", "PostgreSQL", "Dynamic Priority Scoring", "RBAC & JWT"].map((tech) => (
                    <span
                      key={tech}
                      className="text-[9px] font-mono uppercase bg-gray-50 border border-gray-200 px-2 py-0.5 text-gray-600 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project 3 */}
              <div className="p-6 sm:p-8 bg-white border border-gray-200 rounded-xl flex flex-col justify-between shadow-sm">
                <div>
                  <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center mb-4">
                    <Workflow className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 block mb-1.5">
                    AI / Workflow Automation
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Academic Automation Platform</h3>
                  <p className="text-xs text-gray-600 font-light leading-relaxed mb-4">
                    Event-driven conversational service platform unifying WhatsApp chatbot interfaces,
                    n8n orchestration, Supabase PostgreSQL, and RAG pipelines for automated multi-level
                    academic approvals.
                  </p>
                </div>
                <div className="pt-3 border-t border-gray-100 flex flex-wrap gap-1.5">
                  {["n8n Engine", "WhatsApp WAHA", "Supabase", "RAG & Gemini"].map((tech) => (
                    <span
                      key={tech}
                      className="text-[9px] font-mono uppercase bg-gray-50 border border-gray-200 px-2 py-0.5 text-gray-600 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-between border-t border-gray-200 pt-3 text-[9px] sm:text-[10px] font-mono tracking-widest text-gray-400 uppercase">
            <span>Production Deployments &amp; Client Platforms</span>
            <span>Slide 05 of 08</span>
          </div>
        </section>

        {/* SLIDE 6: ACADEMIC RESEARCH & SCHOLARSHIP */}
        <section
          className={`print-slide w-full max-w-[1440px] min-h-[600px] lg:aspect-[16/9] lg:min-h-0 bg-[#0a0a0a] text-white border border-white/10 shadow-2xl relative flex flex-col justify-between p-6 sm:p-8 md:p-12 lg:p-16 rounded-2xl md:rounded-3xl ${
            viewMode === "presentation" && currentSlide !== 5 ? "hidden print:flex" : "flex"
          }`}
          data-slide-index="5"
        >
          <div className="absolute inset-0 grid-bg-dark opacity-40 pointer-events-none rounded-2xl md:rounded-3xl" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4 mb-4">
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.3em] uppercase text-white/50">
              05 / RESEARCH &amp; SCHOLARSHIP
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-white/40">
              FORVALA DECK // SLIDE 06
            </span>
          </div>

          {/* Content */}
          <div className="relative z-10 my-auto py-2">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-white mb-4 sm:mb-6 leading-tight">
              Knowledge into Execution.
            </h2>

            {/* Featured Premier Paper (SINTA 4) */}
            <div className="p-5 sm:p-6 lg:p-8 bg-white/[0.04] border border-white/15 rounded-xl mb-4 sm:mb-6 relative">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-white bg-white/15 px-2.5 py-0.5 border border-white/20 uppercase rounded">
                    SINTA 4 PUBLICATION
                  </span>
                  <span className="text-[10px] font-mono tracking-wider text-white/50">
                    IJCONSIST JOURNALS · Vol. 7 No. 2 (2026) · pp. 17-24
                  </span>
                </div>
                <a
                  href="https://ijconsist.org/index.php/ijconsist/article/view/189"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-white hover:underline flex items-center gap-1"
                >
                  <span>ijconsist.org/article/view/189</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <h3 className="text-base sm:text-xl md:text-2xl font-bold text-white mb-2 leading-snug">
                Event-Driven Conversational Workflow Architecture for Academic Service Automation Using
                n8n
              </h3>

              <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed mb-3.5 max-w-5xl">
                Proposes an event-driven 4-layer architecture unifying WhatsApp conversational AI
                (WAHA), n8n workflow orchestration, and Supabase PostgreSQL with RAG pipelines.
                Automates document ingestion, context-aware information retrieval, and multi-level
                administrative approvals. Evaluated with Design Science Research (DSR): achieved ~90%
                intent accuracy and &lt; 2.1s response latency.
              </p>

              <div className="flex flex-wrap gap-1.5">
                {[
                  "Workflow Architecture Lead",
                  "n8n Orchestration",
                  "WhatsApp / WAHA",
                  "Supabase PostgreSQL",
                  "RAG & Gemini AI",
                  "Design Science Research",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] font-mono text-white/70 bg-white/[0.05] border border-white/10 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* 2 Sinta 5 Papers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 sm:p-5 bg-white/[0.02] border border-white/10 rounded-xl">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[9px] font-mono tracking-wider text-white/50 uppercase">
                    SINTA 5 PUBLICATION · 2024
                  </span>
                  <span className="text-[9px] font-mono text-white/40">
                    DOI: 10.53624/kontribusi.v6i1.747
                  </span>
                </div>
                <h4 className="text-sm sm:text-base font-semibold text-white mb-1.5">
                  Peningkatan Promosi Desa Wisata Soco Melalui Digitalisasi Objek Wisata dan Edukasi
                  Komunitas
                </h4>
                <p className="text-[11px] sm:text-xs text-white/50 font-light leading-relaxed">
                  Supported community digitalization in Desa Wisata Soco by developing the tourism information website (wisatasocomagetan.com) and conducting community training.
                </p>
              </div>

              <div className="p-4 sm:p-5 bg-white/[0.02] border border-white/10 rounded-xl">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[9px] font-mono tracking-wider text-white/50 uppercase">
                    SINTA 5 PUBLICATION · 2024
                  </span>
                  <span className="text-[9px] font-mono text-white/40">
                    DOI: 10.53624/kontribusi.v6i1.808
                  </span>
                </div>
                <h4 className="text-sm sm:text-base font-semibold text-white mb-1.5">
                  Optimalisasi Akun Belajar Guru untuk Peningkatan Kreativitas dan Efektifitas
                  Pembelajaran
                </h4>
                <p className="text-[11px] sm:text-xs text-white/50 font-light leading-relaxed">
                  Conducted digital literacy workshop at SMKS Islam Kanigoro, training 24 teachers in utilizing belajar.id accounts integrated with Canva Edu for classroom materials.
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 text-[9px] sm:text-[10px] font-mono tracking-widest text-white/40 uppercase">
            <span>Peer-Reviewed Academic Scholarship (SINTA Accredited)</span>
            <span>Slide 06 of 08</span>
          </div>
        </section>

        {/* SLIDE 7: TECHNICAL ECOSYSTEM & CREDENTIALS */}
        <section
          className={`print-slide w-full max-w-[1440px] min-h-[600px] lg:aspect-[16/9] lg:min-h-0 bg-white text-black border border-gray-200 shadow-2xl relative flex flex-col justify-between p-6 sm:p-8 md:p-12 lg:p-16 rounded-2xl md:rounded-3xl ${
            viewMode === "presentation" && currentSlide !== 6 ? "hidden print:flex" : "flex"
          }`}
          data-slide-index="6"
        >
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none rounded-2xl md:rounded-3xl" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-gray-200 pb-4 mb-4">
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.3em] uppercase text-gray-400">
              06 / TECHNICAL ECOSYSTEM &amp; CREDENTIALS
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-gray-400">
              FORVALA DECK // SLIDE 07
            </span>
          </div>

          {/* Content */}
          <div className="relative z-10 my-auto py-2">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-black mb-6 leading-tight">
              Validated Capabilities.
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              {/* Left Column: Tech Matrix */}
              <div className="p-6 sm:p-8 border border-gray-200 bg-[#fafafa] rounded-xl shadow-sm">
                <h3 className="text-base sm:text-lg font-bold text-black mb-4 sm:mb-6 tracking-tight flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  <span>Tools &amp; Technologies Stack</span>
                </h3>

                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 font-bold">
                      Frameworks &amp; Mobile
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "Next.js",
                        "React",
                        "Flutter",
                        "Laravel",
                        "Tailwind CSS",
                        "Figma",
                      ].map((t) => (
                        <span
                          key={t}
                          className="text-[9px] sm:text-[10px] font-mono bg-white border border-gray-200 text-gray-700 px-2 py-0.5 rounded shadow-2xs"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 font-bold">
                      Languages &amp; Databases
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "Python",
                        "TypeScript",
                        "JavaScript",
                        "C++",
                        "PHP",
                        "PostgreSQL",
                        "MySQL",
                      ].map((t) => (
                        <span
                          key={t}
                          className="text-[9px] sm:text-[10px] font-mono bg-white border border-gray-200 text-gray-700 px-2 py-0.5 rounded shadow-2xs"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 font-bold">
                      AI, Vision &amp; Systems
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "PyTorch",
                        "OpenCV",
                        "Scikit-Learn",
                        "Google Colab",
                        "Kaggle",
                        "n8n Orchestration",
                        "Supabase",
                        "Git",
                        "Docker",
                        "Notion",
                      ].map((t) => (
                        <span
                          key={t}
                          className="text-[9px] sm:text-[10px] font-mono bg-white border border-gray-200 text-gray-700 px-2 py-0.5 rounded shadow-2xs"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Awards & Certifications */}
              <div className="p-6 sm:p-8 border border-gray-200 bg-[#fafafa] rounded-xl shadow-sm">
                <h3 className="text-base sm:text-lg font-bold text-black mb-4 sm:mb-6 tracking-tight flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  <span>Honors &amp; Certifications</span>
                </h3>

                <ul className="space-y-3.5">
                  <li className="border-b border-gray-200 pb-2.5 flex items-start gap-2.5">
                    <Trophy className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-black">
                        3rd Place Winner — National Short Film
                      </p>
                      <p className="text-[11px] text-gray-500 font-light">
                        UNMUTE FEST, Angstrom Education Center (ACEnesia) · Malang, April 2026
                      </p>
                    </div>
                  </li>

                  <li className="border-b border-gray-200 pb-2.5 flex items-start gap-2.5">
                    <Trophy className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-black">
                        2nd Place Winner — UNBI Scientific Fair V
                      </p>
                      <p className="text-[11px] text-gray-500 font-light">
                        Educational Video Competition · Denpasar, Indonesia · April 2025
                      </p>
                    </div>
                  </li>

                  <li className="border-b border-gray-200 pb-2.5 flex items-start gap-2.5">
                    <Trophy className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-black">
                        Selected Innovator — KAInnovation Challenge 2025
                      </p>
                      <p className="text-[11px] text-gray-500 font-light">
                        PT Kereta Api Indonesia (Persero) · Bandung, Indonesia · Sept 2025
                      </p>
                    </div>
                  </li>

                  <li className="border-b border-gray-200 pb-2.5 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-black">Flutter Masterclass Certification</p>
                      <p className="text-[11px] text-gray-500 font-light">
                        Complete Guide to Cross-Platform Mobile Development · Udemy, Nov 2025
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-black">
                        Hands-On SQL Server &amp; Azure Studio
                      </p>
                      <p className="text-[11px] text-gray-500 font-light">
                        Database Architecture &amp; Cloud Analytics Management · Udemy, Dec 2025
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-between border-t border-gray-200 pt-3 text-[9px] sm:text-[10px] font-mono tracking-widest text-gray-400 uppercase">
            <span>Technical Proficiencies &amp; Industry Credentials</span>
            <span>Slide 07 of 08</span>
          </div>
        </section>

        {/* SLIDE 8: CLOSING & INITIATE COLLABORATION */}
        <section
          className={`print-slide w-full max-w-[1440px] min-h-[600px] lg:aspect-[16/9] lg:min-h-0 bg-[#0a0a0a] text-white border border-white/10 shadow-2xl relative flex flex-col justify-between p-6 sm:p-8 md:p-12 lg:p-16 rounded-2xl md:rounded-3xl ${
            viewMode === "presentation" && currentSlide !== 7 ? "hidden print:flex" : "flex"
          }`}
          data-slide-index="7"
        >
          <div className="absolute inset-0 grid-bg-dark opacity-40 pointer-events-none rounded-2xl md:rounded-3xl" />

          {/* Corner Framing */}
          <div className="hidden sm:block absolute top-6 left-6 w-8 h-8 border-l border-t border-white/30" />
          <div className="hidden sm:block absolute top-6 right-6 w-8 h-8 border-r border-t border-white/30" />
          <div className="hidden sm:block absolute bottom-6 left-6 w-8 h-8 border-l border-b border-white/30" />
          <div className="hidden sm:block absolute bottom-6 right-6 w-8 h-8 border-r border-b border-white/30" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4 mb-4">
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.3em] uppercase text-white/50">
              07 / INITIATE COLLABORATION
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-white/40">
              FORVALA DECK // SLIDE 08
            </span>
          </div>

          {/* Content */}
          <div className="relative z-10 grid grid-cols-12 gap-6 lg:gap-8 items-center my-auto py-2">
            <div className="col-span-12 lg:col-span-7">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-px bg-white/40" />
                <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/60">
                  Ready for Engagement
                </p>
              </div>

              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-4 leading-tight">
                Let&apos;s Build For Value.
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-white/65 font-light leading-relaxed max-w-xl mb-6">
                Available for Artificial Intelligence Trainer, Applied AI Research, and Technical Product
                Management roles. Also open for enterprise workflow automation consulting and
                applied AI research collaborations.
              </p>

              <div className="space-y-2.5 max-w-md">
                <a
                  href="mailto:fathanorvala1@gmail.com"
                  className="flex items-center gap-3 p-3 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/25 rounded-lg transition-all"
                >
                  <Mail className="w-4 h-4 text-white/60" />
                  <span className="text-xs sm:text-sm font-mono text-white/90">fathanorvala1@gmail.com</span>
                </a>
                <Link
                  href="/"
                  className="flex items-center gap-3 p-3 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/25 rounded-lg transition-all"
                >
                  <Globe className="w-4 h-4 text-white/60" />
                  <span className="text-xs sm:text-sm font-mono text-white/90">forvala.me</span>
                </Link>
                <a
                  href="https://linkedin.com/in/fathan-orvala-8622a9326"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/25 rounded-lg transition-all"
                >
                  <FaLinkedin className="w-4 h-4 text-white/60" />
                  <span className="text-xs sm:text-sm font-mono text-white/90 truncate">
                    linkedin.com/in/fathan-orvala-8622a9326
                  </span>
                </a>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 flex flex-col items-center justify-center mt-4 lg:mt-0">
              <div className="p-6 sm:p-8 bg-white text-black border border-white/20 rounded-2xl text-center max-w-xs shadow-2xl w-full">
                <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold mb-1.5">Live Web Portfolio</h4>
                <p className="text-xs text-gray-600 leading-relaxed mb-4">
                  Experience interactive motion, terminal dynamics, and the live chat wall on the main portfolio.
                </p>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 w-full bg-black text-white text-xs font-semibold tracking-wider uppercase px-5 py-3 rounded-xl hover:bg-gray-800 transition-colors shadow-md"
                >
                  <span>Return to Website</span>
                  <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                </Link>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex flex-wrap items-center justify-between border-t border-white/10 pt-3 text-[9px] sm:text-[10px] font-mono tracking-widest text-white/40 uppercase gap-2">
            <span>FORVALA © 2026 · Fathan Orvala · All Rights Reserved</span>
            <span>Slide 08 of 08</span>
          </div>
        </section>
      </main>
    </div>
  );
}
