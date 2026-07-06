# Foundation Audit Findings

## FND-001

Category

Planning

Severity

Critical

Status

Open

Current Situation

`docs/02-planning/phases.md` marks Phase 0 - Foundation as `In Progress` at 60%. Phase 1 - Authentication is `Planned` and depends on Phase 0 complete. `docs/02-planning/tasks.md` also shows Phase 0 work still in progress or planned.

Impact

Starting Phase 1 now would violate the repository's own phase governance and weaken planning credibility.

Recommendation

Do not start Phase 1 until Phase 0 exit criteria are explicitly met and the planning docs reflect that state.

Target Phase

Phase 0 - Foundation

Owner

Engineering Lead

## FND-002

Category

Backend

Severity

High

Status

Open

Current Situation

The API exposes real controllers for auth, users, profiles, exercises, workout plans, workout sessions, workout exercises, progress, and AI. Many services return placeholder messages such as "endpoint is ready" rather than implemented behavior.

Impact

Swagger and local API consumers can mistake placeholders for implemented features. Future implementation may need to unwind public route behavior instead of adding planned features cleanly.

Recommendation

Define a clear scaffold policy before Phase 1: placeholder routes should either be removed from the public API surface, return explicit non-implemented responses, or be documented as scaffold-only.

Target Phase

Phase 0 - Foundation

Owner

Backend Lead

## FND-003

Category

Security

Severity

High

Status

Open

Current Situation

Authentication controllers exist for register, login, and refresh, but the service returns placeholder responses. `RolesGuard` currently allows all requests. There is no JWT strategy implementation visible in the scaffold.

Impact

The repository has auth-shaped endpoints without auth behavior. That increases the risk of false confidence and unsafe assumptions during Phase 1.

Recommendation

Before implementing Phase 1, document the exact intended auth boundary, guard behavior, token validation path, refresh-token lifecycle, and temporary behavior for any scaffolded auth routes.

Target Phase

Phase 0 / Phase 1 - Authentication

Owner

Security / Backend Lead

## FND-004

Category

Testing

Severity

High

Status

Open

Current Situation

No test files or test scripts are present for API, web, or shared packages. Planning docs require auth tests, but current package scripts do not provide an executable test path.

Impact

Custom JWT authentication is security-sensitive and should not begin without a repeatable test strategy and a known command for validating success and failure paths.

Recommendation

Define the minimum Phase 1 test harness and validation commands before auth implementation begins.

Target Phase

Phase 0 / Phase 1 - Authentication

Owner

Engineering Lead

## FND-005

Category

CI/CD

Severity

High

Status

Open

Current Situation

No CI workflow directory or pipeline configuration is present. Documentation says CI requirements are needed before production but does not define a current validation gate.

Impact

Phase 1 authentication changes could merge without automated build, lint, test, or type-check enforcement.

Recommendation

Define a minimal CI gate for Phase 1 work, including install, build, lint, test, and Prisma validation commands.

Target Phase

Phase 0 / Phase 1 - Authentication

Owner

Engineering Lead

## FND-006

Category

Repository

Severity

High

Status

Open

Current Situation

The repository documents pnpm as canonical and has `pnpm-workspace.yaml`, but also commits `bun.lock` and `package-lock.json`. No `pnpm-lock.yaml` or `packageManager` field is present.

Impact

Dependency resolution is not reproducible and contributors or agents may use different package managers.

Recommendation

Declare and enforce the canonical package manager and lockfile policy before implementation phases continue.

Target Phase

Phase 0 - Foundation

Owner

Engineering Lead

## FND-007

Category

Database

Severity

High

Status

Open

Current Situation

`apps/api/prisma/schema.prisma` contains a broad schema, including auth, workout, chat, and AI recommendation models. Prisma migrations are gitignored and no migration baseline is present.

Impact

The schema cannot be reliably reproduced through reviewed migrations. Phase 1 auth depends on `User` and `RefreshToken`, so database state must be deterministic.

Recommendation

Before Phase 1, define whether the current schema is a baseline and how migrations will be generated, reviewed, committed, and applied.

Target Phase

Phase 0 / Phase 1 - Authentication

Owner

Database Owner / Backend Lead

## FND-008

Category

API

Severity

Medium

Status

Open

Current Situation

API conventions require DTO validation for body, params, and query input. Several scaffolded controllers accept `unknown` bodies or unvalidated query strings.

Impact

Future work may normalize weak validation patterns unless the placeholder nature of these routes is made explicit.

Recommendation

Before adding real behavior, confirm that implemented endpoints must use DTOs and validated query parameters, and that placeholder controllers are not copied as production patterns.

Target Phase

Phase 1 - Authentication

Owner

Backend Lead

## FND-009

Category

Security

Severity

Medium

Status

Open

Current Situation

Security guidance exists across API, database, AI, and commercialization docs, but there is no dedicated Phase 1 authentication threat model covering password policy, token storage, token rotation, replay handling, session revocation, rate limiting, CORS, logging, and secret validation.

Impact

Custom JWT auth creates high security ownership. Missing threat modeling increases the chance of incomplete or inconsistent auth implementation.

Recommendation

Create a concise Phase 1 security design checklist before implementation begins.

Target Phase

Phase 0 / Phase 1 - Authentication

Owner

Security / Backend Lead

## FND-010

Category

Redis

Severity

Medium

Status

Open

Current Situation

Redis abstraction includes cache, session, rate-limit, and AI-memory helpers. Rate limiting fails open when Redis is unavailable, and no production policy defines when fail-open is acceptable.

Impact

Authentication abuse controls may be ineffective if Redis is unavailable and Phase 1 relies on this abstraction without a policy decision.

Recommendation

Document Redis availability expectations and fail-open versus fail-closed behavior for auth-sensitive operations.

Target Phase

Phase 1 - Authentication

Owner

Backend Lead

## FND-011

Category

AI

Severity

Medium

Status

Open

Current Situation

AI chat and recommendation endpoints are exposed in Phase 0. `OpenAIProvider` is a placeholder that can be selected if an API key is configured, but it does not call a real provider.

Impact

The API can present AI functionality as available before Phase 6. Provider selection may produce false confidence in production-like environments.

Recommendation

Gate or clearly mark AI endpoints and placeholder providers until the approved AI phase defines safety, privacy, timeout, retry, and persistence behavior.

Target Phase

Phase 0 / Phase 6 - AI Trainer

Owner

AI / Backend Lead

## FND-012

Category

Documentation

Severity

Medium

Status

Open

Current Situation

Numbered canonical docs exist, but root-level pointer files and duplicate pointer trees remain under `docs/planning`, `docs/architecture`, and `docs/adr`.

Impact

The repository is mostly clear, but duplicate paths weaken the canonical source-of-truth model for humans and AI agents.

Recommendation

Finish the documentation source-of-truth cleanup so only intentional entry points remain.

Target Phase

Phase 0 - Foundation

Owner

Documentation Owner

## FND-013

Category

AI

Severity

Medium

Status

Open

Current Situation

`.agent` contains useful guidance, but `.agents` and `.codex` directories are empty. The repo also commits generated TypeScript build info files.

Impact

AI agents may infer incorrect tooling conventions or treat generated artifacts as editable project state.

Recommendation

Clarify which agent directories are authoritative and ensure generated artifacts are excluded from normal review scope.

Target Phase

Phase 0 - Foundation

Owner

Engineering Lead

## FND-014

Category

Shared Package

Severity

Medium

Status

Open

Current Situation

`packages/shared` manually mirrors Prisma-shaped models, enums, and API response types. No documented ownership or generation strategy prevents drift between Prisma schema, DTOs, and frontend contracts.

Impact

Contract drift can appear as the API and database evolve, especially during authentication and profile phases.

Recommendation

Define whether shared contracts are authored manually, generated, or derived from API DTOs, and define review rules for schema/contract changes.

Target Phase

Phase 1 - Authentication

Owner

Backend / Frontend Lead

## FND-015

Category

Deployment

Severity

Medium

Status

Open

Current Situation

Deployment documentation lists required future topics but does not define hosting target, build commands, environment validation, migration deployment, rollback, monitoring, logging, backups, or incident handling.

Impact

The repository is not ready for commercial deployment planning, and Phase 1 decisions may be made without understanding runtime constraints.

Recommendation

Keep Phase 1 local-first if needed, but define the minimum deployment assumptions that affect auth, secrets, cookies/tokens, CORS, and migrations.

Target Phase

Phase 0 / Phase 1 - Authentication

Owner

Engineering Lead

## FND-016

Category

Frontend

Severity

Low

Status

Open

Current Situation

The web scaffold presents stack claims such as JWT auth and provider-ready AI while the backend behavior is placeholder-only.

Impact

The frontend may overstate implementation maturity to reviewers or users.

Recommendation

Keep frontend status language aligned with actual implementation status.

Target Phase

Phase 0 - Foundation

Owner

Frontend Lead

## FND-017

Category

Repository

Severity

Low

Status

Open

Current Situation

Several files show character encoding corruption in comment banners, including `.env.example`, Prisma schema comments, Redis service comments, and shared type comments.

Impact

This does not directly break runtime behavior, but it reduces polish and can indicate inconsistent editor or encoding settings.

Recommendation

Normalize file encoding and avoid decorative comment banners that are vulnerable to encoding drift.

Target Phase

Phase 0 - Foundation

Owner

Engineering Lead

## FND-018

Category

Commercialization

Severity

Medium

Status

Open

Current Situation

Commercialization docs correctly state that the product is not commercially ready, but concrete privacy, retention, legal, support, billing, and safety-disclaimer requirements are not yet operationalized.

Impact

The project cannot be evaluated as commercial SaaS-ready beyond early product direction.

Recommendation

Track commercial requirements as later-phase gates rather than allowing them to remain general statements.

Target Phase

MVP / Commercialization

Owner

Product / Engineering Lead
