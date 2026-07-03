# Alambiyah Trainer

AI-powered personal trainer platform. A monorepo built with NestJS, Next.js, and TypeScript.

## Tech Stack

- **Backend:** NestJS + Prisma + PostgreSQL
- **Frontend:** Next.js + TypeScript + Tailwind CSS
- **Cache:** Upstash Redis
- **Auth:** Custom JWT
- **AI:** Provider-ready (OpenAI)

## Quick Start

```bash
# Install dependencies
pnpm install

# Generate Prisma client
pnpm db:generate

# Start development
pnpm dev
```

## Services

| Service | URL |
|---------|-----|
| Web App | http://localhost:3000 |
| API | http://localhost:3001/api |
| Health | http://localhost:3001/health |
| API Docs | http://localhost:3001/api/docs |

## Project Structure

```
alambiyah-trainer/
├── apps/
│   ├── api/        # NestJS backend
│   └── web/        # Next.js frontend
├── packages/
│   └── shared/     # Shared types & constants
├── docs/           # Documentation
└── pnpm-workspace.yaml
```
