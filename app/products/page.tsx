// Server page: catalog metadata plus the static product array for the client list.
import type { Metadata } from "next";
import ProductPageClient from "@/components/ProductPage/ProductPageClient";
import { products, ProductData } from "@/scripts/data/products";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Products",
  description:
    "Browse the Snuzz Pro catalog of nicotine pouches with brand, flavour, strength, and price filters.",
  path: "/products",
});

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const filter = firstParam(params.filter);
  const search = firstParam(params.search) || "";

  return (
    <ProductPageClient
      products={products as ProductData[]}
      initialFilter={filter}
      initialSearch={search}
    />
  );
}
