// Server product-detail route. generateMetadata looks up the slug in the static catalog.
import type { Metadata } from "next";
import { products } from "@/scripts/data/products";
import { ProductDetailLayout } from "@/components/ProductDetailPage/ProductDetailLayout";
import { ProductProvider } from "@/context/ProductContext";
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return createPageMetadata({
      title: "Product not found",
      description: "The requested Snuzz Pro product could not be found.",
      path: `/product-detail/${slug}`,
    });
  }

  return createPageMetadata({
    title: product.productName,
    description: `${product.productName} by ${product.brand}. ${product.strength} strength nicotine pouch from the Snuzz Pro demo catalog.`,
    path: `/product-detail/${slug}`,
  });
}

export default async function ProductDetailSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // Restore product image and title only
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <h1>Product not found</h1>
      </div>
    );
  }
  return (
    <ProductProvider>
      <ProductDetailLayout product={product} slug={slug} />
    </ProductProvider>
  );
}
