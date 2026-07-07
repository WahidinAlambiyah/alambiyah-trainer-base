# Architecture Overview

## Current Monorepo Structure
```text
apps/
  api/       NestJS backend API
  web/       Next.js web application
packages/
  shared/    Shared TypeScript contracts and constants
docs/        Human-facing engineering and product handbook
.agent/      Short AI-agent guidance
```

`apps/mobile` is future Phase 8 work and must not be created now.

## Current Stack
- Backend: NestJS, TypeScript.
- Web: Next.js, React, TypeScript.
- Database: Supabase PostgreSQL.
- ORM: Prisma.
- Redis: Upstash Redis REST through `@upstash/redis`.
- AI: provider abstraction with mock provider and future production providers.
- Monorepo: pnpm workspaces.

## Architecture Principles
- Backend first.
- API first.
- Database is the source of truth.
- AI assists but does not own business rules.
- Controllers stay thin.
- Business logic belongs in services.
- Frontend clients use API contracts and do not import backend internals.

## Data Flow
```text
Web Client -> NestJS API -> Prisma -> Supabase PostgreSQL
                         -> Upstash Redis REST
                         -> AI Provider abstraction
```

## Current vs Planned
Current:
- API and web scaffolds exist.
- Prisma schema exists.
- Redis and AI provider abstractions exist.
- Documentation is being organized as the source of truth.

Planned:
- Full authentication behavior.
- Workout CRUD.
- Deterministic progression rules.
- AI trainer behavior with safety controls.
- Progress analytics.

Future:
- Mobile application.
- Commercial coach/admin workflows.
- Monetization features.

## Related Documents
- [API Conventions](api-conventions.md)
- [Scaffold Policy](scaffold-policy.md)
- [Database](database.md)
- [Coding Standards](coding-standards.md)
- [ADR Index](../06-adr/0001-monorepo.md)
