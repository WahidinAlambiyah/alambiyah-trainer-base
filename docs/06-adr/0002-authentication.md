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

## Consequences
- Authentication work must include tests and documentation updates.
- Token handling must be reviewed carefully.
- Future auth-provider changes require a new ADR or an update to this ADR.

## Related Documents
- [API Conventions](../03-architecture/api-conventions.md)
- [Definition of Done](../02-planning/definition-of-done.md)
