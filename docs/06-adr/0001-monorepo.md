# ADR-0001: pnpm Monorepo

## Status
Accepted

## Context
Alambiyah Trainer contains a NestJS API, a Next.js web app, and shared TypeScript contracts. These parts must evolve together without duplicating types, constants, or build conventions.

## Decision
Use a pnpm workspace monorepo.

## Rationale
- One repository keeps API, web, and shared package changes reviewable in a single pull request.
- `packages/shared` can publish internal contracts to both `apps/api` and `apps/web` without copy-paste.
- Consistent TypeScript, lint, and build scripts reduce setup drift.
- Cross-package refactors are easier before the product has multiple independently deployed clients.

## Trade-offs
- The repository needs clear ownership rules so unrelated apps are not changed casually.
- CI can become slower if every package is always built for every change.
- Dependency boundaries must be enforced by convention and review.

## Consequences
- Contributors must understand workspace boundaries before changing code.
- Shared types should be promoted deliberately, not by default.
- Future mobile work can fit the monorepo, but `apps/mobile` remains Phase 8 future work.

## Related Documents
- [Architecture Overview](../03-architecture/overview.md)
- [Phase Plan](../02-planning/phases.md)
- [AI Working Rules](../../.agent/working-rules.md)
