# Deployment Guide

## 1. Server Requirements

- Linux server with Docker Engine + Docker Compose
- Domain name pointed to server IP
- Open ports: `80` and `443`

## 2. Prepare Environment

1. Copy project to server.
2. Create `.env` from `.env.example`.
3. Set production values:
   - `NEXT_PUBLIC_SITE_URL=https://your-domain`
   - `DATABASE_URL`
   - `AUTH_SECRET` (long random string)
   - SMTP/Telegram/CRM keys

## 3. Build and Run

```bash
docker compose up --build -d
```

## 4. Run DB Migration + Seed

From app container:

```bash
docker compose exec app npm run db:deploy
docker compose exec app npm run db:seed
```

## 5. Configure HTTPS

Option A: Put TLS termination in external reverse proxy/load balancer.

Option B: Extend `nginx/default.conf` with SSL certs and redirect HTTP -> HTTPS.

## 6. Monitoring and Logs

- App logs:

```bash
docker compose logs -f app
```

- Nginx logs:

```bash
docker compose logs -f nginx
```

- DB logs:

```bash
docker compose logs -f db
```

## 7. Update Procedure

```bash
git pull
docker compose up --build -d
docker compose exec app npm run db:deploy
```

## 8. Production Checklist

- [ ] `AUTH_SECRET` changed
- [ ] SMTP works
- [ ] Telegram bot works (if used)
- [ ] CRM webhook works (if used)
- [ ] legal pages reviewed by lawyer
- [ ] sitemap and robots accessible
- [ ] admin default password changed
