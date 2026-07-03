# Deployment

## Prerequisites

- GitHub repository with the monorepo
- Supabase PostgreSQL database
- Upstash Redis instance
- OpenAI API key (optional)

## Environment Variables

Set these in your hosting platform:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | Supabase PostgreSQL connection string |
| `JWT_SECRET` | 64-char random secret for access tokens |
| `JWT_REFRESH_SECRET` | 64-char random secret for refresh tokens |
| `UPSTASH_REDIS_REST_URL` | Redis REST URL from Upstash |
| `UPSTASH_REDIS_REST_TOKEN` | Redis REST token from Upstash |
| `AI_PROVIDER` | `mock` (default) or `openai` |
| `AI_API_KEY` | OpenAI API key (if provider is openai) |
| `PORT` | Server port (3001) |
| `NODE_ENV` | `production` |
| `APP_URL` | Frontend URL |
| `CORS_ORIGIN` | Frontend URL for CORS |

## Deploying to Vercel

### API

1. Connect GitHub repo to Vercel
2. Set **Root Directory** to `apps/api`
3. Build command:
   ```bash
   cd ../.. && pnpm install && pnpm db:generate && pnpm --filter @alambiyah/api build
   ```
4. Output directory: `dist`
5. Add all environment variables above
6. Set `NODE_ENV=production`

### Web

1. Create a separate Vercel project
2. Set **Root Directory** to `apps/web`
3. Build command:
   ```bash
   cd ../.. && pnpm install && pnpm --filter @alambiyah/web build
   ```
4. Output directory: `.next`
5. Add `NEXT_PUBLIC_API_URL` pointing to deployed API

## Database Migrations

```bash
# Development: push schema directly
pnpm db:push

# Production: use migrations
cd apps/api
npx prisma migrate deploy
```

## CI/CD

Example GitHub Actions workflow:

```yaml
name: CI
on: [push, pull_request]
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - run: pnpm install
      - run: pnpm lint
  typecheck:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - run: pnpm install
      - run: pnpm db:generate
      - run: pnpm -r build
```
