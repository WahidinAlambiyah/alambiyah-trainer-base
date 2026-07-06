# Testing

## Current Test Status
The documentation currently defines the testing strategy. Test implementation should be added with the relevant feature phases.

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
