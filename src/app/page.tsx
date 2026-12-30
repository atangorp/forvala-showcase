import type { Metadata } from "next";
import { Hero } from "@/components/ui/Hero";
import { Ethos } from "@/components/ui/Ethos";
import { Stats } from "@/components/ui/Stats";
import { Experience } from "@/components/ui/Experience";
import { Research } from "@/components/ui/Research";
import { Projects } from "@/components/ui/Projects";
import { TechStack } from "@/components/ui/TechStack";
import { Certifications } from "@/components/ui/Certifications";
import { Footer } from "@/components/ui/Footer";

export const metadata: Metadata = {
  title: {
    absolute: "Forvala",
  },
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main id="main-content" className="bg-white min-h-screen">
      <Hero />
      <Ethos />
      <Stats />
      <Experience />
      <Research />
      <Projects />
      <TechStack />
      <Certifications />
      <Footer />
    </main>
  );
}
