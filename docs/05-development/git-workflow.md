# Git Workflow

## Branch Naming
Use short, descriptive branch names:
- `docs/handbook-refactor`
- `feat/auth-login`
- `fix/workout-session-validation`
- `refactor/progress-service`
- `chore/ai-agent`

## Commit Naming
Use Conventional Commits:
- `docs: refactor engineering handbook`
- `feat: implement auth login`
- `fix: validate workout set payload`
- `refactor: move progression logic into service`
- `test: cover refresh token revocation`
- `chore: update dependencies`

## Pull Request Checklist
- State objective and scope.
- Link related task, phase, and ADR.
- List validation commands and results.
- Identify skipped validation with exact reasons.
- Call out migrations, dependencies, and architecture changes.
- Confirm no unrelated files changed.

## Rebase and Merge Guidance
- Rebase local branches when it keeps history easy to review.
- Do not rebase shared branches without coordination.
- Prefer focused PRs over broad mixed changes.
- Squash merge is acceptable for small focused branches.

## Documentation-Only PRs
Documentation-only PRs must not modify application code, Prisma schema, generated files, package manifests, lockfiles, or build artifacts unless explicitly approved.
