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
- It avoids persistent Redis socket handling in environments where persistent connections may be fragile.
- It provides a simple path for temporary data without making PostgreSQL carry short-lived operational state.

## Usage
- Cache frequently read data with clear TTLs.
- Store rate limit counters.
- Store short-lived session cache data.
- Store temporary AI context only when needed.
- Store idempotency keys for critical mutation endpoints.

## Trade-offs
- Redis is not the source of truth for durable product state.
- REST-based Redis may have different latency and feature constraints than persistent Redis connections.
- TTLs and key naming need discipline to avoid stale operational behavior.

## Consequences
- Persistent workout and user data stays in PostgreSQL.
- Temporary AI context must be safe to expire.
- Idempotency key behavior must include TTL and collision rules when implemented.

## Related Documents
- [Database](../03-architecture/database.md)
- [API Conventions](../03-architecture/api-conventions.md)
- [AI Memory](../04-ai/ai-memory.md)
