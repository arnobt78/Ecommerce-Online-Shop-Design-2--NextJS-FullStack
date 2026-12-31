import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Snuzz PRO",
  description:
    "Explore Snuzz PRO, the educational subscription demo with course highlights and a free-trial login path.",
  path: "/pro",
});

export default function ProLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
