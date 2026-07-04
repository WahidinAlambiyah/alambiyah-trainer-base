# Alambiyah Trainer

**AI-powered personal trainer platform.**

A production-grade monorepo built with NestJS, Next.js, and TypeScript — designed for maintainability, scalability, and clean architecture.

---

## Architecture

```
apps/
  api/          NestJS REST API (REST, JWT auth, Prisma, Redis, AI)
  web/          Next.js frontend (dashboard, landing page)
packages/
  shared/       Shared TypeScript types, constants, and interfaces
docs/           Engineering handbook, planning, ADRs, and architecture docs
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | NestJS 11, TypeScript, Prisma 6 |
| Database | PostgreSQL (Supabase) |
| Cache | Upstash Redis REST via @upstash/redis |
| Auth | Custom JWT + Refresh Tokens + bcrypt |
| AI | Provider-agnostic (OpenAI, Mock) |
| Frontend | Next.js 15, React 19, Tailwind CSS 4 |
| Monorepo | pnpm workspaces |

## Quick Start

```bash
pnpm install

# Generate Prisma client
pnpm db:generate

# Start API + Web
pnpm dev

# Or individually:
pnpm dev:api
pnpm dev:web
```

## Services

| Service | URL |
|---------|-----|
| Web App | http://localhost:3000 |
| API | http://localhost:3001/api |
| Health | http://localhost:3001/health |
| Swagger Docs | http://localhost:3001/api/docs |

## Project Roadmap

- [x] Monorepo setup with pnpm workspaces
- [x] NestJS API scaffold with modular architecture
- [x] Prisma schema with enums, 10+ models, proper relations
- [x] JWT authentication structure (bcrypt, refresh tokens, roles)
- [x] Provider-agnostic AI module (OpenAI, Mock)
- [x] Redis abstraction (cache, rate limiting, sessions, AI memory)
- [ ] Full JWT strategy implementation
- [ ] User registration and authentication endpoints
- [ ] Exercise library CRUD
- [ ] Workout session tracking
- [ ] AI chat integration
- [ ] Progress tracking and analytics
- [ ] Web dashboard

## Coding Standards

- **TypeScript strict mode** enabled across all packages
- **ESLint** + **Prettier** for consistent code style
- **NestJS module pattern**: controller → service → DTO → module
- **Provider pattern** for swappable integrations (AI, cache)
- **Unused parameters** prefixed with `_` (TypeScript convention)
- **Conventional commits** recommended

## Engineering Handbook

- Project principles: `docs/project-principles.md`
- Phase plan: `docs/planning/phases.md`
- Definition of Done: `docs/planning/definition-of-done.md`
- ADRs: `docs/adr/`
- AI agent rules: `.agent/working-rules.md`
