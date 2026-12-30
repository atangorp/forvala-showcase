"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, FileCheck2 } from "lucide-react";
import { TextReveal } from "@/components/ui/TextReveal";
import { Footer } from "@/components/ui/Footer";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EASE_OUT_EXPO } from "@/lib/animations";

const publications = [
  {
    index: "01",
    title:
      "Event-Driven Conversational Workflow Architecture for Academic Service Automation Using n8n",
    journal: "IJCONSIST · Terakreditasi SINTA 4",
    date: "Mar 2026",
    location: "Surabaya, Indonesia",
    doi: "10.33005/ijconsist.v7i2.189",
    doiHref: "https://ijconsist.org/index.php/ijconsist/article/view/189",
    primaryLabel: "Baca Artikel (OJS)",
    secondaryLabel: "Unduh PDF",
    secondaryHref:
      "https://ijconsist.org/index.php/ijconsist/article/download/189/113",
    thumbnail: "/images/previews/paper-ijconsist.png",
    description:
      "Merancang arsitektur otomasi layanan akademik berbasis event dengan WhatsApp (WAHA API), orkestrasi n8n, Supabase PostgreSQL & Vector Store, dan model Google Gemini untuk RAG. Mencakup basis pengetahuan otomatis dari Google Drive, layanan informasi 24/7, serta permohonan dokumen berpersetujuan 2 tahap (Admin–Kaprodi) dan dasbor web admin; mencapai akurasi deteksi intent ~90% dengan waktu respons rata-rata 2,1 detik pada 20 skenario uji.",
    tags: ["n8n", "RAG & Gemini", "WAHA API", "Supabase"],
  },
  {
    index: "02",
    title: "Optimalisasi Akun Belajar Guru dengan Canva di SMKS Islam Kanigoro",
    journal: "Jurnal Kontribusi · Terakreditasi SINTA 5",
    date: "Nov 2025",
    location: "Magetan, Indonesia",
    doi: "10.53624/kontribusi.v6i1.808",
    doiHref: "https://doi.org/10.53624/kontribusi.v6i1.808",
    thumbnail: "/images/previews/paper-kanigoro.png",
    description:
      "Melatih para guru memanfaatkan akun belajar.id dan Canva for Education hingga mampu menghasilkan materi ajar digital interaktif untuk pembelajaran kelas.",
    tags: ["belajar.id", "Canva for Education", "Literasi Digital"],
  },
  {
    index: "03",
    title: "Digitalisasi Promosi Desa Wisata Soco",
    journal: "Jurnal Kontribusi · Terakreditasi SINTA 5",
    date: "Okt 2025",
    location: "Magetan, Indonesia",
    doi: "10.53624/kontribusi.v6i1.747",
    doiHref: "https://doi.org/10.53624/kontribusi.v6i1.747",
    secondaryLabel: "Kunjungi Website",
    secondaryHref: "https://wisatasocomagetan.com",
    thumbnail: "/images/previews/paper-soco.png",
    description:
      "Membangun situs profil pariwisata wisatasocomagetan.com yang responsif dan terindeks Google Search, memproduksi video profil desa untuk YouTube bersama tim, serta melatih pengelola desa dalam publikasi media digital.",
    tags: ["Web Development", "Video Profil", "Publikasi Digital"],
  },
];

const intellectualProperties = [
  {
    index: "01",
    type: "Hak Cipta",
    status: "Diterima / Aktif",
    institution: "LPPM Universitas Negeri Surabaya",
    year: "2024",
    title: "Gerbang Logika NOR, NAND, XOR, XNOR dan Contoh Kasusnya",
    description:
      "Karya tulis/modul pembelajaran sistem digital mengenai gerbang logika turunan beserta contoh penerapannya. Diampu oleh LPPM UNESA dan terindeks pada portal SINTA.",
    creators:
      "Helena Kusuma Wardhani, Fathan Orvala, Faiz Ahmad Dien Al-Ghifary, Lelly Ayu Masruroh Iryani, Tora Rizal Pratama, Sattya Runa Pramudita, Randy Dinky Saputra, Javier Ferdinand Bernadine, Ronggo Alit, M.M., M.T., Durrotun Nashihin, M.Sc.",
    tags: ["Hak Cipta", "LPPM UNESA", "Terindeks SINTA", "Sistem Digital"],
  },
];

export default function ResearchLab() {
  return (
    <div className="min-h-screen bg-white text-black">
      <main id="main-content" className="pt-36 md:pt-44 pb-32 px-6 md:px-12 lg:px-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-35 pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Centered Monumental Header */}
          <div className="text-center max-w-3xl mx-auto mb-24 md:mb-32">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.15, ease: EASE_OUT_EXPO }}
              className="text-[11px] font-semibold tracking-[0.35em] text-gray-400 uppercase mb-6"
            >
              Publikasi Ilmiah
            </motion.p>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.045em] text-black leading-[0.95] mb-6">
              <TextReveal delay={0.08} className="justify-center">Research.</TextReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.25, ease: EASE_OUT_EXPO }}
              className="text-base md:text-lg text-gray-500 font-light leading-relaxed"
            >
              Artikel riset dan pengabdian masyarakat yang terbit pada jurnal terakreditasi{" "}
              <span className="inline-block bg-accent text-white px-1.5 py-0.5 font-medium leading-none">
                SINTA
              </span>{" "}
              lengkap dengan identitas{" "}
              <span className="inline-block bg-accent text-white px-1.5 py-0.5 font-medium leading-none">
                DOI
              </span>{" "}
              tercatat.
            </motion.p>
          </div>

          {/* Light Editorial Journal Index with real PDF article thumbnails */}
          <div className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {publications.map((pub, idx) => (
              <motion.article
                key={pub.doi}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12%" }}
                transition={{ duration: 1.25, delay: idx * 0.16, ease: EASE_OUT_EXPO }}
                className="group py-16 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Paper cover preview — magnetic */}
                <div className="md:col-span-4 flex justify-center md:justify-start">
                  <MagneticButton
                    strength={0.05}
                    href={pub.doiHref}
                    ariaLabel={`Baca artikel ${pub.title}`}
                  >
                    <div className="relative w-56 sm:w-64 aspect-[3/4] bg-[#f7f7f7] border border-black/[0.08] hover:border-black/40 rounded-sm shadow-[0_24px_55px_-20px_rgba(0,0,0,0.2)] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:rotate-[-1deg]">
                      <Image
                        src={pub.thumbnail}
                        alt={`Halaman pertama artikel ${pub.title}`}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                  </MagneticButton>
                </div>

                {/* Editorial metadata & summary */}
                <div className="md:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.18em] uppercase text-gray-400 mb-5">
                    <span className="font-mono text-black font-semibold">{pub.index}</span>
                    <span>·</span>
                    <span>{pub.journal}</span>
                    <span>·</span>
                    <span>{pub.date}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-black leading-snug mb-5 group-hover:translate-x-1 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                    {pub.title}
                  </h2>

                  <p className="text-base text-gray-600 font-light leading-[1.85] mb-7 max-w-2xl">
                    {pub.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {pub.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium text-gray-600 bg-[#f6f6f6] border border-black/[0.06]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <MagneticButton
                      strength={0.2}
                      href={pub.doiHref}
                      ariaLabel={`${pub.primaryLabel ?? "Baca Artikel (DOI)"} ${pub.doi}`}
                    >
                      <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-black text-white text-xs font-medium tracking-[0.12em] uppercase hover:bg-neutral-800 transition-colors">
                        <span>{pub.primaryLabel ?? "Baca Artikel (DOI)"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </MagneticButton>

                    {pub.secondaryHref && pub.secondaryLabel && (
                      <MagneticButton
                        strength={0.2}
                        href={pub.secondaryHref}
                        ariaLabel={pub.secondaryLabel}
                      >
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 border border-black/20 text-black text-xs font-medium tracking-[0.12em] uppercase hover:border-black transition-colors">
                          <span>{pub.secondaryLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      </MagneticButton>
                    )}

                    <span className="text-[11px] font-mono text-gray-400">
                      DOI: {pub.doi}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Intellectual Property (HKI) */}
          <section className="mt-28 md:mt-36">
            <div className="flex items-center gap-3 mb-10 pb-4 border-b border-black/[0.08]">
              <FileCheck2 className="w-4 h-4 text-black" />
              <h2 className="text-xs font-semibold tracking-[0.28em] uppercase text-black">
                Hak Kekayaan Intelektual (HKI)
              </h2>
            </div>

            <div className="divide-y divide-black/[0.08] border-b border-black/[0.08]">
              {intellectualProperties.map((item, idx) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 1.15, delay: idx * 0.12, ease: EASE_OUT_EXPO }}
                  className="py-10 md:py-14"
                >
                  <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.18em] uppercase text-gray-400 mb-5">
                    <span className="font-mono text-black font-semibold">{item.index}</span>
                    <span>·</span>
                    <span>{item.type}</span>
                    <span>·</span>
                    <span>{item.institution}</span>
                    <span>·</span>
                    <span>{item.year}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-black leading-snug mb-4 max-w-4xl">
                    {item.title}
                  </h3>

                  <p className="text-base text-gray-600 font-light leading-[1.85] mb-5 max-w-3xl">
                    {item.description}
                  </p>

                  <p className="text-xs text-gray-500 font-light leading-relaxed mb-7 max-w-4xl">
                    <span className="font-medium text-black">Pencipta:</span>{" "}
                    {item.creators}
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 text-xs font-medium text-white bg-accent">
                      {item.status}
                    </span>
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium text-gray-600 bg-[#f6f6f6] border border-black/[0.06]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
