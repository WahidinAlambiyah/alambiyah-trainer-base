# Database Guidelines

The canonical schema is `apps/api/prisma/schema.prisma`.

## Current Prisma Models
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

## Rules
- Use current Prisma model names in docs, code, and tasks.
- Do not introduce duplicate names for the same concept.
- Future physical snake_case table names should use Prisma `@@map` or `@map`.
- Do not modify Prisma schema during documentation-only tasks.
- Do not rename Prisma models without explicit approval.

## AI Memory
Current schema has no `AiMemory` model.

Planned future direction:
- `UserProfile` stores stable user facts.
- Future `AiMemory` stores AI-generated summaries and long-term context.
- Temporary AI memory can use Redis with TTL.
