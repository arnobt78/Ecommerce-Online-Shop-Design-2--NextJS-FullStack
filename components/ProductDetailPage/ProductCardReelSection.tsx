"use client";

import React from "react";
import { ProductData } from "@/scripts/data/products";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { SingleProductCard } from "@/components/ProductCard/SingleProductCard";
import { useProductContext } from "@/context/ProductContext";
import { InfiniteFilmReel } from "@/components/InfiniteFilmReel";

interface ProductReelCardProps {
  product: any;
  onProductClick?: (product: any) => void;
  products: any[];
}
const ProductReelCard: React.FC<ProductReelCardProps> = ({ product }) => {
  const { addToCart, setCartOpen } = useCart();
  const { setSharedProduct } = useProductContext();
  const handleAddToCart = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    e?.preventDefault();
    addToCart(product, 1);
    setCartOpen(true);
  };

  const slug = product.slug;
  return (
    <div className="w-full flex justify-center">
      <Link
        href={`/product-detail/${slug}`}
        prefetch={true}
        className="w-full flex justify-center cursor-pointer"
        aria-label={`View details for ${product.productName}`}
        onClick={() => {
          setSharedProduct(product);
        }}
      >
        <SingleProductCard {...product} addToCart={handleAddToCart} />
      </Link>
    </div>
  );
};

interface ProductReelGridProps {
  products: any[];
  onProductClick?: (product: any) => void;
}

const ProductReelGrid: React.FC<ProductReelGridProps> = ({
  products,
  onProductClick,
}) => {
  return (
    <div className="relative w-full flex flex-row items-center justify-center max-w-7xl min-h-[340px] sm:min-h-[400px] overflow-visible">
      <InfiniteFilmReel>
        {products.map((product, idx) => (
          <div
            className="flex justify-center w-[45vw] min-w-[45vw] max-w-[45vw] sm:w-[248px] sm:min-w-[248px]"
            key={product.slug || idx}
          >
            <ProductReelCard
              product={product}
              onProductClick={onProductClick}
              products={products}
            />
          </div>
        ))}
      </InfiniteFilmReel>
    </div>
  );
};

interface ProductCardReelSectionProps {
  products?: any[];
  onProductClick?: (product: any) => void;
}

export const ProductCardReelSection: React.FC<ProductCardReelSectionProps> = ({
  products,
  onProductClick,
}) => {
  const productsToUse: ProductData[] = Array.isArray(products) ? products : [];

  if (!productsToUse.length) {
    return (
      <div className="relative w-full flex flex-row items-center justify-center max-w-7xl min-h-[340px] sm:min-h-[400px]" />
    );
  }

  return (
    <ProductReelGrid products={productsToUse} onProductClick={onProductClick} />
  );
};
