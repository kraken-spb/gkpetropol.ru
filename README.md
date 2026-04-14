# Petropol Transport Platform (Next.js)

Production-ready scaffold for migrating `petropol.see.ru` to a modern full-stack platform.

## Stack

- Node.js + TypeScript
- Next.js (App Router)
- Tailwind CSS + shadcn/ui-style components
- PostgreSQL + Prisma ORM
- React Hook Form + Zod validation
- Docker + Nginx reverse proxy

## Implemented Scope

- Public multi-page website:
  - `/`
  - `/about`
  - `/services`
  - `/services/freight`
  - `/services/partial-load`
  - `/services/refrigerated`
  - `/services/multimodal`
  - `/cases`
  - `/reviews`
  - `/faq`
  - `/contacts`
  - `/privacy-policy`
  - `/personal-data-consent`
- Additional scalable sections:
  - `/regions/[slug]`
  - `/cargo/[slug]`
  - `/blog` and `/blog/[slug]`
- Lead forms with:
  - frontend + backend validation
  - honeypot + rate limit anti-spam
  - consent checkbox logging
  - UTM capture and persistence
- Integrations:
  - SMTP email notifications
  - Telegram Bot API notifications
  - CRM webhook push
- Admin zone (`/admin`) with auth and sections:
  - leads
  - services
  - cases
  - reviews
  - faq
  - pages
  - seo
  - users
  - settings
- SEO base:
  - metadata (title/description/OG/canonical)
  - `robots.ts`
  - `sitemap.ts`
  - schema.org (`Organization`/`LocalBusiness`/`FAQPage`)
  - breadcrumbs

## Architecture

Key folders:

- `app/` - routes, pages, API handlers
- `components/` - UI and layout components
- `features/` - feature-level validation and client helpers
- `lib/` - shared app config and metadata helpers
- `shared/` - shared constants
- `entities/` - domain types
- `server/` - backend services, auth, repositories, integrations
- `prisma/` - schema, migration, seed

## Quick Start (Local)

1. Install dependencies:

```bash
npm install
```

2. Create env file:

```bash
cp .env.example .env
```

3. Update `DATABASE_URL` for your local Postgres.

4. Generate Prisma client and run migrations:

```bash
npm run db:generate
npm run db:migrate
```

5. Seed initial data (services, FAQ, reviews, admin user):

```bash
npm run db:seed
```

6. Start dev server:

```bash
npm run dev
```

Open: [http://localhost:3000](http://localhost:3000)

## Admin Login

Credentials are seeded from env values:

- `ADMIN_DEFAULT_EMAIL`
- `ADMIN_DEFAULT_PASSWORD`

Default example values are in `.env.example`.

## Docker Start

```bash
docker compose up --build -d
```

Services:

- App: internal `3000`
- Nginx: `80`
- PostgreSQL: `5432`

## Scripts

- `npm run dev` - development
- `npm run build` - production build
- `npm run start` - start production server
- `npm run lint` - lint
- `npm run typecheck` - TypeScript check
- `npm run test` - tests
- `npm run db:migrate` - Prisma migrate dev
- `npm run db:seed` - seed DB

## Security Notes

- Configure a strong `AUTH_SECRET` in production.
- Use real legal text for privacy and consent pages (current seed contains starter placeholders).
- Set SMTP/Telegram/CRM env values before enabling production lead notifications.
- Run behind HTTPS (Nginx + TLS certificates).

## Deployment

See full guide: `docs/deploy.md`
