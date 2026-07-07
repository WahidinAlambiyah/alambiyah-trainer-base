# Package Manager Policy

## Canonical Package Manager

pnpm is the canonical package manager for this repository.

Contributors and AI agents should use pnpm commands for workspace install, build, lint, Prisma generation, and future tests unless a task explicitly authorizes another tool.

## Lockfile Policy

- The pnpm lockfile should be the canonical dependency lockfile.
- `bun.lock` is not canonical.
- `package-lock.json` is not canonical.
- Yarn lockfiles are not canonical.
- AI agents and contributors must not introduce npm, Yarn, or Bun lockfiles during normal work.
- Existing non-canonical lockfiles must not be deleted in documentation-only tasks unless the task explicitly approves repository cleanup.

## Current Repository State

The repository currently still contains non-canonical lockfiles. This is a tracked recommendation, not a blocker to starting Phase 1 if the team accepts the risk. A future config cleanup task should remove or otherwise resolve non-canonical lockfiles and optionally add a root `packageManager` field.

## packageManager Field

The root `package.json` should add a `packageManager` field later if the project decides to enforce a specific pnpm version. That change affects package metadata and should be done in an approved configuration task, not in documentation-only work.

## Expected Commands

Use root scripts where possible:

```bash
pnpm install
pnpm dev
pnpm build
pnpm lint
pnpm db:generate
```

Use filtered commands for package-specific validation:

```bash
pnpm --filter @alambiyah/api build
pnpm --filter @alambiyah/web build
pnpm --filter @alambiyah/api db:generate
```

## AI Agent Rules

- Do not run `npm install`, `yarn install`, `bun install`, or equivalent commands unless explicitly approved.
- Do not create or update non-pnpm lockfiles.
- Report existing lockfile inconsistencies instead of silently normalizing them.
