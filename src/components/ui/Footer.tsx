"use client";

import { Mail, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { motion } from "framer-motion";
import { TextReveal } from "./TextReveal";
import { EASE_OUT_EXPO, EASE_CINEMATIC } from "@/lib/animations";
import { EMAIL_ADDRESS, SOCIAL_LINKS } from "@/data/contact";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const socialLinks = [
  {
    href: SOCIAL_LINKS.linkedin,
    icon: LinkedinIcon,
    label: "LinkedIn",
  },
  {
    href: SOCIAL_LINKS.github,
    icon: GithubIcon,
    label: "GitHub",
  },
  {
    href: SOCIAL_LINKS.instagram,
    icon: InstagramIcon,
    label: "Instagram",
  },
];

export function Footer() {
  return (
    <footer data-theme="dark" className="bg-[#0a0a0a] text-white pt-32 lg:pt-40 pb-10 px-6 md:px-12 lg:px-24 rounded-t-[2.5rem] -mt-8 relative z-20 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg-dark opacity-40 pointer-events-none" />

      {/* Animated gradient divider at the top */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: EASE_CINEMATIC }}
        className="absolute top-12 left-[10%] right-[10%] h-px animated-border origin-center"
      />

      {/* Main CTA area */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-end gap-16 lg:gap-24 mb-24 lg:mb-32 relative z-10">
        {/* Left — Headline */}
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-[-0.04em] leading-[1.02]">
              Let&apos;s Connect &amp;{" "}
              <span className="inline-block bg-accent text-white px-3 py-0.5 leading-[0.98]">
                Collaborate.
              </span>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: EASE_OUT_EXPO }}
              className="text-gray-500 text-base md:text-lg font-light leading-relaxed max-w-lg"
            >
              Terbuka untuk diskusi riset, kolaborasi rekayasa sistem, maupun peluang proyek profesional.
            </motion.p>
          </motion.div>
        </div>

        {/* Right — Contact & Social */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE_OUT_EXPO }}
          className="flex flex-col gap-8 w-full lg:w-auto"
        >
          {/* Email button — text turns black on hover */}
          <MagneticButton href={`mailto:${EMAIL_ADDRESS}`} ariaLabel={`Email ${EMAIL_ADDRESS}`}>
            <div className="group flex items-center gap-4 text-white/60 transition-all duration-500 px-6 py-4 border border-white/10 rounded-full hover:bg-white hover:border-white hover:shadow-2xl hover:shadow-white/10 relative overflow-hidden">
              <span className="absolute inset-0 bg-white scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] rounded-full" />
              <Mail className="w-5 h-5 relative z-10 group-hover:text-black transition-colors duration-500" />
              <span className="text-base font-medium pr-2 relative z-10 group-hover:text-black transition-colors duration-500">
                {EMAIL_ADDRESS}
              </span>
              <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:text-black transition-all duration-500 -ml-1 relative z-10" />
            </div>
          </MagneticButton>

          {/* Social links */}
          <div className="flex gap-3">
            {socialLinks.map((social) => (
              <MagneticButton key={social.href} href={social.href}>
                <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:bg-white hover:text-black hover:border-white hover:shadow-lg hover:shadow-white/5 transition-all duration-500 relative overflow-hidden group">
                  <span className="absolute inset-0 bg-white scale-0 group-hover:scale-100 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] rounded-full origin-center" />
                  <social.icon className="w-5 h-5 relative z-10" />
                </div>
              </MagneticButton>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/[0.06] flex flex-col lg:flex-row justify-between items-center gap-4 text-center lg:text-left relative z-10">
        <p className="text-white/20 text-xs tracking-wide font-light">
          Dirancang dengan prinsip Corporate Minimalist. Dibangun menggunakan Next.js &amp; Framer Motion.
        </p>
        <p className="text-white/30 text-xs font-semibold tracking-[0.25em] uppercase">
          FORVALA &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
