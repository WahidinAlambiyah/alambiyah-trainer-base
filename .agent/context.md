# AI Context Briefing

## What This Project Is
Alambiyah Trainer is an AI-assisted personal training platform. It is currently a portfolio-quality engineering project with possible future commercial direction.

## Current Goal
The current goal is Phase 0 - Foundation: organize documentation, architecture decisions, task planning, and AI-agent rules before product feature work expands.

## Long-Term Direction
The project may become a SaaS or commercial fitness product later, but it is not commercially ready. Safety, privacy, reliability, testing, and product validation must improve first.

## Current Monorepo Structure
```text
apps/api
apps/web
packages/shared
docs
.agent
```

## Current Stack
- Backend: NestJS, Prisma, Supabase PostgreSQL.
- Web: Next.js.
- Redis: Upstash Redis REST.
- AI: provider abstraction with mock provider.
- Monorepo: pnpm workspaces.

## What Not To Change
- Do not create `apps/mobile`.
- Do not modify Prisma schema unless a task explicitly allows it.
- Do not change package files or lockfiles during documentation-only tasks.
- Do not implement future phases without approval.
- Do not access Prisma from frontend code.

## Read First
- `docs/00-overview/vision.md`
- `docs/02-planning/phases.md`
- `docs/02-planning/tasks.md`
- `docs/03-architecture/overview.md`
- `.agent/startup-checklist.md`
- `.agent/working-rules.md`
