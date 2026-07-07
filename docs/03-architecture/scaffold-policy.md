# Scaffold Policy

The repository is moving from Phase 0 - Foundation into Phase 1 readiness. Some backend modules and routes may exist as scaffolding before their implementation phase. Scaffolding is allowed only when it is clear to reviewers, contributors, API consumers, and AI agents that the behavior is not production-ready.

## Placeholder Endpoint Rules

- Placeholder endpoints must not be mistaken for implemented features.
- Placeholder endpoints should return explicit `501 Not Implemented` responses, or return clearly documented scaffold responses when a temporary success response is intentionally kept for local smoke checks.
- Placeholder response messages must say that behavior is scaffold-only or not implemented when the route has no real service logic.
- Placeholder endpoints must not mutate persistent state.
- Placeholder endpoints must not be used by frontend flows as if they are complete.
- Placeholder endpoints must not be treated as Phase 1 or later acceptance criteria.

## Swagger Rules

- Swagger summaries for scaffold endpoints must clearly label the endpoint as scaffold-only or not implemented.
- Swagger must not describe future behavior as current behavior.
- Implemented endpoints must document actual request DTOs, response shape, auth requirements, and expected errors.

## Future-Phase Module Rules

- Future-phase modules may exist only as structure or clearly labeled placeholders.
- Future-phase modules must not claim production readiness.
- Future-phase modules must not bypass the current phase plan.
- Future-phase modules must not introduce real business behavior before their approved phase.

## Implemented Endpoint Standard

An endpoint is considered implemented only when it has:

- DTO validation for body, params, and query input where applicable.
- Service-owned business logic.
- Correct authorization behavior when protected.
- Persistence behavior that matches the documented schema and migration policy.
- API documentation that reflects current behavior.
- Tests appropriate to the risk and phase.
- Known failure behavior using the documented error response format.

## Phase 1 Authentication Note

Auth endpoints may be scaffolded before Phase 1, but real registration, login, refresh, logout, and current-user behavior must not be implemented until Phase 1 work is approved. Phase 1 implementation must follow `docs/02-planning/phase-1-authentication-design.md`.
