"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Check, Copy, ArrowUpRight, Send } from "lucide-react";
import { useState, useEffect, FormEvent } from "react";
import { EASE_OUT_EXPO } from "@/lib/animations";
import { EMAIL_ADDRESS, SOCIAL_LINKS } from "@/data/contact";
import { useDialogA11y } from "@/lib/useDialogA11y";
import { MagneticButton } from "./MagneticButton";

interface EngageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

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

export function EngageModal({ isOpen, onClose }: EngageModalProps) {
  const [copied, setCopied] = useState(true);
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const panelRef = useDialogA11y<HTMLDivElement>(isOpen);

  useEffect(() => {
    if (isOpen) {
      setCopied(true);
      setStatus("idle");
      setErrorMsg("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) return;

    setSending(true);
    setStatus("idle");
    setErrorMsg("");

    try {
      const res = await fetch("/api/engage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderEmail: senderEmail.trim(),
          subject: subject.trim(),
          description: description.trim(),
        }),
      });
      const data = (await res.json()) as { success?: boolean; error?: string };

      if (!res.ok || !data.success) {
        setStatus("error");
        setErrorMsg(
          data.error === "rate_limited"
            ? "Terlalu banyak percobaan. Silakan coba lagi sebentar atau gunakan Mail App."
            : "Gagal mengirim. Silakan periksa isian atau gunakan Open in Mail App."
        );
        return;
      }

      setStatus("sent");
      setSenderEmail("");
      setSubject("");
      setDescription("");
    } catch {
      setStatus("error");
      setErrorMsg("Koneksi bermasalah. Gunakan tombol Open in Mail App di bawah.");
    } finally {
      setSending(false);
    }
  };

  const mailtoHref = `mailto:${EMAIL_ADDRESS}${
    subject || description
      ? `?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(description)}`
      : ""
  }`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] cursor-pointer"
          />

          <div className="fixed inset-0 flex items-center justify-center z-[110] pointer-events-none p-4">
            <motion.div
              ref={panelRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label="Engage — contact channels and direct message"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="bg-white text-black p-7 md:p-10 w-full max-w-lg max-h-[90vh] overflow-y-auto border border-gray-200 shadow-2xl relative pointer-events-auto outline-none"
            >
              <button
                onClick={onClose}
                className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold mb-2">
                Direct Engagement
              </div>

              <h3 className="text-xl md:text-2xl font-bold mb-3 tracking-tight">
                Let&apos;s Connect
              </h3>

              <div className="w-12 h-px bg-black/20 mb-5" />

              {/* Clipboard Status Pill */}
              <div
                onClick={handleCopyEmail}
                className="cursor-pointer mb-6 p-3 bg-gray-50 border border-gray-200 hover:border-black/40 transition-all duration-300 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0">
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-mono font-medium text-black truncate">{EMAIL_ADDRESS}</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                      {copied ? "Copied to clipboard" : "Click to copy again"}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-400 group-hover:text-black transition-colors flex-shrink-0 ml-2">
                  {copied ? "Copied" : "Copy"}
                </span>
              </div>

              {/* Direct Email Form */}
              <form onSubmit={handleSubmit} className="space-y-3 mb-6">
                <div>
                  <label htmlFor="engage-email" className="block text-[10px] uppercase tracking-[0.18em] text-gray-500 font-semibold mb-1">
                    Email Anda (opsional)
                  </label>
                  <input
                    id="engage-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="nama@perusahaan.com"
                    maxLength={120}
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 focus:border-black outline-none transition-colors bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="engage-subject" className="block text-[10px] uppercase tracking-[0.18em] text-gray-500 font-semibold mb-1">
                    Judul / Tujuan
                  </label>
                  <input
                    id="engage-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Mis. Undangan Interview Magang / Kolaborasi Proyek"
                    maxLength={140}
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 focus:border-black outline-none transition-colors bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="engage-desc" className="block text-[10px] uppercase tracking-[0.18em] text-gray-500 font-semibold mb-1">
                    Deskripsi / Pesan
                  </label>
                  <textarea
                    id="engage-desc"
                    required
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Tulis detail singkat pesan atau tujuan Anda di sini..."
                    maxLength={2000}
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 focus:border-black outline-none transition-colors bg-white resize-none"
                  />
                </div>

                {status === "sent" && (
                  <p className="text-xs text-black bg-gray-100 border border-black/15 px-3 py-2">
                    Pesan terkirim langsung. Terima kasih sudah menghubungi!
                  </p>
                )}

                {status === "error" && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
                    {errorMsg}
                  </p>
                )}

                <MagneticButton strength={0.12} className="w-full">
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full flex items-center justify-center gap-2 py-3 px-5 bg-black text-white text-xs font-semibold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-colors disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{sending ? "Mengirim..." : "Kirim Pesan"}</span>
                  </button>
                </MagneticButton>
              </form>

              {/* Direct Channels */}
              <div className="flex flex-col gap-2.5">
                <MagneticButton strength={0.08} href={mailtoHref} className="w-full">
                  <div className="group w-full flex items-center justify-between p-3.5 border border-gray-200 hover:border-black transition-colors duration-300">
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-gray-400 group-hover:text-black transition-colors" />
                      <span className="text-sm font-medium">Open in Mail App</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </MagneticButton>

                <MagneticButton strength={0.08} href={SOCIAL_LINKS.github} className="w-full">
                  <div className="group w-full flex items-center justify-between p-3.5 border border-gray-200 hover:border-black transition-colors duration-300">
                    <div className="flex items-center gap-3">
                      <GithubIcon className="w-4 h-4 text-gray-400 group-hover:text-black transition-colors" />
                      <span className="text-sm font-medium">GitHub (@atangorp)</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </MagneticButton>

                <MagneticButton strength={0.08} href={SOCIAL_LINKS.linkedin} className="w-full">
                  <div className="group w-full flex items-center justify-between p-3.5 border border-gray-200 hover:border-black transition-colors duration-300">
                    <div className="flex items-center gap-3">
                      <LinkedinIcon className="w-4 h-4 text-gray-400 group-hover:text-black transition-colors" />
                      <span className="text-sm font-medium">LinkedIn Profile</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </MagneticButton>

                <MagneticButton strength={0.08} href={SOCIAL_LINKS.instagram} className="w-full">
                  <div className="group w-full flex items-center justify-between p-3.5 border border-gray-200 hover:border-black transition-colors duration-300">
                    <div className="flex items-center gap-3">
                      <InstagramIcon className="w-4 h-4 text-gray-400 group-hover:text-black transition-colors" />
                      <span className="text-sm font-medium">Instagram (@forvala_)</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </MagneticButton>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
