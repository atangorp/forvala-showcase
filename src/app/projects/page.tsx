import type { Metadata } from "next";
import ProjectsCatalog from "./ProjectsCatalog";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Catalog of web, mobile, desktop, and workflow automation systems built by Fathan Orvala.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | FORVALA",
    description:
      "Web, software, and workflow automation projects engineered from concept to release.",
    url: "https://www.forvala.me/projects",
    type: "website",
  },
};

export default function ProjectsPage() {
  return <ProjectsCatalog />;
}
