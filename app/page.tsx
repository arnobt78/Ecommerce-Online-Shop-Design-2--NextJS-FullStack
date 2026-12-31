// Home route stays a server component so metadata can be exported.
// Interactive storefront sections live in HomeClient.
import type { Metadata } from "next";
import HomeClient from "@/components/HomePage/HomeClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Home",
  description:
    "Discover Snuzz Pro, a demo nicotine pouch storefront with featured products, reviews, and multi-language shopping.",
  path: "/",
});

export default function Home() {
  return <HomeClient />;
}
