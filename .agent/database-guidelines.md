# Database Guidelines

The canonical schema is `apps/api/prisma/schema.prisma`.

## Rules
- Do not modify Prisma schema during documentation-only tasks.
- Use canonical Prisma model names consistently.
- Do not rename Prisma models without explicit approval.
- Use migrations for production schema changes.
- Use `@@map` or `@map` for future physical snake_case mapping instead of duplicate models.

## Current Models
`User`, `UserProfile`, `RefreshToken`, `Exercise`, `WorkoutPlan`, `WorkoutSession`, `WorkoutExercise`, `WorkoutSet`, `ChatMessage`, `AiRecommendation`.

## Related Docs
- `docs/architecture/database.md`
- `docs/adr/0003-database.md`
