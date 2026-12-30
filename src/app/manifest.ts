import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FORVALA | Fathan Orvala",
    short_name: "FORVALA",
    description:
      "Portfolio of Fathan Orvala — Informatics Engineering student focusing on web development, UI/UX design, and workflow automation.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0a0a0a",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
    categories: ["portfolio", "technology", "education"],
  };
}
