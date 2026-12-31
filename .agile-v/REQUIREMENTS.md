# Requirements

As-built baseline for Cycle `C1`. These IDs describe current implemented behavior. They do not authorize remediations or new features.

Status values: `baseline` = observed in source; `proposed` = not approved.

## REQ-0001 — Product catalog browse, filter, sort, and detail

- Status: baseline
- Behavior: Shoppers can browse, filter, sort, and open product detail pages from static catalog data.
- Evidence: `app/products/page.tsx`, `app/product-detail/[slug]/page.tsx`, `components/HomePage/ProductsSection.tsx`, `components/ProductPage/ProductPageClient.tsx`, `scripts/data/products.ts`
- Notes: Live imports use `scripts/data/products.ts`. `data/products.ts` is not imported by application code.

## REQ-0002 — Cart add, update, remove, and local persistence

- Status: baseline
- Behavior: Cart items and applied promo persist in `localStorage`.
- Evidence: `context/CartContext.tsx`, `components/CartPage/CartPageComponents.tsx`, `components/CartSidebar/`

## REQ-0003 — Checkout UI with form validation and demo submit

- Status: baseline
- Behavior: Checkout collects delivery and payment form data with client validation, then shows a success alert. No order is persisted and no payment processor is called.
- Evidence: `app/checkout/page.tsx`, `components/Checkout/CheckoutForm.tsx`, `components/Checkout/PaymentMethods.tsx`

## REQ-0004 — Email OTP login

- Status: baseline
- Behavior: `POST /api/auth/send-otp` finds or creates a Prisma `User`, stores an OTP, and emails it. `POST /api/auth/verify-otp` compares the OTP and clears it on success.
- Evidence: `app/api/auth/send-otp/route.ts`, `app/api/auth/verify-otp/route.ts`, `components/LoginPage/LoginAuthOTP.tsx`, `prisma/schema.prisma`

## REQ-0005 — Educational dashboard gated by client flag

- Status: baseline
- Behavior: `/dashboard` shows educational videos when `localStorage.demo_authenticated === "true"`. Unauthenticated visitors are redirected to `/login` after hydration.
- Evidence: `app/dashboard/page.tsx`, `components/LoginPage/LoginAuthOTP.tsx`

## REQ-0006 — Language selection

- Status: baseline
- Behavior: UI language can be `en`, `pl`, `de`, or `cs`. `proxy.ts` reads `selectedLanguage` or `Accept-Language` and sets `x-initial-language`.
- Evidence: `proxy.ts`, `lib/i18n.ts`, `lib/translations.ts`, `context/LanguageContextNew.tsx`, `app/layout.tsx`

## REQ-0007 — Contact form email

- Status: baseline
- Behavior: `POST /api/contact` sends a support email and an auto-reply when required fields are present.
- Evidence: `app/contact/page.tsx`, `components/ContactPage/ContactForm.tsx`, `app/api/contact/route.ts`

## REQ-0008 — Homepage order-count display

- Status: baseline
- Behavior: Homepage stats call `GET /api/orders`, which returns a timestamp-derived counter. This is a display counter, not persisted orders.
- Evidence: `app/api/orders/route.ts`, `hooks/use-dynamic-stats.ts`
