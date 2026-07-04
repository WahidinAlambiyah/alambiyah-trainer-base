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

## Future Scalability
The monorepo can scale by adding package-level CI filters, stricter dependency rules, and package ownership. `apps/mobile` remains future Phase 8 work and must not be created until approved.

## Related Documents
- [Project Principles](../project-principles.md)
- [Phase Plan](../planning/phases.md)
- [AI Working Rules](../../.agent/working-rules.md)
