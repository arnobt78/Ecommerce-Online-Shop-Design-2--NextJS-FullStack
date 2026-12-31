"use client";

import React from "react";
import Link from "next/link";
// ProductGridEmpty component
const ProductGridEmpty: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="col-span-full flex flex-col items-center justify-center w-full min-h-[180px] py-8">
      <span className="text-lg sm:text-xl font-semibold text-gray-500 text-center">
        {t("products.noProducts")}
      </span>
    </div>
  );
};

// ListProductCardItem component
import { SingleProductCard } from "./SingleProductCard";
interface ListProductCardItemProps {
  product: any;
  idx: number;
  columns: number;
  revealed: boolean;
  handleAddToCart: (product: any) => void;
}
function ListProductCardItem({
  product,
  idx,
  columns,
  revealed,
  handleAddToCart,
}: ListProductCardItemProps) {
  const href = product.slug ? `/product-detail/${product.slug}` : "/products";
  const col = idx % columns;
  const row = Math.floor(idx / columns);

  return (
    <div
      className={`w-full product-card-stagger ${revealed ? "is-playing" : ""}`}
      style={{
        ["--stagger-i" as string]: row * columns + col,
        animationDelay: `${row * 140 + col * 90}ms`,
      }}
    >
      <Link
        href={href}
        prefetch={true}
        className="block w-full"
        aria-label={`View details for ${product.productName || product.name || "product"}`}
      >
        <SingleProductCard
          {...product}
          addToCart={(e) => {
            if (e && e.stopPropagation) e.stopPropagation();
            if (e && e.preventDefault) e.preventDefault();
            handleAddToCart(product);
          }}
        />
      </Link>
    </div>
  );
}

// ProductGrid component
interface ProductGridProps {
  products: any[];
  handleAddToCart: (product: any) => void;
}

function useGridColumns() {
  const [columns, setColumns] = React.useState(5);

  React.useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      setColumns(width >= 1024 ? 5 : width >= 768 ? 4 : width >= 640 ? 3 : 2);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return columns;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  handleAddToCart,
}) => {
  const columns = useGridColumns();
  const gridRef = React.useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = React.useState(false);
  const productKey = products
    .map((product) => product.slug || product.id || product.productName)
    .join("|");

  React.useEffect(() => {
    setRevealed(false);
    const node = gridRef.current;
    if (!node) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [productKey]);

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-2 gap-y-2 sm:gap-x-4 sm:gap-y-4 justify-items-center w-full max-w-7xl pt-4 sm:pt-4 overflow-visible"
    >
      {products.length > 0 ? (
        products.map((product, idx) => (
          <ListProductCardItem
            key={product.id || idx}
            product={product}
            idx={idx}
            columns={columns}
            revealed={revealed}
            handleAddToCart={handleAddToCart}
          />
        ))
      ) : (
        <ProductGridEmpty />
      )}
    </div>
  );
};
import { useProductPagination } from "./useProductPagination";
import { Pagination } from "../Pagination/Pagination";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContextNew";

interface ListProductCardProps {
  products: any[];
  addToCart?: (product: any) => void;
}

export const ListProductCard: React.FC<ListProductCardProps> = ({
  products,
  addToCart: addToCartProp,
}) => {
  // Use products as-is, do not re-sort. Parent controls sort order.

  // Always show 40 products per page on all screen sizes
  const [perPage, setPerPage] = React.useState(40);

  const { page, setPage, totalPages, paginated } = useProductPagination(
    products,
    perPage
  );

  // Reset to page 1 whenever products change (sort/filter)
  React.useEffect(() => {
    setPage(1);
  }, [products, setPage]);
  const { addToCart } = useCart();
  // Use the provided addToCart or fallback to global context
  // Helper to parse price string (e.g., "€ 3,60") to number (3.60)
  function parsePrice(price: any) {
    if (typeof price === "number") return price;
    if (typeof price === "string") {
      const cleaned = price.replace(/[^0-9,.-]+/g, "").replace(",", ".");
      const num = parseFloat(cleaned);
      return isNaN(num) ? 0 : num;
    }
    return 0;
  }

  // Helper to get a unique id for a product (fallback to name+brand+image if missing)
  function getProductId(product: any) {
    if (typeof product.id === "number" || typeof product.id === "string")
      return product.id;
    return `${product.name || product.productName}_${product.brand}_${
      product.image || product.productImage
    }`;
  }

  // ...existing code...
  const handleAddToCart =
    addToCartProp ||
    ((product: any) => {
      addToCart(product, 1);
    });

  // Scroll to top of page when pagination changes
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  return (
    <div className="flex flex-col items-center w-full">
      <ProductGrid products={paginated} handleAddToCart={handleAddToCart} />
      {totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
};
