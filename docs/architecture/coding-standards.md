# Coding Standards

These standards apply when implementation begins. They are intentionally practical and should be updated through architecture docs or ADRs when the project changes.

## Naming
- Use PascalCase for classes, modules, DTO classes, and Prisma model names.
- Use camelCase for variables, functions, properties, and JSON fields.
- Use kebab-case for folders and route path segments.
- Use UPPER_SNAKE_CASE for enum values when matching the current Prisma style.

## Folder Structure
- Backend code stays in `apps/api`.
- Web code stays in `apps/web`.
- Shared contracts stay in `packages/shared`.
- Future mobile code must wait until Phase 8.

## NestJS Files
- Controllers: `feature.controller.ts`
- Services: `feature.service.ts`
- Modules: `feature.module.ts`
- DTOs: `create-feature.dto.ts`, `update-feature.dto.ts`, `feature-query.dto.ts`
- Guards, decorators, interfaces, and providers stay inside the owning module unless shared deliberately.

## Controllers
- Keep controllers thin.
- Do not put business logic, database queries, password hashing, or provider calls directly in controllers.
- Controllers should validate input through DTOs and delegate to services.

## Services
- Put business rules and orchestration in services.
- Keep services focused on one domain.
- Avoid cross-module database access unless it is exposed through a service contract.

## Exception Handling
- Throw NestJS HTTP exceptions for expected request failures.
- Do not expose internal error details to clients.
- Log enough context for debugging without leaking secrets.

## Logging
- Use NestJS `Logger` in backend services.
- Never log passwords, JWTs, refresh tokens, API keys, or full AI context payloads.
- Prefer structured messages with identifiers over large object dumps.

## Validation
- Validate all external input with DTOs and decorators.
- Reject unknown or invalid fields through global validation settings.
- Do not trust client-provided user IDs when auth context is available.

## Configuration
- Read environment variables through configuration services where available.
- Keep defaults safe for local development.
- Do not hardcode production secrets or URLs.

## Dependency Injection
- Prefer NestJS dependency injection over manual construction.
- Inject providers through constructors.
- Keep provider implementations behind interfaces when multiple implementations are expected.

## Constants
- Put shared constants in `packages/shared` only when both API and web need them.
- Keep backend-only constants in the owning backend module.
- Avoid magic numbers in business rules.

## Environment Variables
- Document new variables in environment examples and deployment docs.
- Use `NEXT_PUBLIC_` only for values safe to expose to browsers.
- Never expose server secrets to `apps/web`.

## Comments
- Comments should explain non-obvious decisions, not restate code.
- Prefer clear names and small functions over explanatory comments.
- Add comments for safety constraints, security-sensitive logic, or unusual trade-offs.

## Code Organization
- Keep modules independent.
- Prefer small domain-specific helpers over broad utility folders.
- Do not introduce new dependencies without documenting the reason.
