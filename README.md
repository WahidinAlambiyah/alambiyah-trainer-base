# Alambiyah Trainer

AI-assisted personal training platform built as a long-term portfolio engineering project with a possible future commercial direction.

## Current Status
Current phase: Phase 0 - Foundation.

The project is not commercially ready. Documentation, architecture governance, and phase planning are the current source of truth before product implementation expands.

## Tech Stack
- Backend: NestJS, Prisma, Supabase PostgreSQL.
- Web: Next.js.
- Shared package: TypeScript contracts in `packages/shared`.
- Redis: Upstash Redis REST.
- AI: provider abstraction with mock provider.
- Monorepo: pnpm workspaces.

## Local URLs
| Service | URL |
|---|---|
| Web | http://localhost:3000 |
| API | http://localhost:3001/api |
| API Docs | http://localhost:3001/api/docs |
| Health | http://localhost:3001/health |

## Documentation
- Handbook overview: `docs/00-overview/vision.md`
- Phase plan: `docs/02-planning/phases.md`
- Task backlog: `docs/02-planning/tasks.md`
- Architecture overview: `docs/03-architecture/overview.md`
- AI agent guide: `.agent/AGENTS.md`
