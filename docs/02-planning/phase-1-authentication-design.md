# Phase 1 Authentication Design

Status: Planned design for Phase 1. Do not implement until the foundation design review is accepted and a Phase 1 task explicitly authorizes code changes.

## Scope

Phase 1 establishes custom JWT authentication owned by the NestJS API. The API is the trust boundary for registration, login, token issuance, token refresh, token revocation, user identity, and authorization metadata.

Frontend clients must call API endpoints only. They must not access Prisma, database credentials, token internals, or backend implementation details.

## Planned Endpoints

| Method | Path | Purpose | Notes |
|---|---|---|---|
| `POST` | `/api/auth/register` | Create a user account. | Must hash password and never return password hash. |
| `POST` | `/api/auth/login` | Authenticate credentials. | Must return safe token response or safe invalid-credentials error. |
| `POST` | `/api/auth/refresh` | Exchange a valid refresh token for a new access token. | Must reject expired, revoked, malformed, and reused tokens. |
| `POST` | `/api/auth/logout` | Revoke the active refresh token or session. | Must be idempotent from the caller perspective where practical. |
| `GET` | `/api/auth/me` | Return current authenticated user identity. | Must require a valid access token. |

## Auth Boundary

- API services own password hashing, token generation, refresh-token persistence, token revocation, and role claims.
- Guards must not fail open for protected endpoints.
- Controllers stay thin and delegate auth behavior to services.
- Database access for auth must stay in backend services.
- Swagger must distinguish implemented auth behavior from scaffold-only routes.

## Password Hashing Rules

- Store only password hashes, never plaintext passwords.
- Use a reviewed password hashing strategy before implementation begins.
- Hash parameters must be documented in the implementation task or code comments if non-obvious.
- Passwords and hashes must never be logged, returned, or included in error details.
- Password validation must be enforced with DTOs and backend validation, not only frontend checks.

## Token Lifetime Policy Placeholder

- Access tokens should be short-lived. Current placeholder direction is `15m`.
- Refresh tokens should have a longer but bounded lifetime. Current placeholder direction is `7d`.
- Final lifetimes must be confirmed in the Phase 1 implementation task before code changes.
- Token expiry values must come from validated configuration or documented defaults.

## Refresh Token Lifecycle

- Refresh tokens must be persisted server-side.
- Stored refresh tokens should be hashed or otherwise protected if token disclosure would permit reuse.
- Refresh tokens must include expiry data.
- Refresh token rotation is preferred for replay resistance unless a Phase 1 decision documents a simpler initial strategy.
- Logout must revoke the relevant refresh token or session record.

## Revocation, Replay, and Reuse

- Revoked refresh tokens must not be accepted.
- Expired refresh tokens must not be accepted.
- Malformed refresh tokens must receive safe generic errors.
- Reused rotated tokens should be treated as suspicious and should revoke the affected token family or session set when that model exists.
- Replay handling must avoid leaking whether a token exists.

## Rate Limiting Expectations

- Register, login, refresh, and password-sensitive flows must have rate-limit expectations before production use.
- Redis-backed rate limiting may be used, but fail-open versus fail-closed behavior must be decided before auth relies on Redis.
- Rate-limit responses should use `429 Too Many Requests` and the documented API error format.

## CORS Considerations

- CORS origins must be explicit and environment-driven.
- Production must not use broad wildcard origins with credentials.
- Token transport choices must account for browser storage risk, CSRF risk, and deployment topology.
- If cookies are introduced later, SameSite, Secure, HttpOnly, CSRF, and domain behavior must be documented before implementation.

## Secret Validation

- `JWT_SECRET` and refresh-token secrets must be required outside local development.
- Secrets must be high entropy and must not use placeholder values in production-like environments.
- Startup validation should fail fast for missing or unsafe production secrets once auth is implemented.
- Secrets must never be logged.

## Logging Rules

- Do not log passwords, password hashes, access tokens, refresh tokens, authorization headers, or full request bodies for auth endpoints.
- Log only safe operational metadata such as route, status, correlation ID when available, and coarse failure category.
- Invalid credential responses must not reveal whether email or password was wrong.

## Error Response Rules

- Auth errors must follow `docs/03-architecture/api-conventions.md`.
- Invalid credentials should return a generic safe error.
- Unauthorized requests should use `401 Unauthorized`.
- Authenticated but forbidden role checks should use `403 Forbidden`.
- Duplicate email or username conflicts should use `409 Conflict`.
- Validation errors should use `400 Bad Request`.

## Swagger Expectations

- Implemented auth endpoints must include tags, summaries, request DTO examples, response examples, and error examples where practical.
- Protected endpoints must show bearer auth requirements.
- Scaffold endpoints must be labeled according to `docs/03-architecture/scaffold-policy.md`.

## Test Expectations

- Unit tests for auth service behavior.
- Unit tests for token generation, verification, expiry, and revocation helpers.
- Integration tests for register, login, refresh, logout, and `me`.
- Negative tests for invalid credentials, duplicate email, malformed token, revoked token, expired token, and token reuse where rotation exists.
- Tests must avoid real external provider calls.
- Tests must not require production secrets.

## Out of Scope

- Social login.
- Password reset.
- Email verification.
- Mobile app.
- Admin session management UI.
- Payment or subscription behavior.
