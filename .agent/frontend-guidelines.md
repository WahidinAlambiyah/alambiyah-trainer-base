# Frontend Guidelines

Frontend implementation lives in `apps/web`.

## Rules
- Call the REST API at `http://localhost:3001/api`.
- Do not import Prisma or NestJS internals.
- Use `packages/shared` for shared contracts when needed.
- Keep UI behavior aligned with documented API contracts.
- Do not create mobile app files until Phase 8 is explicitly approved.

## Related Docs
- `docs/architecture/api-conventions.md`
- `docs/planning/phases.md`
- `.agent/working-rules.md`
