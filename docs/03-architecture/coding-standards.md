# Coding Standards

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

## Exceptions and Logging
- Throw NestJS HTTP exceptions for expected request failures.
- Do not expose internal error details to clients.
- Use NestJS `Logger` in backend services.
- Never log passwords, JWTs, refresh tokens, API keys, or full AI context payloads.

## Validation and Configuration
- Validate all external input with DTOs and decorators.
- Reject unknown or invalid fields.
- Read environment variables through configuration services where available.
- Keep defaults safe for local development.

## Dependency Injection
- Prefer NestJS dependency injection over manual construction.
- Inject providers through constructors.
- Keep provider implementations behind interfaces when multiple implementations are expected.

## Comments and Organization
- Comments should explain non-obvious decisions, not restate code.
- Prefer clear names and small functions.
- Do not introduce new dependencies without documenting the reason.
