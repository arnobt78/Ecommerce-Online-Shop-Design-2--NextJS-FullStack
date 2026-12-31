"use client";

import Image from "next/image";
import type { CartItem } from "@/context/CartContext";

export function CartToastCard({
  item,
  actionLabel,
}: {
  item: Pick<
    CartItem,
    "productImage" | "productName" | "brand" | "flavor" | "glowColor"
  >;
  actionLabel: string;
}) {
  return (
    <div
      className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-2 shadow-lg min-w-[260px] max-w-[340px]"
      style={{ ["--glow-color" as string]: item.glowColor || "#3AF0F7" }}
    >
      <div className="can-image-glow relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-gray-50">
        {item.productImage ? (
          <Image
            src={item.productImage}
            alt={item.productName}
            width={56}
            height={56}
            className="h-full w-full object-contain"
          />
        ) : null}
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-gray-900">
          {item.productName}
        </p>
        <p className="truncate text-xs text-gray-500">
          {[item.brand, item.flavor].filter(Boolean).join(" · ")}
        </p>
        <p className="text-xs font-medium text-gray-700">{actionLabel}</p>
      </div>
    </div>
  );
}
