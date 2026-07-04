# Git Workflow

This workflow keeps changes reviewable and traceable.

## Branch Naming
Use short, descriptive branch names:

- `chore/ai-agent`
- `docs/engineering-governance`
- `feat/auth-login`
- `fix/workout-session-validation`
- `refactor/progress-service`

## Commit Naming
Use Conventional Commits:

- `docs: add architecture decision records`
- `feat: implement auth login`
- `fix: validate workout set payload`
- `refactor: move progression logic into service`
- `test: cover refresh token revocation`
- `chore: update dependencies`

## Merge Strategy
- Prefer pull requests for all mainline changes.
- Keep PRs focused on one task or decision.
- Squash merge is acceptable for small focused branches.
- Preserve separate commits when they tell a useful implementation story.

## Rebase Strategy
- Rebase local branches before opening or updating a PR when it keeps history clean.
- Do not rebase shared branches without coordination.
- Resolve conflicts by preserving current architecture and documented decisions.

## Pull Request Expectations
- State the objective and scope.
- Link related tasks, ADRs, and docs.
- List validation commands and results.
- Call out skipped validation with exact reasons.
- Identify migrations, dependencies, or architecture changes clearly.

## Review Checklist
- Scope matches the task.
- No unrelated modules changed.
- Business logic is in services.
- Controllers stay thin.
- DTO validation covers external input.
- Prisma model names and API terminology are consistent.
- Documentation is updated for architecture or behavior changes.
- Security-sensitive data is not logged or exposed.

## Documentation-Only PRs
Documentation-only PRs must not modify application code, Prisma schema, generated files, package manifests, lockfiles, or build artifacts unless explicitly approved.
