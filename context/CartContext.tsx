"use client";
// Cart state for the storefront. Items persist in localStorage and are
// reconciled against the current static catalog after hydration.
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  ReactNode,
} from "react";
import { toast } from "sonner";

import { products, type ProductData } from "@/scripts/data/products";
import { useLanguage } from "@/context/LanguageContextNew";
import { CartToastCard } from "@/components/CartToastCard";

const catalogBySlug = new Map(products.map((product) => [product.slug, product]));

function reconcileCartItems(storedItems: unknown): CartItem[] {
  if (!Array.isArray(storedItems)) return [];

  return storedItems.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const slug = "slug" in item && typeof item.slug === "string" ? item.slug : "";
    const quantity =
      "quantity" in item && typeof item.quantity === "number" ? item.quantity : 0;
    const current = catalogBySlug.get(slug);
    if (!current || quantity < 1) return [];
    return [{ ...current, quantity }];
  });
}

export interface CartItem extends ProductData {
  quantity: number;
}

type CartProductInput = Partial<ProductData> & {
  slug?: string;
  quantity?: number;
};

interface CartContextType {
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
  cartOpen: boolean;
  setCartOpen: React.Dispatch<React.SetStateAction<boolean>>;
  appliedPromo: string | null;
  setAppliedPromo: React.Dispatch<React.SetStateAction<string | null>>;
  addToCart: (product: CartProductInput, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeFromCart: (slug: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

function resolveProduct(product: CartProductInput): ProductData | null {
  if (!product.slug) return null;
  return catalogBySlug.get(product.slug) ?? null;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const previousCartRef = useRef<CartItem[]>([]);

  const showCartToast = (
    item: CartItem,
    action: "add" | "remove" | "increase" | "decrease"
  ) => {
    const actionKey = {
      add: "cart.toast.added",
      remove: "cart.toast.removed",
      increase: "cart.toast.increased",
      decrease: "cart.toast.decreased",
    }[action];

    toast.custom(
      () => <CartToastCard item={item} actionLabel={t(actionKey)} />,
      { unstyled: true, className: "cart-toast-unstyled" }
    );
  };

  const addToCart = (product: CartProductInput, quantity = 1) => {
    const catalogProduct = resolveProduct(product);
    if (!catalogProduct || quantity < 1) return;

    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.slug === catalogProduct.slug);
      if (existingItem) {
        const next = prev.map((item) =>
          item.slug === catalogProduct.slug
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
        const updated = next.find((item) => item.slug === catalogProduct.slug);
        if (updated) showCartToast(updated, "increase");
        return next;
      }
      const nextItem = { ...catalogProduct, quantity };
      showCartToast(nextItem, "add");
      return [...prev, nextItem];
    });
  };

  const updateQuantity = (slug: string, quantity: number) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.slug === slug);
      if (!existing) return prev;
      if (quantity < 1) {
        showCartToast(existing, "remove");
        return prev.filter((item) => item.slug !== slug);
      }
      const action = quantity > existing.quantity ? "increase" : "decrease";
      const next = prev.map((item) =>
        item.slug === slug ? { ...item, quantity } : item
      );
      const updated = next.find((item) => item.slug === slug);
      if (updated && quantity !== existing.quantity) {
        showCartToast(updated, action);
      }
      return next;
    });
  };

  const removeFromCart = (slug: string) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.slug === slug);
      if (existing) showCartToast(existing, "remove");
      return prev.filter((item) => item.slug !== slug);
    });
  };

  useEffect(() => {
    const storedItems = localStorage.getItem("cartItems");
    const storedPromo = localStorage.getItem("appliedPromo");

    if (storedItems) {
      try {
        const parsedItems = JSON.parse(storedItems);
        setCartItems(reconcileCartItems(parsedItems));
      } catch {
        // If parsing fails, keep empty array
      }
    }

    if (storedPromo) {
      try {
        const parsedPromo = JSON.parse(storedPromo);
        setAppliedPromo(parsedPromo);
      } catch {
        // If parsing fails, keep null
      }
    }

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }
  }, [cartItems, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      if (appliedPromo) {
        localStorage.setItem("appliedPromo", JSON.stringify(appliedPromo));
      } else {
        localStorage.removeItem("appliedPromo");
      }
    }
  }, [appliedPromo, isHydrated]);

  useEffect(() => {
    if (isHydrated && appliedPromo) {
      if (cartItems.length === 0) {
        setAppliedPromo(null);
        return;
      }

      const previousCart = previousCartRef.current;
      const currentCart = cartItems;

      if (previousCart.length === 0) {
        previousCartRef.current = [...currentCart];
        return;
      }

      const previousSlugs = previousCart.map((item) => item.slug).sort();
      const currentSlugs = currentCart.map((item) => item.slug).sort();

      const itemsChanged =
        JSON.stringify(previousSlugs) !== JSON.stringify(currentSlugs);

      if (itemsChanged) {
        setAppliedPromo(null);
      }

      previousCartRef.current = [...currentCart];
    }
  }, [cartItems, isHydrated, appliedPromo]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        cartOpen,
        setCartOpen,
        appliedPromo,
        setAppliedPromo,
        addToCart,
        updateQuantity,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
