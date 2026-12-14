# PotsPay marketing site

Next.js App Router site for the PotsPay phone app: pitch, short guide, and partners.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm start
npm run typecheck
```

## Config

See `.env.example`. On Vercel, set:

- `NEXT_PUBLIC_DEMO_URL` — web app (Try the demo + QR). Defaults to the live demo if unset.
- `NEXT_PUBLIC_CONTACT_EMAIL` — partners mailto (optional)
- `NEXT_PUBLIC_CONTACT_WHATSAPP` — digits only (optional)

Routes: `/`, `/guide`, `/partners`.

## Deploy on Vercel

1. Import the `SansikaDev/potspay` GitHub repo in https://vercel.com/new
2. Framework preset: **Next.js** (auto). Root directory: repo root.
3. Add `NEXT_PUBLIC_DEMO_URL` if you want to override the default.
4. Deploy.

Or from this folder:

```bash
npx vercel          # preview
npx vercel --prod   # production
```
