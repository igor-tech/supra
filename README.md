<div align="center">

<img src="docs/logo.svg" width="120" height="120" alt="Supra logo — wine glass on cream background" />

# Supra — Georgian Restaurant

**A production-grade restaurant website built with Astro 6 SSG + Strapi 5 headless CMS.**
*Lighthouse 100/100/100 · WCAG AA · View Transitions · Sub-200ms LCP*

[![Astro](https://img.shields.io/badge/Astro-6.1-FF5D01?logo=astro&logoColor=white)](https://astro.build)
[![Strapi](https://img.shields.io/badge/Strapi-5.41-4945FF?logo=strapi&logoColor=white)](https://strapi.io)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Node](https://img.shields.io/badge/Node-22.12_LTS-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](https://www.docker.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

[![Accessibility](https://img.shields.io/badge/Accessibility-100-brightgreen)]()
[![Best Practices](https://img.shields.io/badge/Best%20Practices-100-brightgreen)]()
[![SEO](https://img.shields.io/badge/SEO-100-brightgreen)]()
[![LCP](https://img.shields.io/badge/LCP-195ms-brightgreen)]()
[![CLS](https://img.shields.io/badge/CLS-0.00-brightgreen)]()

[Features](#-features) · [Screenshots](#-screenshots) · [Performance](#-performance) · [Architecture](#-architecture) · [Quick Start](#-quick-start) · [Русская версия](docs/README.ru.md)

</div>

---

## 🎯 About

**Supra** is a production-ready website for a Georgian restaurant in Yekaterinburg, built with a strong focus on **performance**, **accessibility**, and **SEO** — without compromising on developer experience.

The site uses a **headless CMS architecture**: content (menu, categories, images) lives in Strapi 5 and is fetched at *build time* by Astro, producing 100% static HTML. There is exactly **one** client-side island — the reservation form — which posts directly to Strapi's REST API.

Every architectural choice was made to optimize for the constraints of a real restaurant business: search engine indexing under Yandex, fast loads on poor mobile connections, full keyboard accessibility, and the ability to build and demo fully offline.

---

## 📸 Screenshots

### Desktop

| Home | Menu |
|---|---|
| ![Home](docs/screenshots/desktop-index.png) | ![Menu](docs/screenshots/desktop-menu.png) |

| About | Contacts | Reservation |
|---|---|---|
| ![About](docs/screenshots/desktop-about.png) | ![Contacts](docs/screenshots/desktop-contacts.png) | ![Reservation](docs/screenshots/desktop-reservation.png) |

### Mobile

| Home | Menu | About | Contacts | Reservation | Burger menu |
|---|---|---|---|---|---|
| ![](docs/screenshots/mobile-index.png) | ![](docs/screenshots/mobile-menu.png) | ![](docs/screenshots/mobile-about.png) | ![](docs/screenshots/mobile-contacts.png) | ![](docs/screenshots/mobile-reservation.png) | ![](docs/screenshots/mobile-burger-open.png) |

---

## ⚡ Performance

Measured with Lighthouse on a production build (`npm run build && npm run preview`).

| Metric | Desktop | Mobile | "Good" threshold |
|---|---:|---:|---:|
| ♿ Accessibility | **100** | **100** | — |
| ✨ Best Practices | **100** | **100** | — |
| 🔍 SEO | **100** | **100** | — |
| **LCP** (Largest Contentful Paint) | **245 ms** 🟢 | **195 ms** 🟢 | < 2 500 ms |
| ↳ TTFB | 7 ms | 4 ms | < 800 ms |
| **CLS** (Cumulative Layout Shift) | **0.00** 🟢 | **0.00** 🟢 | < 0.1 |

> Mobile LCP is **~12.8× better** than the "Good" threshold. CLS is exactly zero because every image is rendered with Astro's `<Image />` component, which injects exact `width`/`height` attributes and emits responsive WebP at three widths.

Full Lighthouse reports: [`docs/lighthouse/desktop.html`](docs/lighthouse/desktop.html) · [`docs/lighthouse/mobile.html`](docs/lighthouse/mobile.html)

---

## ✨ Features

- 🚀 **100% static site generation** — `astro build` fetches Strapi at build time and emits pure HTML. Zero runtime Node required.
- 🖼️ **Optimized images** — `<Image />` from `astro:assets` produces responsive WebP with three widths, lazy loading, and exact dimensions (CLS = 0).
- 🎨 **View Transitions API** — smooth, native page transitions via Astro's `<ClientRouter />`. Header and footer use `transition:persist` so they don't flicker on navigation.
- ♿ **WCAG AA accessibility** — focus trap on the burger menu, `inert` + `aria-hidden` on backgrounded content, skip-link, `:focus-visible`, semantic landmarks, meaningful `alt` on every image.
- 🎬 **Respects `prefers-reduced-motion`** — both CSS animations and view transitions are disabled for users who opt out.
- 📱 **Responsive from 320px** — mobile-first CSS, all touch targets ≥ 44px, iOS-safe `font-size: 16px` on inputs to prevent zoom-on-focus.
- 📝 **Headless CMS** — Strapi 5 admin panel for managing categories, dishes, and reservations without touching code.
- 🔄 **Graceful offline fallback** — if Strapi is unreachable at build time, `lib/strapi.ts` falls back to a local JSON snapshot. The site **always** builds.
- 🔐 **Type-safe environment variables** via the new `astro:env` schema (Astro 5+).
- 🐳 **One-command backend** — `docker compose up -d` brings up Strapi + PostgreSQL.
- 🌍 **SEO-first** — canonical URLs, semantic HTML, server-rendered content for crawlers (especially Yandex, which struggles with SPAs).

---

## 🛠️ Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Frontend | **Astro 6.1** | True SSG with island architecture. Outputs zero-JS pages by default — perfect for content sites where SEO and TTI matter more than client interactivity. |
| Language | **TypeScript (strict)** | Catches CMS schema mismatches at build time, not in production. |
| Styling | Vanilla CSS + custom properties | No runtime cost, no Tailwind bloat. The design system is a single `global.css` ported from the HTML prototype. |
| CMS | **Strapi 5.41** | Self-hostable, open-source headless CMS with a polished admin UI and a flat REST API in v5. |
| Database | **PostgreSQL 16** | Relational integrity for dishes ↔ categories, JSONB for media metadata. |
| Container | **Docker Compose** | Reproducible local backend. One command to bring up Strapi + Postgres. |
| Runtime | **Node 22.12 LTS** | Latest LTS at project start. |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    subgraph Build["🛠️ Build Time (astro build)"]
        Astro[Astro SSG] -->|REST GET /api/dishes| StrapiAPI
        Astro -->|fallback if down| LocalJSON[(src/data/dishes.json)]
        Astro --> HTML[Static HTML + WebP]
    end

    subgraph Runtime["🌐 Runtime (browser)"]
        Browser[User Browser] -->|GET /| HTML
        Browser -.->|reservation form POST| StrapiAPI
    end

    subgraph Backend["🐳 Docker Compose"]
        StrapiAPI[Strapi 5 :1337] --> Postgres[(PostgreSQL 16)]
    end

    style Astro fill:#FF5D01,color:#fff
    style StrapiAPI fill:#4945FF,color:#fff
    style Postgres fill:#4169E1,color:#fff
    style HTML fill:#10b981,color:#fff
```

**Key decisions:**

- **SSG over SSR over SPA.** Yandex struggles to index client-rendered React. SSR needs a permanently-running Node process. SSG produces plain HTML files that any CDN can serve and any crawler can read — at the cost of needing a rebuild when content changes (acceptable for a restaurant menu that updates monthly, not hourly).
- **One island, not a SPA.** Only the reservation form is hydrated client-side. Vanilla TS, no framework runtime, ~1 KB of JS.
- **Fallback by design.** `lib/strapi.ts` wraps the Strapi fetch in a try/catch and falls through to `src/data/dishes.json`. The site is always buildable, even fully offline.
- **Images as assets, not URLs.** Every dish photo lives in `src/assets/` and goes through Astro's optimizer. Result: zero CLS, ~5–50× smaller payloads than the original JPGs.

---

## 🚀 Quick Start

### Prerequisites

- Node 22.12 LTS
- Docker Desktop
- ~2 GB free disk space (Postgres volume + `node_modules`)

### 1 — Clone and install

```bash
git clone https://github.com/<your-username>/supra-georgian-restaurant.git
cd supra-georgian-restaurant

cd frontend-astro && npm install && cd ..
cd backend-strapi && npm install && cd ..
```

### 2 — Start the backend

```bash
cp .env.example .env          # then fill in the secrets, see below
docker compose up -d
docker compose logs -f strapi # wait for "Strapi started successfully"
```

Open **http://localhost:1337/admin** and create the first admin user.

<details>
<summary><strong>3 — Create content types (one-time setup)</strong></summary>

In **Content-Type Builder**:

**Category**
- `name` — Short text, required
- `slug` — UID, target: name, required
- `order` — Integer, default 0

**Dish**
- `name` — Short text, required
- `slug` — UID, target: name, required
- `description` — Long text
- `weight` — Short text
- `price` — Integer, required
- `isHit` — Boolean, default false
- `category` — Relation: many-to-one → Category
- `image` — Single media (image)

**Reservation**
- `name` — Short text, required
- `phone` — Short text, required
- `comment` — Long text

Then in **Settings → Users & Permissions → Roles → Public**:
- Category: `find`, `findOne`
- Dish: `find`, `findOne`
- Reservation: `create`

</details>

### 4 — Seed data

Create an API token in **Settings → API Tokens → Create new** (Full access), then:

```bash
STRAPI_API_TOKEN=<token> node scripts/seed-strapi.mjs
```

The seeder is idempotent — re-running it skips existing records.

### 5 — Run the frontend

```bash
cd frontend-astro
npm run dev      # http://localhost:4321 — dev with HMR
# or
npm run build    # SSG build → dist/
npm run preview  # serve the built site locally
```

---

## 📂 Project Structure

```
supra-georgian-restaurant/
├── frontend-astro/
│   ├── astro.config.mjs        # output: 'static', astro:env schema
│   ├── src/
│   │   ├── assets/             # Optimized images (dishes/, decor/)
│   │   ├── components/         # Header, Footer, DishCard, MenuItem, ...
│   │   ├── data/dishes.json    # Build-time fallback if Strapi is down
│   │   ├── layouts/Base.astro  # Root layout, ClientRouter, burger menu
│   │   ├── lib/
│   │   │   ├── strapi.ts        # Server-side fetch + fallback
│   │   │   ├── strapi-client.ts # Client island helper (createReservation)
│   │   │   └── dish-images.ts   # import.meta.glob slug → ImageMetadata
│   │   ├── pages/              # /, /menu, /about, /contacts, /reservation
│   │   └── styles/global.css   # Single source of truth for styles
│   └── tsconfig.json
├── backend-strapi/
│   ├── Dockerfile              # node:22-alpine + libvips for sharp
│   ├── config/                 # Strapi config (DB, plugins, server)
│   └── src/                    # Generated Strapi project files
├── docker-compose.yml          # postgres:16-alpine + strapi
├── scripts/
│   └── seed-strapi.mjs         # Idempotent Strapi seeder
├── docs/
│   ├── logo.svg                # Brand logo (also used as favicon)
│   ├── screenshots/            # Screenshots used in this README
│   ├── lighthouse/             # Full Lighthouse HTML reports
│   └── README.ru.md            # Russian version
└── .env.example                # Strapi secrets template
```

---

## 🔐 Environment Variables

Root `.env` (consumed by `docker-compose.yml` and Strapi):

| Variable | Purpose |
|---|---|
| `APP_KEYS`, `JWT_SECRET`, `ADMIN_JWT_SECRET`, `API_TOKEN_SALT`, `TRANSFER_TOKEN_SALT`, `ENCRYPTION_KEY` | Strapi secrets. Generate with `node -e "console.log(require('crypto').randomBytes(16).toString('base64'))"` |
| `DATABASE_*` | Postgres connection params |
| `NODE_ENV`, `HOST`, `PORT` | Strapi runtime |

`frontend-astro/.env`:

| Variable | Purpose |
|---|---|
| `PUBLIC_STRAPI_URL` | Strapi API URL. The `PUBLIC_` prefix is **required** by Vite/Astro for client-side values. Defaults to `http://localhost:1337`. |

---

## ♿ Accessibility

- ✅ Lighthouse Accessibility **100/100** on both desktop and mobile
- ✅ Burger menu with focus trap, `Escape` to close, scroll lock, `inert + aria-hidden` on backgrounded content
- ✅ Skip-link to main content
- ✅ Visible `:focus-visible` rings on all interactive elements
- ✅ `prefers-reduced-motion` honored for both CSS animations and view transitions
- ✅ All touch targets ≥ 44 × 44 px
- ✅ iOS no-zoom on inputs (`font-size: 16px`)
- ✅ Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`
- ✅ Meaningful `alt` text on every image
- ✅ Color contrast meets WCAG AA throughout

---

## 📜 Scripts Reference

| Command | Purpose |
|---|---|
| `STRAPI_API_TOKEN=… node scripts/seed-strapi.mjs` | Seed categories, dishes, and media into Strapi |
| `cd frontend-astro && npm run dev` | Astro dev server with HMR |
| `cd frontend-astro && npm run build` | SSG build (fetches Strapi at build time) |
| `cd frontend-astro && npm run preview` | Serve the built site locally |
| `docker compose up -d` | Start Strapi + Postgres in the background |
| `docker compose logs -f strapi` | Tail Strapi logs |
| `docker compose down` | Stop containers (volumes preserved) |
| `docker compose down -v` | Stop **and wipe the database** |

---

## 📄 License

[MIT](LICENSE) © Igor Shargin

Photographs sourced from [Unsplash](https://unsplash.com) under their free license.