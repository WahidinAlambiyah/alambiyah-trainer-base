# Backend Guidelines

## Current Stack
- Backend framework: NestJS in `/apps/api`.
- Language: TypeScript.
- Database: Supabase PostgreSQL.
- ORM: Prisma Client.
- Cache and temporary operational state: Upstash Redis REST through `@upstash/redis`.
- AI: provider abstraction with mock and future production providers.

## Architecture Rules
- Controllers stay thin.
- Business logic belongs in services.
- Database access stays in backend services.
- Do not couple business logic directly to one AI provider.

## Redis Rules
Use Upstash Redis REST for cache, rate limiting counters, temporary AI context, session cache, and idempotency keys. Do not recommend alternate Redis clients or persistent Redis socket connections unless a future ADR changes the decision.

## Security & Validation
- Use DTO validation for external input.
- Do not log secrets, passwords, JWTs, refresh tokens, or full AI context payloads.
- Authentication uses custom JWT according to ADR-0002.
