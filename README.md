# Snuzz Pro | E-Commerce Online Shop Design 2 - Next.js, Typescript, PostgreSQL, Stripe FullStack Project (including i18n, Iframe, OTP Auth, Educational Video Dashboard, SaaS Subscription System)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-16.5.3-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.1-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-38B2AC)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-8.0.2-2D3748)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1)](https://www.postgresql.org/)
[![i18next](https://img.shields.io/badge/i18next-27.2.17-purple)](https://www.i18next.com/)
[![Node.js](https://img.shields.io/badge/Node.js-26.x-339933)](https://nodejs.org/)
[![Zod](https://img.shields.io/badge/Zod-4.6.7-3E67B1)](https://zod.dev/)

Snuzz Pro is a Next.js 16 learning storefront for nicotine pouches and snus. You can browse a 30-product catalog, add items to a cart, try a demo checkout, switch among four languages, log in with an email one-time code, and open an educational video dashboard. The project is meant for study, teaching, and reuse: each page, API route, and shared component is small enough to read and copy into another app.

This repository is a demo. Checkout does not charge a card, and dashboard access is a client-side demo flag after OTP login. Treat it as a teaching project, not a production shop.

- **Live Demo:** [https://snuzz-pro.vercel.app/](https://snuzz-pro.vercel.app/)
- **Security:** [SECURITY.md](SECURITY.md)
- **Author:** [Arnob Mahmud](https://www.arnobmahmud.com) · [contact@arnobmahmud.com](mailto:contact@arnobmahmud.com)

![Screenshot 2026-12-31 at 14 51 59](https://github.com/user-attachments/assets/9782cecb-ad9a-490a-ad82-6c7576b085a2)
![Screenshot 2026-12-31 at 14 52 21](https://github.com/user-attachments/assets/55dd948f-f455-4d90-bfff-e90d93a84d76)
![Screenshot 2026-12-31 at 14 52 36](https://github.com/user-attachments/assets/ecbf53e1-3c3f-4891-a67e-0ef887b720fb)
![Screenshot 2026-12-31 at 14 53 30](https://github.com/user-attachments/assets/71133188-09de-46a7-8810-7e17bee7ce91)
![Screenshot 2026-12-31 at 14 54 01](https://github.com/user-attachments/assets/8d62bcba-25e9-406a-b149-0b3308a30999)
![Screenshot 2026-12-31 at 14 54 26](https://github.com/user-attachments/assets/e5e015d4-54e4-4f61-a101-6e5a509ec4b7)
![Screenshot 2026-12-31 at 14 54 38](https://github.com/user-attachments/assets/f85d802d-1747-4b3a-be8e-8a769d915f26)
![Screenshot 2026-12-31 at 14 54 57](https://github.com/user-attachments/assets/cd05e263-3cf3-4938-bacd-5074c16b260e)
![Screenshot 2026-12-31 at 14 55 11](https://github.com/user-attachments/assets/55916f14-9818-4192-911f-041a443a21d0)
![Screenshot 2026-12-31 at 14 55 44](https://github.com/user-attachments/assets/28da6dea-5337-4f54-a9ca-49e559423bce)
![Screenshot 2026-12-31 at 14 55 56](https://github.com/user-attachments/assets/f0f4237b-a45b-4ddf-96fb-96700faf4fc5)
![Screenshot 2026-12-31 at 14 56 20](https://github.com/user-attachments/assets/c9bc5886-2eb9-4706-b159-c7eb018fec85)

## Table of Contents

- [Project Summary](#project-summary)
- [How to Use This Project](#how-to-use-this-project)
- [Tech Stack](#tech-stack)
- [Keywords and Libraries](#keywords-and-libraries)
- [Project Structure](#project-structure)
- [Features and Functionality](#features-and-functionality)
- [Page Walkthrough](#page-walkthrough)
- [Demo Login](#demo-login)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Routes and Pages](#routes-and-pages)
- [Components and Reuse](#components-and-reuse)
- [State Management](#state-management)
- [Internationalization](#internationalization)
- [Backend and Data](#backend-and-data)
- [SEO, Motion, and Product Images](#seo-motion-and-product-images)
- [Security](#security)
- [Conclusion](#conclusion)
- [License](#license)

---

## Project Summary

Snuzz Pro shows how a modern App Router shop can be built from reusable pieces. Server pages own metadata and first HTML. Client components own clicks, forms, cart state, and language switching. The catalog is a static TypeScript array with local images, so the shop can run without a product database. PostgreSQL and SMTP are needed only when you want OTP login or the contact form to send mail.

What you can study here:

- Next.js App Router pages, layouts, and Route Handlers
- A cart that survives refresh through `localStorage`
- Email OTP login stored on a Prisma `User` record
- Four-language copy with i18next
- Form checks with React Hook Form and Zod
- An educational dashboard that embeds course videos in iframes

---

## How to Use This Project

Use the live demo if you only want to click through the shop. Clone the repo if you want to read the code, change products, or reuse a component.

Suggested learning path:

1. Open the [live demo](https://snuzz-pro.vercel.app/) and visit Home, Shop, a product page, Cart, and Checkout.
2. Switch language from the footer selector and watch labels change.
3. Add a product, change quantity, apply promo code `SAVE30`, and open checkout.
4. Open `/pro`, then `/login`, and follow the OTP steps if SMTP and the database are configured.
5. Read `app/`, `components/`, `context/`, and `app/api/` in that order.
6. Copy one pattern, such as the cart context or a product card, into another project.

The storefront, cart, catalog, and language switch work without environment variables. OTP mail and the contact form need the optional `.env` values described later.

---

## Tech Stack

| Layer | Technology | Role in this project |
| --- | --- | --- |
| Framework | Next.js 16.5.3 App Router | Pages, layouts, metadata, and API routes |
| Language | TypeScript 5.9.3 | Typed catalog, cart items, and form data |
| UI | React 19.3.1 | Client interactivity |
| Styling | Tailwind CSS 4.3.5 | Layout, spacing, and responsive design |
| UI primitives | Radix UI | Dialogs, selects, labels, and related controls |
| Icons | Lucide React | Navbar, cart, and form icons |
| Data and API | Prisma 8.0.2 and PostgreSQL | Users and OTP codes |
| Client state | React Context | Cart, language, and selected product |
| Server-state cache | TanStack Query 5.109.0 | Catalog queries keyed by catalog version |
| i18n | i18next 27.2.17 and react-i18next | English, Polish, German, and Czech copy |
| Forms | React Hook Form, Zod 4.6.7 | Checkout and contact validation |
| Email | Nodemailer | OTP and contact messages over SMTP |
| Toasts | Sonner | Cart add, remove, and quantity messages |
| Runtime | Node.js 26.x | Local and declared engine version |
| Hosting | Vercel | Live demo deployment |

The project title mentions Stripe because the checkout page includes a payment-method interface. This demo does not include a Stripe SDK and does not process real card payments.

---

## Keywords and Libraries

Short meanings for the main terms and packages:

- **Next.js**: React framework for routes, server rendering, and API handlers.
- **App Router**: Next.js folder-based routing under `app/`.
- **React**: Library for building UI from components.
- **TypeScript**: JavaScript with types, used across pages and helpers.
- **Tailwind CSS**: Utility classes for styling without separate CSS files for every component.
- **Prisma**: Database toolkit. This app uses Prisma 8 with a committed contract in `lib/prisma/`.
- **PostgreSQL**: Relational database that stores users and OTP codes.
- **OTP**: One-time password. Here it is a 6-digit email code.
- **i18n**: Internationalization. The same screen can show English, Polish, German, or Czech text.
- **i18next**: Translation engine that looks up keys such as `nav.shop`.
- **TanStack Query**: Cache for catalog reads so filters and lists share one product source.
- **Zod**: Schema library that checks form values before submit.
- **React Hook Form**: Form state helper used on checkout.
- **Nodemailer**: Node library that sends email through SMTP.
- **SMTP**: Protocol used to send OTP and contact mail.
- **localStorage**: Browser storage used for the cart and the demo login flag.
- **Route Handler**: Next.js API file under `app/api/` that responds to HTTP requests.
- **Server Component**: Component that renders on the server and can export metadata.
- **Client Component**: Component marked with `"use client"` for clicks, state, and browser APIs.
- **Radix UI**: Unstyled accessible primitives wrapped by `components/ui/`.
- **Sonner**: Toast library used for cart feedback.
- **Embla Carousel**: Carousel engine used by product and review reels.
- **Vercel Analytics**: Optional traffic analytics on the deployed site.

Other packages you will see in `package.json`:

- **axios**: HTTP client used by the hero order-count hook.
- **react-countup**: Animated numbers on the home hero.
- **clsx** and **tailwind-merge**: Helpers for combining class names.
- **class-variance-authority**: Variant helper for UI buttons and badges.
- **dotenv**: Loads `.env` for Prisma config.
- **pg**: PostgreSQL driver used with Prisma.

---

## Project Structure

```bash
ecommerce-snuzz/
├── app/                         # App Router pages, layouts, and API routes
│   ├── layout.tsx               # Root layout, providers, metadata
│   ├── page.tsx                 # Home server page
│   ├── products/                # Catalog listing
│   ├── product-detail/[slug]/   # Product detail by slug
│   ├── cart/                    # Cart page and metadata layout
│   ├── checkout/                # Checkout page and metadata layout
│   ├── login/                   # OTP login
│   ├── dashboard/               # Educational video dashboard
│   ├── pro/                     # snuzz PRO landing page
│   ├── contact/                 # Contact form and FAQ
│   ├── terms/                   # Terms page
│   ├── not-found.tsx            # Missing-route page
│   └── api/
│       ├── auth/send-otp/       # Create or refresh an OTP
│       ├── auth/verify-otp/     # Check an OTP
│       ├── contact/             # Contact email
│       └── orders/              # Hero "orders today" count
├── components/                  # Storefront, cart, checkout, dashboard UI
│   ├── Navbar/                  # Search, cart, mobile menu, hero colors
│   ├── Footer/                  # Footer links and language selector
│   ├── HomePage/                # Hero, product preview, home client
│   ├── ProductCard/             # Grid and list product cards
│   ├── ProductPage/             # Catalog filters and sorting
│   ├── ProductDetailPage/       # Detail layout, quantity, related reel
│   ├── CartSidebar/             # Slide-out cart
│   ├── CartPage/                # Full cart page
│   ├── Checkout/                # Checkout form, summary, payment UI
│   ├── LoginPage/               # Email and OTP steps
│   ├── DashboardPage/           # Course videos, settings, layout switch
│   ├── ContactPage/             # Contact form and FAQ
│   ├── LanguageSelector/        # Language menu
│   ├── Review/                  # Review reel
│   ├── ui/                      # Shared buttons, inputs, dialogs
│   └── RevealOnScroll.tsx       # Scroll reveal helper
├── context/                     # Cart, language, product, React Query
├── hooks/                       # Catalog, stats, media, toast helpers
├── lib/                         # Database, i18n, SEO, language cookie
├── scripts/data/products.ts     # 30-product catalog
├── data/reviews.ts              # Static review copy
├── prisma/schema.prisma         # User, Subscription, OrderCounter
├── lib/prisma/                  # Generated Prisma 8 contract
├── public/product-images/       # Local product can images
├── proxy.ts                     # Language cookie and header handling
├── .env.example                 # Public environment template
└── package.json
```

`app/` decides the URL. `components/` draws the screen. `context/` shares cart and language. `lib/` holds helpers. `app/api/` is the backend.

---

## Features and Functionality

- **Home**: Hero, live-style order count, featured products, and reviews.
- **Catalog**: 30 products with brand, flavour, strength, search, and sort.
- **Product detail**: Pack size, quantity, add to cart, buy now, related products, and reviews.
- **Cart**: Sidebar and full cart page, quantity controls, remove, and promo code `SAVE30`.
- **Checkout**: Delivery form, payment-method UI, and Zod checks. No real charge is made.
- **Search**: Navbar search matches catalog names and opens product results.
- **i18n**: English, Polish, German, and Czech, saved in a cookie and `localStorage`.
- **OTP login**: Email, 6-digit code, then the educational dashboard.
- **Dashboard**: Course list, iframe videos, settings, previous/next, and logout.
- **Contact**: Name, email, order number, and message, sent through SMTP.
- **FAQ**: Expandable answers on the contact page.
- **Responsive chrome**: Desktop navbar hides after scroll; mobile keeps a burger menu.
- **Motion**: Scroll reveal, product-card stagger, and reduced-motion-safe animation.

Important demo limits:

- Cart and promo state live in the browser, not in PostgreSQL.
- Dashboard access uses `localStorage.demo_authenticated`.
- Checkout totals can differ from the cart page because checkout applies an extra line discount in the demo summary.
- The terms page currently uses placeholder legal copy.

---

## Page Walkthrough

### Home `/`

The home page is a server wrapper around `HomeClient`. The hero sits behind a transparent navbar. On the home hero, the logo and nav links start white, then switch to black after you scroll. Featured products and reviews sit below the hero. The order count comes from `/api/orders` and does not need a database.

### Shop `/products`

This is the catalog. Use Brands, Flavours, Strength, and Sort. Navbar links can open the same page with `?filter=brands`, `?filter=flavors`, or `?filter=strength`. Search from the navbar uses `?search=`. Each card can open the detail page or add the product to the cart.

### Product detail `/product-detail/[slug]`

The slug is looked up in the static catalog. If it is missing, the page shows **Product not found**. On a real product you can choose a pack size, add to cart, or buy now. Related products and reviews appear below.

### Cart `/cart`

The cart page lists saved items, quantity buttons, remove, subtotal, promo code, and a checkout link. Promo code `SAVE30` takes 30 percent off the cart subtotal. Cart contents stay after refresh because they are stored in `localStorage`.

### Checkout `/checkout`

Checkout hides the normal navbar and footer. Fill email, country, name, address, and card fields. **Pay Now** checks required fields. This is a demo form: it does not send card data to a payment processor.

### snuzz PRO `/pro`

This landing page explains the educational membership and links to login or the free-trial path.

### Login `/login`

Enter an email, click **Send code**, then enter the 6-digit code. A correct code opens `/dashboard`. A wrong code shows an error and stays on the login page.

### Dashboard `/dashboard`

If the demo login flag is missing, the page sends you to `/login`. After login you can open course videos, move previous or next, open settings, and log out.

### Contact `/contact`

The form asks for name, email, order number, and message. Empty or invalid values are blocked in the browser. A valid submit needs SMTP settings. FAQ items expand under the form.

### Terms `/terms`

This page is a terms layout for the demo. The current body copy is placeholder text and should be replaced before any real launch.

---

## Demo Login

The dashboard is an educational demo, not a paid identity system.

1. Open [`/login`](https://snuzz-pro.vercel.app/login), or use **Try for free** / **Log in** on [`/pro`](https://snuzz-pro.vercel.app/pro).
2. Enter an email address that can receive mail.
3. Click **Send code**. The API stores a 6-digit OTP on the `User` row and emails it through SMTP.
4. Enter the code and log in.
5. The app stores `demo_authenticated` in `localStorage` and opens `/dashboard`.

OTP login needs PostgreSQL and SMTP. The shop itself can still be browsed without those services. No shared demo mailbox is published.

---

## Getting Started

### Prerequisites

- Node.js 26.x
- npm
- Optional: PostgreSQL, if you want OTP login
- Optional: SMTP credentials, if you want OTP or contact email to send

You can run the storefront with only Node.js and npm. Database and mail settings are optional until you use login or contact.

### 1. Clone and install

```bash
git clone https://github.com/arnobt78/Freelance-Shop-Reusable-Components-NextJS.git
cd Freelance-Shop-Reusable-Components-NextJS
npm install
```

If your local folder name is different, open the cloned project directory instead.

### 2. Environment variables

The shop can start without a `.env` file. To enable OTP and contact mail:

```bash
cp .env.example .env
```

Fill in `DATABASE_URL` and the SMTP values. Never commit `.env`.

### 3. Database, only if you need OTP login

This project uses Prisma 8. After `DATABASE_URL` is set:

```bash
npx prisma contract emit
npx prisma db update
```

`contract emit` refreshes the generated files in `lib/prisma/`. `db update` creates the `User`, `Subscription`, and `OrderCounter` tables. The current login flow uses `User`. `Subscription` is in the schema for the membership model, and `OrderCounter` is unused by `/api/orders`, which calculates the hero count from the clock.

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run lint
npm run build
npm start
```

`npm run lint` checks the code with ESLint. `npm run build` creates a production build. `npm start` serves that build. `next.config.mjs` currently skips TypeScript errors during `next build`, so run a separate type check if you need one.

---

## Environment Variables

To browse the catalog, cart, checkout UI, language switch, and most pages, you do not need a `.env` file.

Set environment variables only when you want OTP login or the contact form to send email. Copy [`.env.example`](.env.example) to `.env`. The template uses placeholders only.

| Variable | Required to start the shop | Needed for | Description |
| --- | --- | --- | --- |
| `DATABASE_URL` | No | OTP login | PostgreSQL URL used by Prisma to store users and OTP codes |
| `SMTP_HOST` | No | OTP and contact mail | SMTP host, for example `smtp.gmail.com` |
| `SMTP_PORT` | No | OTP and contact mail | SMTP port. `587` uses STARTTLS |
| `SMTP_USER` | No | OTP and contact mail | SMTP username and sender address |
| `SMTP_PASS` | No | OTP and contact mail | SMTP password or app password |

### How to get these values

**Local PostgreSQL**

1. Install PostgreSQL from [postgresql.org](https://www.postgresql.org/download/).
2. Create a database, for example `snuzz_db`.
3. Put the connection string in `DATABASE_URL`, using your local user, password, host, and port.

**Coolify or a VPS**

1. Create a dedicated database and user.
2. From a laptop or Vercel, use the public host and mapped port, often `25432`.
3. Apps on the same VPS network can use the internal host and port `5432`.

**Hosted PostgreSQL such as Supabase**

1. Create a project and open the database settings.
2. Copy the connection URI into `DATABASE_URL`.

**Gmail SMTP**

1. Enable 2-Step Verification on the Google account.
2. Create an App Password.
3. Set `SMTP_HOST` to `smtp.gmail.com`, `SMTP_PORT` to `587`, `SMTP_USER` to the mailbox, and `SMTP_PASS` to the App Password.

**Other mail providers**

Copy host, port, username, and password from the provider dashboard.

Never put secrets in `NEXT_PUBLIC_` variables. Those values are visible in the browser.

---

## API Endpoints

All backend routes live under `app/api/`.

| Method | Path | What it does |
| --- | --- | --- |
| POST | `/api/auth/send-otp` | Accepts an email, finds or creates the user, stores a 6-digit OTP, and emails it |
| POST | `/api/auth/verify-otp` | Accepts email and OTP, checks the stored code, clears it on success, and returns the user id and email |
| POST | `/api/contact` | Accepts name, email, order number, and message, then sends a support email and an auto-reply |
| GET | `/api/orders` | Returns a time-based `orders` count for the hero. No database is used |

Expected results:

- Send OTP succeeds with HTTP 200 when the email is valid and SMTP plus the database are available.
- Verify OTP returns HTTP 400 if email or OTP is missing, and HTTP 401 if the code is wrong.
- Contact returns HTTP 400 if a required field is missing.
- Orders returns HTTP 200 with an `orders` number.

`proxy.ts` is not an auth gate. It only chooses the starting language from the cookie or `Accept-Language`.

---

## Routes and Pages

| Route | Rendering | Description |
| --- | --- | --- |
| `/` | Server page + client home | Hero, products, reviews |
| `/products` | Server page + client catalog | Filters, search, sorting |
| `/product-detail/[slug]` | Server page + client detail | Product page and slug metadata |
| `/cart` | Client page + layout metadata | Full cart |
| `/checkout` | Client page + layout metadata | Checkout form. Navbar and footer hidden |
| `/login` | Client page + layout metadata | Email OTP login |
| `/dashboard` | Client page + layout metadata | Educational videos after demo login |
| `/pro` | Client page + layout metadata | snuzz PRO landing page |
| `/contact` | Client page + layout metadata | Contact form and FAQ |
| `/terms` | Client page + layout metadata | Terms page |
| unknown route | Not-found page | Missing URL |
| unknown product slug | Product not found | Missing catalog item |

Client pages cannot export metadata, so several routes use a small `layout.tsx` that calls the shared metadata helper in `lib/seo.ts`.

---

## Components and Reuse

### Layout and global UI

- **LayoutWithConditionalNavbar**: Shows navbar, footer, and cart sidebar except on `/dashboard` and `/checkout`. Reuse this pattern when some routes need a different chrome.
- **Navbar**: Search, cart button, mobile menu, and home-hero color switching. Reuse it as a sticky shop header.
- **Footer**: Shop links, favorites, information links, and the language selector.
- **RevealOnScroll**: Reveals a block when it enters the viewport and respects reduced motion.

### Cart and checkout

- **CartProvider / useCart**: Shared cart API for add, quantity, remove, sidebar open state, and promo state. Wrap another app with the provider, then call the hook from any client component.
- **CartSidebarLayout**: Slide-out cart used on storefront pages.
- **CartPageComponents**: Full cart page with promo code and order summary.
- **CartToaster / CartToastCard**: Bottom-right cart messages with product image and action text.
- **CheckoutForm, CheckoutSummery, PaymentMethods**: Validated checkout UI for study. Replace the demo pay action before using it in a real shop.

### Product UI

- **SingleProductCard / ListProductCard**: Catalog cards with local can images, stock label, glow, and add to cart.
- **ProductPageClient**: Filters, sorting, and pagination over the static catalog.
- **FilterDropDown**: Reusable checkbox dropdown for brand, flavour, strength, or sort.
- **ProductDetailLayout**: Image, purchase actions, related reel, and reviews.
- **ProductPurchaseSection**: Pack-size buttons, buy now, and add to cart.
- **InfiniteFilmReel**: Looping horizontal reel used by products and reviews.

### Login, dashboard, and content pages

- **LoginAuthOTP**: Two-step email and OTP form.
- **DashboardVideoScreen / DashboardVideoListSidebar**: Course player and lesson list.
- **IframeComponent**: Embeds an external lesson video.
- **ContactForm / FaqSection**: Support form and expandable FAQ.
- **LanguageSelector**: Footer language menu for `en`, `pl`, `de`, and `cs`.

### How to reuse a piece in another project

1. Copy the component and any hook or context it imports.
2. Keep `"use client"` on files that use state, effects, or browser APIs.
3. Replace catalog data, image paths, and translation keys with your own.
4. Wrap the new app with the same providers if the component reads cart or language.
5. Keep secrets in `.env` and leave `.env.example` as the public template.

Good first reuse targets are the product card, cart context, language selector, FAQ accordion, and OTP form.

---

## State Management

- **Cart**: `CartContext`. After hydration, items and promo state persist in `localStorage`. Saved items are checked against the current catalog so old or unknown products drop out.
- **Language**: `LanguageContextNew`, kept in sync with the `selectedLanguage` cookie, `localStorage`, and i18next.
- **Product detail**: `ProductContext` holds the selected product for the detail page.
- **Catalog reads**: TanStack Query through `QueryProvider`, keyed by `CATALOG_VERSION`.

There is no Redux store. Shared state stays in context and query caches. UI-only state, such as an open dropdown, stays inside the component.

---

## Internationalization

- Libraries: i18next and react-i18next.
- Locales: `en`, `pl`, `de`, `cs`.
- Copy lives in `lib/translations.ts`.
- `proxy.ts` chooses the first language from the cookie or browser header and sets `x-initial-language`.
- The footer language selector can change the language later.
- New UI text needs a key in all four languages.

This is a useful pattern for any shop that must serve more than one country: keep strings out of components, look them up by key, and persist the choice.

---

## Backend and Data

- **Database**: PostgreSQL through Prisma 8. Models: `User`, `Subscription`, `OrderCounter`.
- **OTP**: Stored on `User.otp` and cleared after a successful verify.
- **Catalog**: Static array in `scripts/data/products.ts`. Images are local `/product-images/*.webp` files.
- **Reviews**: Static data in `data/reviews.ts`.
- **Orders today**: Computed in `/api/orders` from the current time. It starts at 13 and increases during the day. It is not stored in the database.
- **Generated Prisma files**: `lib/prisma/contract.json` and `contract.d.ts` are committed so the app can talk to PostgreSQL without regenerating on every install.

The catalog is intentionally static so learners can run the shop before they set up a database. Move products into PostgreSQL later if you want an admin-managed store.

---

## SEO, Motion, and Product Images

- Root metadata in `app/layout.tsx` includes title, description, keywords, author, icons, Open Graph, and Twitter cards.
- Route metadata uses `lib/seo.ts` and the live demo URL `https://snuzz-pro.vercel.app/`.
- Product cards and cart images use hover glow and image zoom.
- Scroll animations live in `components/RevealOnScroll.tsx` and `app/globals.css`.
- Product images keep the can artwork. The outer background is transparent so cards sit cleanly on the page.

---

## Security

Read [SECURITY.md](SECURITY.md) before deploying or sharing environment files. Report vulnerabilities privately to [contact@arnobmahmud.com](mailto:contact@arnobmahmud.com).

Keep these demo limits in mind:

- Do not commit `.env`.
- OTP login is a teaching flow, not a production session system.
- Dashboard access is a browser flag after login.
- Checkout does not process real payments.
- `proxy.ts` does not protect private routes on the server.

---

## Conclusion

Snuzz Pro is a reusable Next.js 16 shop and teaching template. Start the app, click through each page, then read the matching folder: `app/` for routes, `components/` for UI, `context/` for cart and language, and `app/api/` for OTP, contact, and the order count.

You can run the storefront with no environment variables. Add PostgreSQL and SMTP when you want login mail and the contact form. If you reuse a pattern, keep secrets in `.env` and leave `.env.example` as the public template.

---

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT). Feel free to use, modify, and distribute the code as per the terms of the license.

## Happy Coding! 🎉

This is an **open-source project** - feel free to use, enhance, and extend this project further!

If you have any questions or want to share your work, reach out via GitHub or my portfolio at [https://www.arnobmahmud.com](https://www.arnobmahmud.com).
