import type { Metadata } from "next";
import DesignShowcase from "./DesignShowcase";

export const metadata: Metadata = {
  title: "Design",
  description:
    "Brand identity, logo evolution, product marks, and visual systems designed by Fathan Orvala — including the Forvala R01 identity and VALA-STAR mascot.",
  alternates: { canonical: "/design" },
  openGraph: {
    title: "Design | FORVALA",
    description:
      "Logo design, brand systems, and visual identity work crafted by Fathan Orvala.",
    url: "https://www.forvala.me/design",
    type: "website",
  },
};

export default function DesignPage() {
  return <DesignShowcase />;
}
