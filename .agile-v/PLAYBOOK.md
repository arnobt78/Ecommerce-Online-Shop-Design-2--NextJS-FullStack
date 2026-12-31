# Project Playbook

Project-specific operational notes for Snuzz Pro. Global agent policy remains in `AGENTS.md`. Lifecycle remains in `docs/AGILE_V_PROTOCOL.md`.

## Run

```bash
npm install
npx prisma generate
npm run dev
```

Build: `npm run build` (`prisma generate` then `next build`).

There is currently no lockfile in the repository. Confirm the package manager and install state before claiming a successful build.

## Required environment variable names

- `DATABASE_URL`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`

Do not load `.env` or `.env.local` contents into agent context. Use `.env.example` and `README.md` for names and placeholders.

## Architecture notes

- App Router pages live in `app/`.
- Live product catalog: `scripts/data/products.ts`.
- Cart state: `context/CartContext.tsx`.
- APIs: `app/api/auth/send-otp`, `app/api/auth/verify-otp`, `app/api/contact`, `app/api/orders`.
- Prisma models: `User`, `Subscription`, `OrderCounter`. Application code currently uses `User`.
- Auth is demo OTP plus `localStorage.demo_authenticated`.
- Checkout is a client demo submit.

## Git

- Default branch: `main`
- Persistent development branch: not created yet
- Do not implement or commit feature work on `main`

## Validation currently available

- `npm run build` after dependencies are installed
- No lint, typecheck, or test scripts in `package.json`
- `next.config.mjs` currently ignores ESLint and TypeScript errors during build
