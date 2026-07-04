# ADR-0002: Custom JWT Authentication

## Status
Accepted

## Context
The product needs account-based access, refresh tokens, roles, and future premium/admin controls. The API is the system boundary for authentication and authorization.

## Decision
Use custom JWT authentication with API-owned access tokens, refresh tokens, and role checks. Do not use Supabase Auth.

## Rationale
- Keeps authentication behavior under the API's control.
- Supports the existing Prisma `User`, `RefreshToken`, and role model.
- Avoids coupling account lifecycle and authorization rules to Supabase Auth.
- Makes it easier to test auth behavior through NestJS services and guards.

## Trade-offs
- The team owns password hashing, token rotation, revocation, and security hardening.
- More implementation and review discipline is required than using a managed auth product.
- Security bugs can be severe, so auth tasks require strong tests and review.

## Implementation Guidance
- Controllers should stay thin and delegate to services.
- Passwords must never be logged or returned.
- Refresh token storage and revocation must be handled server-side.
- Swagger must document auth headers and auth response shapes when implemented.

## Related Documents
- [API Conventions](../architecture/api-conventions.md)
- [Definition of Done](../planning/definition-of-done.md)
