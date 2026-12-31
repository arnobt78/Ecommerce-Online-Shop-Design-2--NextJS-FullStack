import { ProductData } from "@/scripts/data/products";

// Server-side product selection and shuffling
export function getRelatedProducts(
  currentProduct: ProductData,
  products: ProductData[]
): ProductData[] {
  if (!currentProduct) return [];
  // Filter related products by productName, brand, or flavor
  const relatedProducts: ProductData[] = products.filter(
    (p) =>
      p.slug !== currentProduct.slug &&
      ((currentProduct.productName &&
        p.productName &&
        p.productName
          .toLowerCase()
          .includes(currentProduct.productName.toLowerCase())) ||
        (currentProduct.brand &&
          p.brand &&
          p.brand.toLowerCase() === currentProduct.brand.toLowerCase()) ||
        (currentProduct.flavor &&
          p.flavor &&
          p.flavor.toLowerCase() === currentProduct.flavor.toLowerCase()))
  );
  // Always fill the reel: related products first, then random others (excluding current and already shown)
  const alreadyShownSlugs = new Set<string>([
    ...relatedProducts.map((p) => p.slug),
    currentProduct.slug,
  ]);
  const restProducts = products.filter((p) => !alreadyShownSlugs.has(p.slug));
  // Seeded shuffle keeps SSR and client reel order identical for first paint.
  let seed = 2166136261;
  for (let i = 0; i < currentProduct.slug.length; i++) {
    seed ^= currentProduct.slug.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  seed = seed >>> 0;
  const nextRandom = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = restProducts.length - 1; i > 0; i--) {
    const j = Math.floor(nextRandom() * (i + 1));
    [restProducts[i], restProducts[j]] = [restProducts[j], restProducts[i]];
  }
  // Combine related + random others
  return [...relatedProducts, ...restProducts];
}
