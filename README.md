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

Copy `.env.local` values as needed:

- `NEXT_PUBLIC_DEMO_URL` — web app (Try the demo + QR)
- `NEXT_PUBLIC_CONTACT_EMAIL` — partners mailto
- `NEXT_PUBLIC_CONTACT_WHATSAPP` — digits only

Routes: `/`, `/guide`, `/partners`.
