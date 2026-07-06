# ADR-0003: Prisma with Supabase PostgreSQL

## Status
Accepted

## Context
The product needs relational data for users, profiles, workouts, sessions, sets, chat messages, and AI recommendations. The schema must remain type-safe and reviewable.

## Decision
Use Prisma ORM with Supabase PostgreSQL.

## Rationale
- Prisma gives type-safe access to the current models.
- PostgreSQL fits relational workout data and future reporting needs.
- Supabase provides managed PostgreSQL while still allowing standard SQL and Prisma migrations.
- Schema changes are visible in `apps/api/prisma/schema.prisma`.

## Migration Strategy
- Development may use Prisma generation and controlled local schema updates.
- Production must use reviewed migrations, not ad hoc database changes.
- Migrations must be small, reversible where practical, and tied to the task that requires them.
- Future snake_case table names should use Prisma `@@map` and `@map`, not duplicate models.

## Trade-offs
- Prisma adds an abstraction layer that must be understood before writing optimized queries.
- Some advanced PostgreSQL features may require raw SQL.
- Database changes require disciplined review because they affect all product layers.

## Consequences
- Prisma model names are canonical in docs and code.
- Schema changes must be planned and reviewed.
- Frontend code must not access Prisma directly.

## Related Documents
- [Database](../03-architecture/database.md)
- [Business Rules](../01-product/business-rules.md)
