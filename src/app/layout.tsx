import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import dynamic from "next/dynamic";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Header } from "@/components/ui/Header";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Preloader } from "@/components/ui/Preloader";
import { OrientationNotice } from "@/components/ui/OrientationNotice";
import { ForvalaCompanion } from "@/components/ui/ForvalaCompanion";

const ChatWidget = dynamic(
  () => import("@/components/ui/ChatWidget").then((mod) => mod.ChatWidget)
);

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.forvala.me"),
  title: {
    default: "Forvala",
    template: "%s | Forvala",
  },
  description:
    "Portfolio of Fathan Orvala — Informatics Engineering student at UNESA focusing on web development, UI/UX design, and workflow automation.",
  keywords: ["portfolio", "informatics engineering", "web development", "UI/UX", "n8n", "workflow automation", "AWS PartyRock", "AWS Kiro", "Fathan Orvala", "Forvala"],
  authors: [{ name: "Fathan Orvala", url: "https://www.forvala.me" }],
  creator: "Fathan Orvala",
  // Icons are generated automatically from src/app/icon.png, apple-icon.png
  // and favicon.ico — no manual `icons` block needed.
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Forvala",
    description: "Informatics Engineering student at UNESA focusing on web development, UI/UX design, and workflow automation.",
    siteName: "Forvala",
    locale: "en_US",
    type: "website",
    // og:image comes from the src/app/opengraph-image.png file convention.
  },
  twitter: {
    card: "summary_large_image",
    title: "Forvala",
    description: "Informatics Engineering student at UNESA focusing on web development, UI/UX design, and workflow automation.",
    creator: "@fathanorvala",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.forvala.me/#person",
  name: "Fathan Orvala",
  alternateName: "FORVALA",
  url: "https://www.forvala.me",
  email: "mailto:fathanorvala1@gmail.com",
  image: "https://www.forvala.me/opengraph-image.png",
  jobTitle: ["Web Developer", "UI/UX Designer", "AI Trainer"],
  description:
    "Informatics Engineering student at UNESA focusing on web development, UI/UX design, and event-driven workflow automation, with experience as an AI trainer and SINTA-accredited author.",
  sameAs: [
    "https://github.com/atangorp",
    "https://linkedin.com/in/fathan-orvala-8622a9326",
    "https://instagram.com/forvala_",
  ],
  knowsAbout: [
    "Web Development",
    "UI/UX Design",
    "Next.js",
    "Laravel",
    "n8n Workflow Automation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-sans bg-[#F9F9F9] text-[#0A0A0A] antialiased relative selection:bg-black selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-black focus:text-white focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        <Preloader />
        <OrientationNotice />
        <CustomCursor />
        <ForvalaCompanion />
        <SmoothScroll>
          <Header />
          {children}
        </SmoothScroll>
        <ChatWidget />
      </body>
    </html>
  );
}
