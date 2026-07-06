# Working Rules

- Read `.agent/context.md` and `.agent/startup-checklist.md` before changing files.
- Follow the current phase in `docs/02-planning/phases.md`.
- Use `docs/` as the source of truth.
- Keep `.agent/` short and action-oriented.
- Never modify unrelated modules.
- Never implement future phases unless explicitly requested.
- Do not create `apps/mobile` until Phase 8 is approved.
- Do not introduce dependencies without documenting why.
- Do not change architecture without updating ADRs in `docs/06-adr/`.
- Keep controllers thin and business logic in services.
- Do not access Prisma from frontend code.
- For documentation-only tasks, modify documentation files only.
