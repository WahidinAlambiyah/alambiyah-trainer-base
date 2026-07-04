# Monorepo Workspace Rules

## Directory Map
- `/apps/api`: NestJS backend API.
- `/apps/web`: Next.js web application.
- `/packages/shared`: Shared TypeScript types, constants, and interfaces.
- `/docs`: Engineering handbook, planning, architecture, and ADRs.
- `/.agent`: AI agent operating rules.

## Future Work
`apps/mobile` is future Phase 8 work. Do not create mobile files until Phase 8 is explicitly approved.

## Agent Execution Guardrails
- Backend work stays inside `/apps/api` unless shared contracts are explicitly required.
- Web work stays inside `/apps/web`.
- Shared contracts stay inside `/packages/shared`.
- Frontend code must not import NestJS modules or Prisma directly.
- All client communication with backend behavior must go through the REST API at `http://localhost:3001/api`.
