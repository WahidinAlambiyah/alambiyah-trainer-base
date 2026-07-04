# AI Agent Working Rules

These rules apply to AI coding agents working in this repository.

## Scope Control
- Never modify unrelated modules.
- Never implement future phases unless explicitly requested.
- Always respect the current project phase.
- Do not create `apps/mobile` until Phase 8 is approved.
- Prefer extending existing modules over rewriting them.

## Architecture Control
- Never change architecture without updating the relevant architecture document or ADR.
- Never introduce a new dependency without documenting why.
- Never duplicate business rules across controllers, services, clients, or AI prompts.
- Never rename Prisma models without explicit approval.
- Never create duplicate Prisma models for alternate table naming.

## Backend Rules
- Keep controllers thin.
- Keep business logic inside services.
- Do not bypass DTO validation.
- Backend changes stay in `apps/api`.
- Prisma access stays in the backend.
- Do not expose secrets, tokens, passwords, or full AI context in logs.

## Frontend Rules
- Web changes stay in `apps/web`.
- Frontend must call API contracts instead of importing backend internals.
- Shared types belong in `packages/shared`.
- The web development URL is `http://localhost:3000`.
- The API development URL is `http://localhost:3001/api`.

## Documentation Rules
- Read relevant docs before coding.
- Update documentation when architecture changes.
- Keep current implementation, planned implementation, and future ideas distinct.
- Do not present future work as already implemented.

## Validation Rules
- Run appropriate validation after changes when safe.
- Do not run commands that rewrite source files during documentation-only tasks.
- If non-documentation files change unexpectedly, revert them when safe or report exactly why.
