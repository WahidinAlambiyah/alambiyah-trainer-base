# Development Guide

## Prerequisites

- Node.js >= 18
- pnpm >= 8
- PostgreSQL 15+ (or Supabase account)
- Redis (or Upstash account)

## Setup

```bash
# 1. Clone the repository
git clone <repo-url>
cd alambiyah-trainer

# 2. Install dependencies
pnpm install

# 3. Set up environment variables
cp .env.example apps/api/.env
# Edit apps/api/.env with your credentials

# 4. Generate Prisma client
pnpm db:generate

# 5. Push schema to database
pnpm db:push

# 6. Start development
pnpm dev
```

## Development Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Run API and Web simultaneously |
| `pnpm dev:api` | Run API only |
| `pnpm dev:web` | Run Web only |
| `pnpm build` | Build all packages |
| `pnpm lint` | Lint all packages |
| `pnpm format` | Format all files |
| `pnpm db:generate` | Generate Prisma client |
| `pnpm db:push` | Push schema to database |
| `pnpm db:studio` | Open Prisma Studio |

## Conventions

### Code Style
- TypeScript strict mode enabled
- ESLint with TypeScript rules
- Prettier for formatting
- Unused parameters prefixed with `_`

### Commits
- Conventional commits recommended
- Prefix: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`

## Deployment (Vercel)

### API
1. Push to GitHub
2. Import `apps/api` as a Vercel project
3. Set build command: `cd ../.. && pnpm install && pnpm --filter @alambiyah/api build`
4. Set output directory: `dist`
5. Configure environment variables in Vercel dashboard

### Web
1. Import `apps/web` as a Vercel project
2. Set build command: `cd ../.. && pnpm install && pnpm --filter @alambiyah/web build`
3. Set output directory: `.next`
4. Configure `NEXT_PUBLIC_API_URL` in Vercel dashboard
