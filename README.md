# Picknis Pickleball — Self-Hosted Website & Payload CMS

Self-hosted rebuild of `picknispickleball.com` using **Next.js (App Router)**, **Tailwind CSS**, and **Payload CMS 3** with **SQLite** and **EN / VI localization**.

## Features

- **Simplified, Brand-Matched UI**: Deep Purple (`#170b30`) + Mint Cyan (`#b4fff3`) + Clean Light Sections with `Inter`.
- **Bilingual (`EN` / `VI`)**: Header language switch updates both static UI labels and Payload CMS localized fields (`en` & `vi`).
- **Integrated Payload CMS (`/admin`)**:
  - **Events & Stories (`events`)**: Manage *Picknis Showdown*, *Round Robins*, *Social Play*, *Workshops*, and news articles with rich text.
  - **Coaches (`coaches`)**: Manage DUPR ratings, specialties, languages, highlights, and portraits.
  - **Programs (`programs`)**: Manage coaching packages, pricing notes, and bullet inclusions.
  - **Partners (`partners`)**: Manage partner brands.
  - **Pages & Content (`home-content`)**: Edit hero copy, stats strip, system pillars, method pillars, player journey, and about sections.
  - **Site Settings & CRM Booking (`site-settings`)**:
    - Configure **WhatsApp DM** number, pre-filled message, and floating button toggle.
    - Configure **CRM Booking Request Embed** via **Iframe URL** (`crmEmbedUrl`) or **Raw HTML/Script Snippet** (`crmEmbedHtml`).
- **Local Assets**: Media files and hero video are stored locally under `public/images` and `public/media` (no Framer CDN dependency).

## Quick Start

```bash
npm install
npm run dev
```

1. Open `http://localhost:3000` — initial bilingual content seeds automatically into `picknis-pickleball.db` on first load.
2. Open `http://localhost:3000/admin` — create your first Admin user to access the CMS dashboard.
3. To connect your CRM booking form: go to **Globals → Site Settings & CRM Booking → CRM Booking Embed**, choose **Embed via URL (iframe)** or **Embed via Raw HTML / Script Snippet**, paste your CRM form URL/code, and save.

## Production Self-Hosting

```bash
npm run build
npm run start
```

Or use the included `Dockerfile` / `docker-compose.yml` (set `PAYLOAD_SECRET` and `DATABASE_URL` in `.env`).
