import type { Metadata } from "next";

export const metadata: Metadata = {
  // Root layout title.template appends "| FORVALA", so don't repeat the brand here.
  title: "Executive Presentation Deck",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DeckLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
