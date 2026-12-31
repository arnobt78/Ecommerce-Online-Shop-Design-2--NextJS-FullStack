"use client";

import { Toaster } from "sonner";

export function CartToaster() {
  return (
    <Toaster
      position="bottom-right"
      offset={16}
      mobileOffset={12}
      visibleToasts={1}
      closeButton={false}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "cart-toast-unstyled",
        },
      }}
    />
  );
}
