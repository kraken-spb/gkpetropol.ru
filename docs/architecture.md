# Architecture Notes

## Layers

- UI: `components/`
- Feature logic: `features/`
- Server logic: `server/`
- Persistence: `prisma/` + repositories

## Request Flow (Lead Form)

1. User submits form in `components/forms/*`.
2. Payload is validated on client with `Zod`.
3. API route `/api/leads` validates again on server.
4. Rate-limit + honeypot checks are applied.
5. Lead is saved to PostgreSQL via Prisma.
6. Notifications are sent to SMTP/Telegram/CRM.

## Admin Auth

- Login via `/api/admin/login`
- Session token is signed JWT (`jose`) in `httpOnly` cookie
- `middleware.ts` protects `/admin/*` and `/api/admin/*`

## Scalability Hooks

- Dynamic SEO sections (`/regions/[slug]`, `/cargo/[slug]`, `/blog/[slug]`)
- Content/SEO tables for managed pages and services
- External integration points are isolated in `server/integrations/*`
