// Shared metadata helper for App Router pages and route layouts.
import type { Metadata } from "next";

export const SITE_URL = "https://snuzz-pro.vercel.app";
export const SITE_NAME = "Snuzz Pro";
export const AUTHOR_NAME = "Arnob Mahmud";
export const AUTHOR_URL = "https://www.arnobmahmud.com";
export const AUTHOR_EMAIL = "contact@arnobmahmud.com";

const defaultDescription =
  "Never run out of snus again! Shop premium nicotine pouches from top brands like Klint, Velo, Loop, and Zyn. Choose from huge assortment of exclusive flavors, strengths, and nicotine levels. Best prices on market with free shipping. 4.47★ rating from 537+ reviews.";

export function createPageMetadata({
  title,
  description = defaultDescription,
  path = "/",
}: {
  title: string;
  description?: string;
  path?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: `${SITE_URL}/logo-black.svg`, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [`${SITE_URL}/logo-black.svg`],
    },
  };
}
