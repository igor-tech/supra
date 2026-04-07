<div align="center">

<img src="logo.svg" width="120" height="120" alt="Логотип Супра — бокал вина на кремовом фоне" />

# Супра — Грузинский ресторан

**Production-grade сайт ресторана на Astro 6 SSG + Strapi 5 headless CMS.**
*Lighthouse 100/100/100 · WCAG AA · View Transitions · LCP < 200 мс*

[![Astro](https://img.shields.io/badge/Astro-6.1-FF5D01?logo=astro&logoColor=white)](https://astro.build)
[![Strapi](https://img.shields.io/badge/Strapi-5.41-4945FF?logo=strapi&logoColor=white)](https://strapi.io)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)

🇬🇧 [English version](../README.md)

</div>

---

## 🎯 О проекте

**Супра** — реальный сайт грузинского ресторана в Екатеринбурге, сделанный как курсовая работа. Цель — показать современный production-ready контент-сайт с акцентом на **производительность**, **доступность** и **SEO**, не жертвуя качеством разработки.

Сайт использует **headless CMS архитектуру**: контент (меню, категории, картинки) живёт в Strapi 5 и фетчится Astro на этапе сборки, генерируя 100% статический HTML. Единственный client-side island на сайте — форма бронирования, которая постит напрямую в Strapi REST API.

Это не учебный проект. Каждое архитектурное решение продиктовано реальными ограничениями ресторанного бизнеса: индексация в Яндексе, быстрая загрузка на слабом мобильном интернете, полная клавиатурная доступность, возможность демонстрации офлайн на защите.

---

## 📸 Скриншоты

### Десктоп

| Главная | Меню |
|---|---|
| ![Главная](screenshots/desktop-index.png) | ![Меню](screenshots/desktop-menu.png) |

| О нас | Контакты | Бронирование |
|---|---|---|
| ![О нас](screenshots/desktop-about.png) | ![Контакты](screenshots/desktop-contacts.png) | ![Бронирование](screenshots/desktop-reservation.png) |

### Мобильная версия

| Главная | Меню | О нас | Контакты | Бронь | Бургер-меню |
|---|---|---|---|---|---|
| ![](screenshots/mobile-index.png) | ![](screenshots/mobile-menu.png) | ![](screenshots/mobile-about.png) | ![](screenshots/mobile-contacts.png) | ![](screenshots/mobile-reservation.png) | ![](screenshots/mobile-burger-open.png) |

---

## ⚡ Производительность

Замер на production-билде (`npm run build && npm run preview`).

| Метрика | Десктоп | Мобайл | Порог "Good" |
|---|---:|---:|---:|
| ♿ Accessibility | **100** | **100** | — |
| ✨ Best Practices | **100** | **100** | — |
| 🔍 SEO | **100** | **100** | — |
| **LCP** (Largest Contentful Paint) | **245 мс** 🟢 | **195 мс** 🟢 | < 2500 мс |
| ↳ TTFB | 7 мс | 4 мс | < 800 мс |
| **CLS** (Cumulative Layout Shift) | **0.00** 🟢 | **0.00** 🟢 | < 0.1 |

> Mobile LCP **в ~12.8× лучше** порога "Good". CLS равен нулю, потому что каждая картинка рендерится через `<Image />` из `astro:assets`, который инжектит точные `width`/`height` и генерирует webp в трёх ширинах.

Полные отчёты Lighthouse: [`lighthouse/desktop.html`](lighthouse/desktop.html) · [`lighthouse/mobile.html`](lighthouse/mobile.html)

---

## ✨ Возможности

- 🚀 **100% статическая генерация** — `astro build` фетчит Strapi на этапе билда и выдаёт чистый HTML. Никакого Node-рантайма не нужно.
- 🖼️ **Оптимизированные картинки** — `<Image />` из `astro:assets` производит responsive webp в трёх ширинах с lazy loading и точными размерами (CLS = 0).
- 🎨 **View Transitions API** — плавные нативные переходы между страницами через `<ClientRouter />`. Header и Footer помечены `transition:persist`, чтобы не моргали.
- ♿ **Доступность WCAG AA** — focus trap в бургер-меню, `inert + aria-hidden` на фоновом контенте, skip-link, `:focus-visible`, семантические лендмарки, осмысленные `alt` на каждой картинке.
- 🎬 **Уважает `prefers-reduced-motion`** — и CSS-анимации, и view transitions отключаются для пользователей с этой настройкой.
- 📱 **Адаптив от 320px** — mobile-first CSS, все touch targets ≥ 44px, iOS-safe `font-size: 16px` на input для предотвращения зума.
- 📝 **Headless CMS** — админка Strapi 5 для управления категориями, блюдами и заявками без правки кода.
- 🔄 **Graceful offline fallback** — если Strapi недоступен на момент билда, `lib/strapi.ts` подгружает данные из локального JSON-снапшота. Сайт **всегда** собирается.
- 🔐 **Type-safe env-переменные** через новую схему `astro:env` (Astro 5+).
- 🐳 **Backend одной командой** — `docker compose up -d` поднимает Strapi + PostgreSQL.
- 🌍 **SEO-first** — канонические URL, семантический HTML, серверный рендеринг для краулеров (особенно Яндекса, который плохо понимает SPA).

---

## 🛠️ Стек

| Слой | Технология | Зачем |
|---|---|---|
| Фронтенд | **Astro 6.1** | Настоящий SSG с island architecture. По умолчанию выдаёт нулевой JS — идеально для контентных сайтов, где SEO и TTI важнее клиентской интерактивности. |
| Язык | **TypeScript (strict)** | Ловим несовпадения CMS-схем на этапе билда, а не в продакшене. |
| Стили | Vanilla CSS + custom properties | Без рантайм-стоимости и Tailwind-bloat. Дизайн-система — один `global.css`. |
| CMS | **Strapi 5.41** | Self-hosted open-source headless CMS с приличной админкой и плоским REST API в v5. |
| БД | **PostgreSQL 16** | Реляционная целостность для блюд ↔ категорий, JSONB для медиа-метаданных. |
| Контейнер | **Docker Compose** | Воспроизводимый локальный backend. Одна команда поднимает Strapi + Postgres. |
| Runtime | **Node 22.12 LTS** | Последний LTS на момент старта проекта. |

---

## 🏗️ Архитектура

```
                    ┌──────────────────────────────────┐
                    │  🛠️  BUILD TIME (astro build)    │
                    │                                  │
   ┌────────┐       │   ┌──────────┐    REST GET     ┌─▼──────────┐
   │  Дев   │──────▶│   │  Astro   │ ───────────────▶│ Strapi API │
   └────────┘       │   │   SSG    │◀── fallback ────│ :1337      │
                    │   └─────┬────┘    src/data/    └─┬──────────┘
                    │         │         dishes.json    │
                    │         ▼                        │
                    │   ┌──────────────┐               │
                    │   │ Static HTML  │               │
                    │   │   + WebP     │               │
                    │   └──────┬───────┘               │
                    └──────────┼───────────────────────┘
                               │
                    ┌──────────┼───────────────────────┐
                    │  🌐 RUNTIME (browser)             │
                    │          ▼                        │
                    │   ┌──────────────┐                │
                    │   │ User Browser │ ── POST брони ─┼─▶ Strapi
                    │   └──────────────┘                │
                    └───────────────────────────────────┘
```

**Ключевые решения:**

- **SSG поверх SSR поверх SPA.** Яндекс плохо индексирует client-rendered React. SSR требует постоянно живого Node-процесса. SSG выдаёт plain HTML, который любой CDN может отдать и любой краулер прочитать — ценой необходимости пересборки при изменении контента (приемлемо для меню ресторана, которое обновляется раз в месяц, а не раз в час).
- **Один island, не SPA.** Только форма бронирования гидрируется на клиенте. Vanilla TS, без рантайма фреймворка, ~1KB JS.
- **Локальные ассеты, не CDN.** Картинки блюд лежат в `src/assets/dishes/` и оптимизируются Astro. Strapi media library используется как backup и для админских превью, но фронт никогда не делает запросы к Strapi за картинками в рантайме.
- **astro:env вместо `import.meta.env.STRAPI_URL`.** Type-safe схема в `astro.config.mjs` ловит missing-env ошибки на этапе билда.

---

## 📁 Структура

```
supra-georgian-restaurant/
├── frontend-astro/             # Astro 6 SSG проект
│   ├── astro.config.mjs        # output: 'static', astro:env схема
│   ├── src/
│   │   ├── assets/             # Оптимизированные картинки (dishes/, decor/)
│   │   ├── components/         # Header, Footer, DishCard, MenuItem, ...
│   │   ├── data/dishes.json    # Build-time fallback если Strapi не отвечает
│   │   ├── layouts/Base.astro  # Корневой layout, ClientRouter, бургер
│   │   ├── lib/
│   │   │   ├── strapi.ts        # Server-side fetch + fallback
│   │   │   ├── strapi-client.ts # Client island (createReservation)
│   │   │   └── dish-images.ts   # import.meta.glob slug → ImageMetadata
│   │   ├── pages/              # /, /menu, /about, /contacts, /reservation
│   │   └── styles/global.css   # Единый источник стилей
│   └── tsconfig.json
├── backend-strapi/
│   ├── Dockerfile              # node:22-alpine + libvips для sharp
│   ├── src/api/                # Category, Dish, Reservation (schema.json)
│   ├── src/index.ts            # bootstrap: автоматическая выдача public-прав
│   └── config/                 # Конфигурация Strapi
├── docker-compose.yml          # postgres:16-alpine + strapi
├── scripts/
│   └── seed-strapi.mjs         # Идемпотентный сидер
├── docs/
│   ├── logo.svg                # Логотип бренда (он же favicon)
│   ├── screenshots/            # Скриншоты для README
│   ├── lighthouse/             # Полные Lighthouse-отчёты
│   └── README.ru.md            # Русская версия (этот файл)
└── .env.example                # Шаблон секретов Strapi
```

---

## 🚀 Быстрый старт

### Требования

- Node 22.12 LTS
- Docker Desktop
- ~2 GB свободно на диске

### 1. Клонировать и поставить зависимости

```bash
git clone https://github.com/<you>/supra-georgian-restaurant.git
cd supra-georgian-restaurant
cd frontend-astro && npm install && cd ..
cd backend-strapi && npm install && cd ..
```

### 2. Поднять backend

```bash
cp .env.example .env
docker compose up -d
docker compose logs -f strapi   # дождаться "Strapi started successfully"
```

Открыть **http://localhost:1337/admin** → создать первого админа.

> Content-types **Category**, **Dish**, **Reservation** объявлены файлами в `backend-strapi/src/api/*` и создаются автоматически при первом запуске. Публичные права на чтение Category/Dish и создание Reservation выдаются автоматически в `src/index.ts` (`bootstrap`). Никаких ручных кликов в Settings не требуется.

### 3. Создать API token

В админке: **Settings → API Tokens → Create new** → Full access, Unlimited → скопировать.

### 4. Залить данные

```bash
STRAPI_API_TOKEN=<token> node scripts/seed-strapi.mjs
```

Сидер создаст 6 категорий, 22 блюда и загрузит 22 картинки в Strapi media library. Идемпотентен — можно гонять повторно, существующие записи пропустит.

### 5. Запустить frontend

```bash
cd frontend-astro
npm run dev          # http://localhost:4321 (HMR dev)
# или
npm run build        # SSG → dist/
npm run preview      # http://localhost:4321 (preview прод-билда)
```

---

## 📜 Скрипты

| Команда | Назначение |
|---|---|
| `STRAPI_API_TOKEN=… node scripts/seed-strapi.mjs` | Заливает категории, блюда, картинки в Strapi (идемпотентно) |
| `cd frontend-astro && npm run dev` | Astro dev-сервер с HMR |
| `cd frontend-astro && npm run build` | SSG-билд (фетчит Strapi на этапе сборки) |
| `cd frontend-astro && npm run preview` | Локальный preview сбилженной статики |
| `docker compose up -d` | Strapi + Postgres в фоне |
| `docker compose logs -f strapi` | Хвост логов Strapi |
| `docker compose down` | Остановить (volume сохраняется) |
| `docker compose down -v` | Остановить **и удалить БД** |

---

## 🔐 Переменные окружения

Корневой `.env` (для compose) — см. `.env.example`:

| Переменная | Назначение |
|---|---|
| `APP_KEYS`, `JWT_SECRET`, `ADMIN_JWT_SECRET`, `API_TOKEN_SALT`, `TRANSFER_TOKEN_SALT`, `ENCRYPTION_KEY` | Секреты Strapi. Сгенерировать: `node -e "console.log(require('crypto').randomBytes(16).toString('base64'))"` |
| `DATABASE_*` | Параметры postgres |
| `STRAPI_API_TOKEN` | Для сидера, создаётся в admin → API Tokens |

`frontend-astro/.env`:

| Переменная | Назначение |
|---|---|
| `PUBLIC_STRAPI_URL` | URL Strapi API. Префикс `PUBLIC_` обязателен (Vite/Astro конвенция). По умолчанию `http://localhost:1337`. |

---

## ♿ Доступность и адаптив

- ✅ Responsive: 320 / 768 / 1280+
- ✅ Бургер-меню с focus trap, Esc, scroll-lock, `inert + aria-hidden` на остальном контенте
- ✅ Skip-link для клавиатуры
- ✅ `:focus-visible` стили
- ✅ `prefers-reduced-motion`
- ✅ Все touch targets ≥ 44px
- ✅ iOS no-zoom на input (font-size 16px)
- ✅ ARIA-роли на nav/main/banner/contentinfo, осмысленные `alt` на всех картинках
- ✅ Lighthouse Accessibility 100/100

---

## 📄 Лицензия

MIT. Картинки — Unsplash (свободная лицензия).
