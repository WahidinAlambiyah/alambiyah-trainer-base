# Backend Guidelines

Backend implementation lives in `apps/api`.

## Rules
- Keep controllers thin.
- Put business logic in services.
- Validate external input with DTOs.
- Use Prisma only from backend services.
- Use Upstash Redis REST through `@upstash/redis` for temporary operational state.
- Do not add dependencies without documenting the reason.
- Update ADRs or architecture docs when architecture changes.

## Related Docs
- `docs/architecture/coding-standards.md`
- `docs/architecture/api-conventions.md`
- `docs/adr/0002-authentication.md`
- `docs/adr/0005-redis.md`
