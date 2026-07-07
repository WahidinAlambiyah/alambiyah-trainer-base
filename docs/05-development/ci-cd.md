# CI/CD

Status: Documentation-only minimum gate. Do not create GitHub Actions workflows until explicitly approved.

## Minimum CI Expectations Before Phase 1 PRs

Phase 1 authentication changes should not merge without a repeatable validation gate. The initial CI design should run the following checks when scripts and dependencies are available:

- Install dependencies with pnpm.
- Verify package-manager consistency.
- Run Prisma generate.
- Build the API package.
- Build the web package.
- Run lint.
- Run tests when test scripts exist.
- Run documentation-only validation for docs-only PRs.
- Confirm formatters did not rewrite source unexpectedly.

## Recommended Command Shape

These commands describe the expected gate, not a currently approved workflow file:

```bash
pnpm install --frozen-lockfile
pnpm --filter @alambiyah/api db:generate
pnpm --filter @alambiyah/api build
pnpm --filter @alambiyah/web build
pnpm -r lint
pnpm -r test
```

If test scripts do not exist yet, CI design should make that gap visible instead of silently skipping auth validation.

No CI workflow exists yet. This is a tracked recommendation for Phase 1, not a claim that CI is already operational.

## Docs-Only PR Validation

Documentation-only PRs should avoid commands that rewrite source files. Minimum validation:

```bash
git status --short
git diff --check
```

Optional documentation checks may include targeted `rg` searches for stale terms, contradictions, or future-phase claims.

## Package Manager Consistency Check

CI should eventually fail when npm, Yarn, or Bun lockfiles are introduced without approval. Until the lockfile cleanup task is approved, CI documentation treats pnpm as canonical and other lockfiles as non-canonical repository debt.

## Formatter Safety

Formatter commands that write files should not run automatically on documentation-only PRs. If formatting is added to CI, prefer check-only mode for validation.
