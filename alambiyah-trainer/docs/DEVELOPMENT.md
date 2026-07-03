# Development Guide — Alambiyah Trainer

## Prerequisites

- **Node.js** >= 20
- **pnpm** >= 9 (`npm install -g pnpm`)
- **PostgreSQL** (local or Supabase connection string)
- **Redis** (local or Upstash REST URL)

## Setup

```bash
# 1. Clone the repo
git clone <repo-url>
cd alambiyah-trainer

# 2. Install dependencies
pnpm install

# 3. Copy environment files
cp .env.example apps/api/.env
# Fill in your database URL and secrets

# 4. Generate Prisma client & push schema
cd apps/api
pnpm db:generate
pnpm db:push
cd ../..
```

## Running Locally

### All apps

```bash
pnpm dev
```

This starts both the API (port 3001) and web app (port 3000) concurrently.

### API only

```bash
pnpm dev:api
```

### Web only

```bash
pnpm dev:web
```

## Verifying

After starting, you should be able to access:

| Service      | URL                          |
|-------------|------------------------------|
| Web app     | http://localhost:3000         |
| API health  | http://localhost:3001/health  |
| Swagger docs| http://localhost:3001/api/docs|

## Environment Variables

| Variable                  | Description                 | Required |
|---------------------------|-----------------------------|----------|
| `DATABASE_URL`            | PostgreSQL connection       | Yes      |
| `JWT_SECRET`              | JWT signing secret          | Yes      |
| `JWT_REFRESH_SECRET`      | JWT refresh token secret    | Yes      |
| `UPSTASH_REDIS_REST_URL`  | Upstash Redis REST URL      | No       |
| `UPSTASH_REDIS_REST_TOKEN`| Upstash Redis REST token    | No       |
| `AI_PROVIDER`             | AI provider (openai/anthropic)| No     |
| `AI_API_KEY`              | AI provider API key         | No       |
| `API_PORT`                | API server port (default 3001)| No     |

## Useful Commands

```bash
# Lint all packages
pnpm lint

# Format code
pnpm format

# Build all packages
pnpm build

# Prisma Studio (database GUI)
cd apps/api && pnpm db:studio
```

## Deployment (Vercel)

### API

1. Connect the `apps/api` directory as a Vercel project
2. Set the build command: `cd ../.. && pnpm install --frozen-lockfile && pnpm --filter @alambiyah/api build`
3. Set the output directory: `dist`
4. Add all environment variables from `.env.example`

### Web

1. Connect the `apps/web` directory as a Vercel project
2. Set the build command: `cd ../.. && pnpm install --frozen-lockfile && pnpm --filter @alambiyah/web build`
3. Set `NEXT_PUBLIC_API_URL` to your production API URL

## Planned Modules

See [API_ROUTES.md](./API_ROUTES.md) for the full list of API endpoints and [SDD.md](./SDD.md) for architecture details.
