/**
 * Single source of truth for contact + document links.
 * Prefer importing from here instead of hand-copying hrefs into components.
 */

/** Canonical production origin (www is the canonical host on Vercel). */
export const SITE_URL = "https://www.forvala.me";

/** Public CV PDF served from /public (deployed at https://www.forvala.me/cv-fathan-orvala.pdf) */
export const CV_URL = "/cv-fathan-orvala.pdf";

/** Combined portfolio document (works & case studies) */
export const PORTFOLIO_PDF_URL = "/portofolio-fathan-orvala.pdf";

export const EMAIL_ADDRESS = "fathanorvala1@gmail.com";

export const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com/in/fathan-orvala-8622a9326",
  github: "https://github.com/atangorp",
  instagram: "https://instagram.com/forvala_",
} as const;
