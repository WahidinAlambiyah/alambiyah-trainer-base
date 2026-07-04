# ADR-0005: Upstash Redis REST

## Status
Accepted

## Context
The API needs lightweight temporary storage for cache, rate limiting, session cache, temporary AI context, and idempotency keys. The project currently uses `@upstash/redis`.

## Decision
Use Upstash Redis REST through `@upstash/redis`.

## Rationale
- Upstash REST works well in serverless and hosted environments.
- The current codebase already has a Redis module using `@upstash/redis`.
- It avoids TCP Redis connection handling in environments where persistent connections are fragile.
- It provides a simple path for temporary data without making PostgreSQL carry short-lived operational state.

## Usage
- Cache frequently read data with clear TTLs.
- Store rate limit counters.
- Store short-lived session cache data.
- Store temporary AI context only when needed.
- Store idempotency keys for critical mutation endpoints.

## Constraints
- Do not recommend alternate Redis clients unless a future ADR replaces this decision.
- Do not require persistent Redis socket connections.
- `@nestjs/throttler` may be considered later, but it is not required by the current architecture.

## Related Documents
- [Database Conventions](../architecture/database.md)
- [API Conventions](../architecture/api-conventions.md)
