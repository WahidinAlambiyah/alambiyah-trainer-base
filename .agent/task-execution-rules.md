# Task Execution Rules

## Before Coding
- Read relevant docs before changing files.
- Confirm the current phase and task scope.
- List assumptions and risks when the task is ambiguous.

## During Work
- Do not change unrelated files.
- Do not create new frameworks without approval.
- Do not create mobile app files until Phase 8.
- Do not access Prisma directly from frontend code.
- Backend changes stay in `apps/api`.
- Web changes stay in `apps/web`.
- Shared types stay in `packages/shared`.
- Update docs when architecture changes.

## Validation
- Run safe validation commands after implementation when appropriate.
- For documentation-only tasks, avoid commands that rewrite source files.
- Report skipped validation with exact reasons.
