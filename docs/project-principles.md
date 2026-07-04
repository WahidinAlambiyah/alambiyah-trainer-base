# Project Principles

These principles guide implementation, review, and AI-assisted changes. When a decision conflicts with these principles, record the exception in an ADR.

## Backend First
Description: Implement core product behavior in the API before building client workflows around it.

Rationale: The backend owns data integrity, security, and business rules.

Example: Implement workout session validation in an API service before building a web form that calls it.

## API First
Description: Treat the API contract as the boundary between clients and business logic.

Rationale: Web and future mobile clients should not depend on database internals.

Example: `apps/web` calls `http://localhost:3001/api`; it never imports Prisma or NestJS modules directly.

## Database Is Source of Truth
Description: Persistent product state belongs in PostgreSQL through Prisma.

Rationale: Client state and caches can be stale or lost.

Example: A completed `WorkoutSession` must be saved in the database before analytics depend on it.

## AI Assists but Does Not Own Business Rules
Description: AI can generate suggestions, but deterministic services own validation and product rules.

Rationale: AI output is probabilistic and must not be the authority for safety, permissions, or persistence.

Example: The AI may suggest a deload, but service logic decides whether a recommendation is stored or applied.

## Thin Controllers
Description: Controllers handle routing, authentication context, request DTOs, and response delegation.

Rationale: Thin controllers are easier to test and keep HTTP concerns separate from business rules.

Example: `AuthController` should call `AuthService`; it should not hash passwords directly.

## Business Logic Belongs in Services
Description: Services own product behavior and orchestration.

Rationale: Services are reusable from controllers, jobs, and future workflows.

Example: Workout progression logic belongs in a service, not in a controller or React component.

## Keep Modules Independent
Description: Feature modules should expose clear interfaces and avoid reaching into each other's internals.

Rationale: Independent modules reduce accidental coupling and make future refactors smaller.

Example: The AI module should request summarized workout context through a service, not query unrelated tables ad hoc.

## Prefer Composition Over Duplication
Description: Reuse small helpers, DTOs, and services where they represent the same concept.

Rationale: Duplicated business rules drift.

Example: One validation path should define acceptable `WorkoutStatus` transitions.

## Documentation First
Description: Architecture changes must be documented before or with implementation.

Rationale: Documentation is the source of truth for humans and AI agents.

Example: Introducing a new provider requires updating ADRs or architecture docs.

## Security by Default
Description: Validate inputs, protect credentials, and apply least privilege from the start.

Rationale: Security is expensive to retrofit.

Example: Do not log JWTs, refresh tokens, passwords, or full AI context payloads.

## Simplicity Over Cleverness
Description: Prefer understandable implementation over clever abstractions.

Rationale: This project must remain maintainable by future contributors and agents.

Example: Add a direct service method before introducing a generic workflow engine.
