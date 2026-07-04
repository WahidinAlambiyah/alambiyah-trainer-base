# Task Backlog

This backlog is intentionally small. Add tasks only when they are ready to be planned and implemented.

## Task Format
Each task must include:
- Task ID
- Status
- Phase
- Scope
- Depends on
- Objective
- Acceptance Criteria
- Out of Scope
- Files Allowed
- Validation Commands

## Phase 0 Tasks

### Task P0-001 - Engineering Governance Documentation
Status: In Progress

Phase: Phase 0 - Foundation

Scope: Documentation only.

Depends on: None.

Objective: Establish project principles, ADRs, phase planning, task rules, and AI agent guidance.

Acceptance Criteria:
- Governance docs exist and cross-link related documents.
- Stale references to future-only or removed tooling are corrected.
- Current implementation, planned work, and future ideas are clearly separated.

Out of Scope:
- Application code changes.
- Prisma schema changes.
- New endpoints.
- UI work.

Files Allowed:
- `docs/**`
- `.agent/**`
- Minimal README pointers only when needed.

Validation Commands:
- `rg` searches for stale terminology.
- `git status --short`.

### Task P0-002 - Environment and Deployment Documentation
Status: Planned

Phase: Phase 0 - Foundation

Scope: Documentation only.

Depends on: P0-001.

Objective: Finalize local and production environment guidance before product implementation expands.

Acceptance Criteria:
- Required environment variables are documented.
- Deployment assumptions are separated from approved production deployment decisions.
- Secrets are represented with safe placeholders only.

Out of Scope:
- CI setup.
- Hosting configuration changes.
- Secret creation.

Files Allowed:
- `docs/**`
- `.env.example` only if explicitly approved.

Validation Commands:
- Documentation review.
- Placeholder-only secret scan.

## Phase 1 Tasks

### Task P1-001 - Authentication Backend Vertical Slice
Status: Planned

Phase: Phase 1 - Authentication

Scope: Backend implementation.

Depends on: P0-001.

Objective: Implement registration, login, refresh, logout, token storage, and protected-route pattern.

Acceptance Criteria:
- Auth service owns password hashing and token behavior.
- Refresh token revocation is implemented.
- DTO validation rejects invalid input.
- Swagger documents auth endpoints and protected route requirements.
- Tests cover success and failure paths.

Out of Scope:
- Web login UI.
- Mobile app.
- Third-party auth providers.

Files Allowed:
- `apps/api/**`
- `packages/shared/**` if shared auth contracts are required.
- `docs/**` for documentation updates.

Validation Commands:
- `pnpm --filter @alambiyah/api build`
- Safe test command when available.

### Task P1-002 - Authentication Web Integration
Status: Planned

Phase: Phase 1 - Authentication

Scope: Web implementation.

Depends on: P1-001.

Objective: Add web authentication flow against the documented API contract.

Acceptance Criteria:
- Web uses API endpoints only.
- Loading, error, and success states are handled.
- Token handling is documented before implementation.
- No Prisma or backend internals are imported.

Out of Scope:
- Mobile app.
- New auth provider.
- Database schema changes.

Files Allowed:
- `apps/web/**`
- `packages/shared/**` if shared auth contracts are required.
- `docs/**` for documentation updates.

Validation Commands:
- `pnpm --filter @alambiyah/web build`
- Safe test command when available.
