# Database Conventions

The canonical schema is `apps/api/prisma/schema.prisma`. Current persistence uses Prisma ORM with Supabase PostgreSQL.

## Current Models
Use these Prisma model names consistently:

- `User`
- `UserProfile`
- `RefreshToken`
- `Exercise`
- `WorkoutPlan`
- `WorkoutSession`
- `WorkoutExercise`
- `WorkoutSet`
- `ChatMessage`
- `AiRecommendation`

Do not introduce alternate names for `WorkoutExercise` or `WorkoutSet` in documentation or code.

## UUID Usage
- Primary keys use UUID strings.
- Do not expose sequential implementation assumptions.
- Client-generated IDs require explicit approval and validation.

## Timestamp Conventions
- Use `createdAt` for creation time.
- Use `updatedAt` for mutable records.
- Use domain-specific timestamps for business events, such as `startTime`, `endTime`, `expiresAt`, `revokedAt`, and `appliedAt`.
- Store timestamps in the database as timezone-aware values through PostgreSQL/Prisma defaults.

## Soft Delete Strategy
The current schema does not define a universal soft-delete field.

When soft delete is needed later:
- Add it deliberately per model.
- Document read filtering rules.
- Decide whether unique indexes should account for deleted records.
- Do not silently hide records without service-level tests.

## Audit Fields
Current models use a minimal audit pattern:
- `createdAt`
- `updatedAt`
- Domain-specific lifecycle fields where needed.

Future audit expansion, such as `createdBy`, `updatedBy`, or audit logs, requires an ADR or architecture update.

## Naming Conventions
- Prisma models use PascalCase.
- Prisma fields use camelCase.
- Enums use PascalCase names with UPPER_SNAKE_CASE values.
- Future physical snake_case table or column names should use Prisma `@@map` and `@map`.
- Do not create duplicate Prisma models only to satisfy table naming preferences.

## Relationship Conventions
- Define explicit relations in Prisma.
- Use cascade delete only when child data has no independent meaning after parent deletion.
- Use nullable relations when the related record can validly disappear, such as optional workout plan links.
- Add indexes for frequently queried foreign keys.

## Index Strategy
- Index foreign keys used in common lookups.
- Add unique indexes for true business uniqueness only.
- Add compound indexes only after a query pattern exists.
- Do not add speculative indexes without a documented query need.

## Migration Strategy
- Development schema changes must be reviewed before merging.
- Production changes must use Prisma migrations.
- Migration files should be small and tied to the task that requires them.
- Destructive changes require backup and rollback planning.
- Raw SQL is allowed only when Prisma cannot express the required behavior cleanly.

## Seed Strategy
- Seed data should be deterministic.
- Seed scripts must not include real user data.
- Exercise master data can be seeded when Phase 2 requires it.
- Production seed behavior must be explicitly documented before use.

## AI Memory
Current implementation has no `AiMemory` Prisma model.

Planned future direction:
- `UserProfile` stores stable user facts.
- Future `AiMemory` stores AI-generated summaries and long-term context.
- Temporary AI memory may use Upstash Redis REST with TTL.

## Related Documents
- [ADR-0003 Database](../adr/0003-database.md)
- [ADR-0005 Redis](../adr/0005-redis.md)
- [AI Safety](ai-safety.md)
