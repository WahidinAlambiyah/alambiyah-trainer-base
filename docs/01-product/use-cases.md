# Use Cases

## Start Workout
A user starts a planned or ad hoc `WorkoutSession`.

Current status: Planned.

Expected behavior:
- API validates the user and requested workout context.
- The session lifecycle is persisted in the database.
- Duplicate submissions are handled safely when idempotency is required.

## Log Exercise
A user logs a `WorkoutExercise` and one or more `WorkoutSet` records.

Current status: Planned.

Expected behavior:
- Exercise logging follows the session structure.
- Set data is validated.
- Business logic stays in backend services.

## Ask AI Trainer
A user asks for workout guidance or clarification.

Current status: Planned.

Expected behavior:
- The AI receives minimal context.
- The AI does not diagnose medical conditions.
- Provider failure degrades safely.

## View Progress
A user views progress summaries based on stored workout data.

Current status: Future phase.

Expected behavior:
- Analytics use database state as the source of truth.
- Expensive queries are reviewed for indexes and performance.

## Receive Progression Recommendation
A user receives a recommendation to increase, maintain, or reduce training load.

Current status: Future phase.

Expected behavior:
- Deterministic service logic owns progression rules.
- AI may explain or contextualize recommendations, but does not own the rule.

## Future Mobile Use Case
A user performs workout flows from a mobile app.

Current status: Phase 8 future work.

Expected behavior:
- Mobile app is created only after explicit approval.
- Mobile uses API contracts and does not bypass backend validation.
