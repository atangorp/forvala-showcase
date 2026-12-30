import type { Metadata } from "next";
import ResearchLab from "./ResearchLab";

export const metadata: Metadata = {
  title: "Research & Publications",
  description:
    "SINTA-indexed publications and applied research by Fathan Orvala — academic service automation, workflow architectures, and community digitalization studies.",
  alternates: { canonical: "/research" },
  openGraph: {
    title: "Research & Publications | FORVALA",
    description:
      "Published academic work and research benchmarks from the FORVALA lab.",
    url: "https://www.forvala.me/research",
    type: "website",
  },
};

export default function ResearchPage() {
  return <ResearchLab />;
}
