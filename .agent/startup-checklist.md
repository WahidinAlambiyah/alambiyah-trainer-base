# Startup Checklist

Before making changes:

- Identify the current phase in `docs/02-planning/phases.md`.
- If starting Phase 1 work, read `docs/reviews/foundation-design-review.md` first.
- Read the relevant docs for the task.
- Read `docs/02-planning/phase-1-authentication-design.md` before auth implementation work.
- Confirm task scope and allowed files.
- Confirm out-of-scope items.
- Confirm package-manager work uses pnpm and does not introduce npm, Yarn, or Bun lockfiles.
- Avoid future phase work.
- Avoid architecture changes without an ADR.
- For DB-changing tasks, check the migration baseline decision in `docs/03-architecture/database.md`.
- Check `git status --short`.
- For documentation-only tasks, do not run commands that rewrite source files.
