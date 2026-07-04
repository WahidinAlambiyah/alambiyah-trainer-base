# Deployment Notes

Deployment details are planned and must be finalized before production release.

## Current Assumptions
- API: NestJS application in `apps/api`.
- Web: Next.js application in `apps/web`.
- Database: Supabase PostgreSQL.
- Redis: Upstash Redis REST through `@upstash/redis`.
- AI provider: provider abstraction with mock available for local development.

## Required Documentation Before Production
- Hosting target and build commands.
- Environment variable list.
- Prisma migration deployment process.
- Rollback process.
- CI validation requirements.

Do not treat deployment examples as production-approved until they are reviewed and tied to a release milestone.
