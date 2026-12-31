# Validation Summary

## Scope

Catalog localization, Next/React/Tailwind upgrade, Node 26 engines, and non-invasive guardrails on `preview-branch`. Working tree uncommitted at verification time. Runtime: Node `v26.15.1`. Independent verification and security review executed in this cycle.

## Evidence

| ID | Check | Result | Notes |
|---|---|---|---|
| VAL-0012 | `npm audit` | PASS | Re-run during `/verify-deep`: 0 vulnerabilities |
| VAL-0013 | `npm run lint` | PASS | Re-run after brand-casing fix: 0 errors, 7 warnings |
| VAL-0014 | `npx tsc --noEmit` | PASS | Re-run after brand-casing fix |
| VAL-0015 | `npm run build` | PASS | Re-run after brand-casing fix; Next.js 16.5.3; Proxy listed; type validation skipped by existing `ignoreBuildErrors` |
| VAL-0016 | Catalog | PASS | 30 unique slugs; 0 `https://` catalog URLs; 30 `/product-images/*.webp` files; 26 distinct brands after casing fix |
| VAL-0017 | Local images | PASS | Product, cart, and checkout images loaded from `/product-images/*.webp` at 800x800 |
| VAL-0018 | Browser catalog/cart/filters | PASS | Routes listed below; ZYN brand, LOOP brand, Mint flavour, Extreme, A-Z, search, add-to-cart, cart reconcile, checkout |
| VAL-0019 | Language switch | PASS | Polish UI, cookie, and `localStorage` persisted after reload; SSR HTML switched with `selectedLanguage` cookie |
| VAL-0020 | Login page render | PASS | `/login` rendered email field, welcome copy, and send-code action |
| VAL-0021 | Independent `/verify-deep` | PASS WITH WARNINGS | Independent verifier plus primary-agent confirmation. Brand-casing defect fixed. Proxy response-header pattern is non-canonical, but SSR localization was empirically confirmed |
| VAL-0022 | `/review-security` | PASS WITH WARNINGS | Independent security review completed. Node `26.x` engines risk reassessed against Vercel’s patched managed 26.15.1 runtime. Pre-existing demo auth/OTP/contact/checkout issues remain. `npm audit` 0 |
| VAL-0023 | Listed routes | PASS | `/`, `/products`, `/product-detail/zyn-peach-mini`, `/cart`, `/checkout`, `/login`, `/contact`, `/dashboard`, `/pro`, `/terms` returned 200; missing slug showed Product not found; unauthenticated `/dashboard` redirected to `/login` |
| VAL-0024 | Cart persistence | PASS | Qty 2 ZYN Peach Mini survived navigation, checkout return, language switch, and cart reload |

## Independent review

- Implementation verifier inspected source, lockfile, catalog, consumers, proxy, Prisma 8 OTP wiring, and language files. It did not re-run lint/tsc/build/browser in that session. Primary agent reproduced those checks and confirmed browser behavior.
- Security review inspected uncommitted changes, auth/OTP, Prisma 8, cookies, secrets handling without reading `.env`, advisories, and guardrails. No production settings were changed.

## Limitations

- `next build` still skips TypeScript errors because `ignoreBuildErrors` remains enabled.
- No automated unit/integration/e2e suite exists.
- Human Gate 2 / `EVAL_RESULTS.md` is not started.
- Vercel dashboard Node `22.x` and firewall settings were not changed.
- Production deploy was not performed during verification.
- This application is not claimed production-ready.
