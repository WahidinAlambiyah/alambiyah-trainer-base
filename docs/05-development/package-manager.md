# Package Manager Policy

## Canonical Package Manager

pnpm is the canonical package manager for this repository.

Contributors and AI agents should use pnpm commands for workspace install, build, lint, Prisma generation, and future tests unless a task explicitly authorizes another tool.

## Lockfile Policy

- `pnpm-lock.yaml` is the canonical dependency lockfile.
- `bun.lock` is not canonical.
- `package-lock.json` is not canonical.
- Yarn lockfiles are not canonical.
- AI agents and contributors must not introduce npm, Yarn, or Bun lockfiles during normal work.

## Current Repository State

The repository enforces pnpm with the root `packageManager` field:

```json
"packageManager": "pnpm@11.1.2"
```

The repository has a canonical `pnpm-lock.yaml`. Non-canonical npm, Yarn, and Bun lockfiles should not be present.

## packageManager Field

The root `packageManager` field should be updated only through an approved package-manager maintenance task. Do not change the pnpm version casually during feature work.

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
- Report package-manager inconsistencies instead of silently normalizing them.
