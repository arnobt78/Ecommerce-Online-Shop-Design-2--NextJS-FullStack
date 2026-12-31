# Risks

Recorded from Cycle 1 repository analysis. These are findings, not approved work.

| ID | Severity | Finding | Evidence | Linked REQ |
|---|---|---|---|---|
| RISK-0001 | High | Dashboard and APIs are not protected by server auth. Dashboard access uses a client `localStorage` flag. | `proxy.ts`, `app/dashboard/page.tsx`, `components/LoginPage/LoginAuthOTP.tsx` | REQ-0004, REQ-0005 |
| RISK-0002 | High | OTP is stored plaintext, generated with `Math.random()`, and has no server-side expiry or rate limit. Email copy claims a 1-minute expiry. | `app/api/auth/send-otp/route.ts`, `app/api/auth/verify-otp/route.ts`, `prisma/schema.prisma` | REQ-0004 |
| RISK-0003 | High | Checkout logs and alerts delivery and payment form data. | `app/checkout/page.tsx` | REQ-0003 |
| RISK-0004 | High | README title claims Stripe and a SaaS subscription system. Application code has no Stripe SDK and does not persist subscriptions. | `README.md`, `package.json`, `prisma/schema.prisma` | REQ-0003, REQ-0005 |
| RISK-0005 | Moderate | `Subscription` and `OrderCounter` models are unused by application code. `/api/orders` uses timestamp math. | `prisma/schema.prisma`, `app/api/orders/route.ts` | REQ-0008 |
| RISK-0006 | Moderate | Mobile checkout total applies a hardcoded 10% discount; cart totals use promo `SAVE30` instead. | `app/checkout/page.tsx`, `components/CartPage/CartPageComponents.tsx` | REQ-0002, REQ-0003 |
| RISK-0007 | Moderate | Contact email HTML interpolates user-supplied fields. Server validation is presence-only. | `app/api/contact/route.ts` | REQ-0007 |
| RISK-0008 | Moderate | Lint script exists, but there are still no automated tests or typecheck scripts. Build ignores TypeScript errors. | `package.json`, `next.config.mjs` | all baseline REQs |
| RISK-0009 | Low | `.env.example` now documents `DATABASE_URL` and SMTP placeholders and is no longer ignored. Real `.env` files remain ignored. | `.env.example`, `.gitignore`, `README.md` | REQ-0004, REQ-0007 |
| RISK-0010 | Low | Unused or stale artifacts: `lib/translations_old.ts`, `styles/globals.css`, unused `data/products.ts`. | import search; `app/layout.tsx` | REQ-0001, REQ-0006 |
| RISK-0011 | Low | Pre-hydration language script in `app/layout.tsx` still allows `ru`; supported locales are `en`, `pl`, `de`, `cs`. | `app/layout.tsx`, `proxy.ts` | REQ-0006 |
| RISK-0012 | Low | `docs/PROJECT_ENGINEERING_PLAYBOOK.md` section 0 still describes `github-growth-bot`. | `docs/PROJECT_ENGINEERING_PLAYBOOK.md` | n/a |
| RISK-0013 | Low | Lockfile is present and local install/build verification was reused in this cycle. | `package-lock.json`, validation evidence | all baseline REQs |
| RISK-0014 | Low | Persistent development branch `preview-branch` exists. Default branch remains `main`. | `git branch -a` | n/a |
| RISK-0015 | Moderate | Vercel project Node is now `26.x`. Managed Vercel Node 26 was patched to 26.15.1 for CVE-2026-143945. Self-hosted Node 26 still needs `>=26.15.1`. | `package.json`, Vercel project settings, Vercel CVE-2026-143945 bulletin | n/a |
| RISK-0016 | High | Contact mail still interpolates user fields into HTML and auto-replies to the submitted address. Public OTP and contact APIs have no rate limit. | `app/api/contact/route.ts`, `app/api/auth/send-otp/route.ts` | REQ-0004, REQ-0007 |
