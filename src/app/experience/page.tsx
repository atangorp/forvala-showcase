import type { Metadata } from "next";
import ExperienceShowcase from "./ExperienceShowcase";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Pengalaman profesional Fathan Orvala — AI Trainer & Riset Komputasi di Yayasan Sagasitas Indonesia serta Desainer UI/UX di Diginesa.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return <ExperienceShowcase />;
}
