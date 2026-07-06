# Business Rules

## Safety
- AI must not diagnose medical conditions.
- Red-flag symptoms require conservative stop-exercise guidance.
- Normal fatigue should be distinguished from possible injury in beginner-friendly language.

## Workout Progression
- Workout progression must be deterministic service logic.
- AI may assist with explanation, but it must not be the only place where progression rules live.
- Progression must consider recent performance and safety constraints.

## AI Context
- AI should use minimal context.
- Do not send full workout history to an LLM by default.
- Prefer profile summary, recent workout summary, active session context, and the current message.

## Privacy
- User data privacy matters from the beginning.
- Do not log secrets, tokens, passwords, or full AI context payloads.
- Future commercial work must include a stronger privacy review before launch.

## Platform Scope
- The current clients are API and web.
- Mobile is Phase 8 future work.
- Commercial features are future-only until explicitly planned.

## Architecture
- Backend services own business rules.
- Frontend clients consume API contracts.
- Prisma model names are canonical.
