# Testing

## Current Test Status
The documentation currently defines the testing strategy. Test implementation should be added with the relevant feature phases.

No test files are added by Phase 0 readiness documentation work. Test scripts and test files must be added during Phase 1 before authentication implementation can be considered complete.

## Strategy
- Prefer service-level backend tests for business rules.
- Add integration tests when persistence, auth, or API contracts change.
- Use mock AI providers for deterministic AI tests.
- Add frontend tests around user-visible flows when web features are implemented.

## Backend Tests
Backend tests should cover:
- DTO validation.
- Service business rules.
- Auth success and failure paths.
- Prisma-backed workflows when persistence changes.
- Error handling and response contracts.

## Minimum Phase 1 Authentication Tests
Phase 1 should add tests before authentication is treated as complete:

- Unit tests for `AuthService` registration, login, refresh, logout, and current-user behavior.
- Unit tests for token generation, token verification, expiry handling, and revocation helpers.
- Integration tests for register, login, refresh, logout, and `me` endpoints.
- Negative tests for invalid credentials, duplicate email or username, malformed token, revoked token, expired token, and reused refresh token when rotation is implemented.
- DTO validation tests for auth request payloads.
- Error response tests that confirm secrets, password hashes, and token internals are not exposed.

External dependencies should be mocked or replaced with local test doubles. Tests must not call live AI providers, production Redis, or production databases.

Recommended future scripts, once a test harness exists:

```bash
pnpm --filter @alambiyah/api test
pnpm --filter @alambiyah/api test:e2e
pnpm -r test
```

If these scripts do not exist yet, Phase 1 PRs must report that gap instead of implying tests were skipped safely.

## Frontend Tests
Frontend tests should cover:
- Loading, empty, error, and success states.
- Form validation behavior.
- API error handling.
- Authentication flow once implemented.

## AI Provider Mock Tests
AI tests should avoid live provider calls by default. Use the mock provider to test:
- Prompt payload construction.
- Safety fallback behavior.
- Provider failure handling.
- Recommendation formatting.

## Documentation-Only Tasks
Do not add or run tests for documentation-only tasks unless explicitly requested.
