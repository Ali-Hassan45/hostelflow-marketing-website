# HostelFlow — Marketing Website

Public-facing SaaS marketing website for **HostelFlow** (*Smart Hostel Management. Simplified.*).

This repository is an independent marketing site built with React 18, TypeScript, Vite 5, Tailwind CSS, React Router, Lucide Icons, and Framer Motion. It does not duplicate or modify the HostelFlow SaaS application; all **Sign In** and **Get Started** actions redirect to the configured `VITE_APP_URL`.

## Environment Variables

Copy `.env.example` to `.env` and configure values for your deployment:

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `VITE_APP_URL` | Entry URL for the HostelFlow SaaS login/signup application |
| `VITE_SITE_URL` | Canonical production URL for this marketing website |
| `VITE_CONTACT_EMAIL` | Optional business inquiry email address |
| `VITE_WHATSAPP_NUMBER` | Optional WhatsApp business number (digits with country code) |
| `VITE_FORM_ENDPOINT` | Optional HTTP POST endpoint for Demo & Contact forms |

## Scripts

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```
