"use client";

import { Button } from "@/components/ui/button";
import { ShoppingCart, ShoppingBag, ShoppingBasket, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import CartSidebarItem from "@/components/CartSidebar/CartSidebarItemCard";
import { useLanguage } from "@/context/LanguageContextNew";

export default function CartSidebarLayout() {
  const { t } = useLanguage();
  const { cartOpen, setCartOpen, cartItems, updateQuantity, removeFromCart } =
    useCart();

  function parsePrice(price: string | undefined) {
    if (!price) return 0;
    const cleaned = price.replace(/[^0-9,.-]+/g, "").replace(",", ".");
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  }

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const priceStr =
        typeof item.salePrice === "string" && item.salePrice.trim().length > 0
          ? item.salePrice
          : item.originalPrice;
      const price = parsePrice(priceStr);
      return total + price * item.quantity;
    }, 0);
  };

  const summaryDelayMs = 300 + cartItems.length * 50;

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden ${
        cartOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!cartOpen}
      inert={!cartOpen}
    >
      <div
        className={`cart-sidebar-overlay absolute inset-0 bg-black/50 backdrop-blur-sm ${
          cartOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={() => setCartOpen(false)}
      ></div>

      <div
        className={`cart-sidebar-panel absolute right-0 top-0 h-full w-full sm:max-w-md bg-white shadow-2xl ${
          cartOpen ? "is-open" : ""
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-200 bg-gradient-to-r from-[#3AF0F7]/10 to-[#8ef7fb]/10 backdrop-blur-sm">
            <div className="flex items-center space-x-2 md:space-x-3">
              <div className="w-8 md:w-10 h-8 md:h-10 bg-gradient-to-r from-[#3AF0F7] to-[#8ef7fb] rounded-full flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <h2 className="text-lg md:text-xl font-semibold text-gray-900">
                {t("cart.shoppingCart")}
              </h2>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCartOpen(false)}
              className="hover:bg-gray-200 rounded-full transition-all duration-300 hover:scale-110 flex items-center justify-center w-10 h-10 text-gray-600"
            >
              <X className="!w-6 sm:!w-7 !h-6 sm:!h-7" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-0 sm:p-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            {cartItems.length === 0 ? (
              <div
                key={cartOpen ? "empty-open" : "empty-closed"}
                className={`text-center py-8 md:py-12 ${
                  cartOpen ? "cart-sidebar-stagger" : ""
                }`}
              >
                <div className="w-20 md:w-24 h-20 md:h-24 bg-gradient-to-br from-[#3AF0F7]/20 to-[#8ef7fb]/20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <ShoppingCart className="w-10 md:w-12 h-10 md:h-12 text-gray-300" />
                </div>
                <p className="text-gray-500 text-base md:text-lg font-semibold mb-2">
                  {t("cart.empty")}
                </p>
              </div>
            ) : (
              <div className="flex flex-col">
                {cartItems.map((item, index) => (
                  <div
                    key={`${item.slug}-${cartOpen ? "open" : "closed"}`}
                    style={{
                      animationDelay: cartOpen
                        ? `${300 + index * 50}ms`
                        : "0ms",
                    }}
                    className={`${
                      cartOpen ? "cart-sidebar-stagger" : ""
                    } border-b border-gray-200 last:border-b-0`}
                  >
                    <CartSidebarItem
                      item={item}
                      updateQuantity={updateQuantity}
                      removeFromCart={removeFromCart}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {cartItems.length > 0 && (
            <div
              key={cartOpen ? "summary-open" : "summary-closed"}
              className={`border-t border-gray-200 p-4 bg-gradient-to-r from-gray-50 to-white backdrop-blur-sm ${
                cartOpen ? "cart-sidebar-summary" : ""
              }`}
              style={{
                animationDelay: cartOpen ? `${summaryDelayMs}ms` : "0ms",
              }}
            >
              <div className="flex justify-between items-center px-3 sm:px-4">
                <span className="text-base sm:text-lg font-semibold text-gray-900">
                  {t("cart.subtotal")}
                </span>
                <span className="text-xl sm:text-2xl font-bold text-gray-900">
                  € {getTotalPrice().toFixed(2)}
                </span>
              </div>
              <Link
                href="/cart"
                prefetch={true}
                className="max-w-sm w-full flex flex-row justify-center items-center py-3 px-6 bg-blue-600 shadow-sm rounded-md relative transition-all duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 mx-auto mt-4"
                style={{ minHeight: 40, borderRadius: 6 }}
                onClick={() => setCartOpen(false)}
              >
                <span
                  className="font-medium text-[16px] leading-6 text-white flex items-center"
                  style={{ height: 24, maxWidth: 350 }}
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  {t("cart.checkout")}
                </span>
              </Link>
              <div className="flex flex-row justify-center items-center mt-4 space-x-2">
                <span className="flex items-center text-[14px] leading-5 text-gray-600">
                  {t("cart.or")}
                </span>
                <Link
                  href="/products"
                  prefetch={true}
                  className="flex items-center text-[14px] leading-5 font-medium text-blue-600 hover:text-blue-500"
                  style={{ height: 20, minWidth: 168 }}
                  onClick={() => setCartOpen(false)}
                >
                  <ShoppingBasket className="w-4 h-4 mr-1" />
                  {t("cart.continueShopping")}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
