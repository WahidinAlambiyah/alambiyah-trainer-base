# Task Backlog

This backlog uses a Phase > Epic > Story > Task structure. Keep the backlog small until each phase is ready for execution.

## Phase 0 - Foundation

### Epic: Engineering Governance

#### Story: Documentation Handbook

##### TASK-FOUNDATION-001 - Refactor Documentation Handbook

Status: Done
Phase: Phase 0 - Foundation
Epic: Engineering Governance
Story: Documentation Handbook
Scope: Documentation only
Depends on: None

###### Objective
Create a clear engineering/product handbook for human developers and AI coding agents.

###### Acceptance Criteria
- Numbered docs structure exists.
- `.agent` contains short action-oriented guidance.
- README acts as a concise entry point.
- Stale references are removed or corrected.
- Current implementation, planned work, and future ideas are distinct.

###### Out of Scope
- Application source code.
- Prisma schema changes.
- Package files or lockfiles.
- Runtime behavior changes.
- Mobile app creation.

###### Files Allowed
- `README.md`
- `docs/**`
- `.agent/**`

###### Validation Commands
- `rg` searches for stale terminology.
- `git status --short`.
- `git diff --check`.

#### Story: Local Development Readiness

##### TASK-FOUNDATION-002 - Document Local Development Workflow

Status: Done
Phase: Phase 0 - Foundation
Epic: Engineering Governance
Story: Local Development Readiness
Scope: Documentation only
Depends on: TASK-FOUNDATION-001

###### Objective
Document local setup, URLs, environment references, and safe validation commands.

###### Acceptance Criteria
- Local API and web commands are documented.
- Environment variable references are documented without secrets.
- Documentation distinguishes current setup from production deployment.

###### Out of Scope
- Installing dependencies.
- Running migrations.
- Adding CI.
- Editing package scripts.

###### Files Allowed
- `docs/05-development/**`
- `docs/03-architecture/deployment.md`
- `.agent/**`

###### Validation Commands
- Documentation review.
- `git status --short`.

#### Story: Foundation Blocker Resolution

##### TASK-FOUNDATION-003 - Document Scaffold Policy

Status: Done
Phase: Phase 0 - Foundation
Epic: Engineering Governance
Story: Foundation Blocker Resolution
Scope: Documentation only
Depends on: TASK-FOUNDATION-001

###### Objective
Document how placeholder endpoints and future-phase modules must be labeled and reviewed.

###### Acceptance Criteria
- Scaffold policy exists under `docs/03-architecture`.
- API conventions link to scaffold policy.
- Agent backend and review checklist mention scaffold-only endpoint review.

###### Out of Scope
- Changing controllers.
- Changing Swagger decorators.
- Implementing endpoint behavior.

###### Files Allowed
- `docs/**`
- `.agent/**`

###### Validation Commands
- `git status --short`.
- `git diff --check`.

##### TASK-FOUNDATION-004 - Document Phase 1 Auth Design and Threat Model

Status: Done
Phase: Phase 0 - Foundation
Epic: Engineering Governance
Story: Foundation Blocker Resolution
Scope: Documentation only
Depends on: TASK-FOUNDATION-003

###### Objective
Define the Phase 1 auth boundary, endpoint expectations, token lifecycle, security concerns, and test expectations before implementation.

###### Acceptance Criteria
- Phase 1 auth design document exists under `docs/02-planning`.
- Auth design covers register, login, refresh, logout, and `me`.
- Auth design includes password hashing, token lifetime, revocation, replay handling, rate limiting, CORS, secret validation, logging, errors, Swagger, tests, and out-of-scope items.

###### Out of Scope
- Implementing authentication.
- Creating auth tests.
- Changing Prisma schema.

###### Files Allowed
- `docs/**`
- `.agent/**`

###### Validation Commands
- `git status --short`.
- `git diff --check`.

##### TASK-FOUNDATION-005 - Document Validation and Workflow Gates

Status: Done
Phase: Phase 0 - Foundation
Epic: Engineering Governance
Story: Foundation Blocker Resolution
Scope: Documentation only
Depends on: TASK-FOUNDATION-003

###### Objective
Document Phase 1 test expectations, CI gate expectations, package-manager policy, and migration baseline policy.

###### Acceptance Criteria
- Testing docs include minimum Phase 1 auth test strategy.
- CI/CD docs define the minimum Phase 1 PR gate without creating a workflow.
- Package manager docs declare pnpm canonical and non-pnpm lockfiles non-canonical.
- Database docs include Migration Baseline Policy.
- Findings statuses are updated conservatively.

###### Out of Scope
- Creating CI workflow files.
- Adding test files or test scripts.
- Deleting lockfiles.
- Creating migrations.

###### Files Allowed
- `docs/**`
- `.agent/**`

###### Validation Commands
- `rg` searches for contradictions.
- `git status --short`.
- `git diff --check`.

##### TASK-FOUNDATION-006 - Package Manager Config Cleanup

Status: Planned
Phase: Phase 0 - Foundation
Epic: Engineering Governance
Story: Foundation Follow-Up
Scope: Config hygiene
Depends on: Foundation design review acceptance

###### Objective
Remove non-canonical package-manager ambiguity after approval.

###### Acceptance Criteria
- pnpm remains canonical.
- Non-canonical lockfiles are removed or otherwise resolved through an approved config cleanup.
- Root package metadata records a `packageManager` field if the team chooses to enforce a pnpm version.
- No package install or lockfile regeneration happens without explicit approval.

###### Out of Scope
- Dependency upgrades.
- Application behavior changes.

###### Files Allowed
- `package.json` if approved.
- Lockfiles if approved.
- `docs/**` for documentation updates.

###### Validation Commands
- `git status --short`.
- Package-manager consistency check when defined.

##### TASK-FOUNDATION-007 - Migration Baseline Decision

Status: Planned
Phase: Phase 0 - Foundation
Epic: Engineering Governance
Story: Foundation Follow-Up
Scope: Database process
Depends on: Foundation design review acceptance

###### Objective
Decide whether Phase 1 uses an initial Prisma migration baseline or a documented local-only `prisma db push` strategy.

###### Acceptance Criteria
- The selected strategy is documented before the first DB-changing Phase 1 PR.
- Production-like environments require reviewed migrations.
- Migrations are not gitignored once production-like schema changes begin.

###### Out of Scope
- Creating migrations in this documentation pass.
- Modifying Prisma schema models.

###### Files Allowed
- `docs/**`
- `apps/api/prisma/**` only in a later approved migration task.

###### Validation Commands
- `git status --short`.
- Prisma validation command when a later task changes schema or migrations.

##### TASK-FOUNDATION-008 - Test Harness Setup

Status: Planned
Phase: Phase 1 - Authentication
Epic: User Authentication
Story: Validation Readiness
Scope: Backend test setup
Depends on: Phase 1 start approval

###### Objective
Add the test harness and scripts required to validate authentication behavior.

###### Acceptance Criteria
- API test scripts exist.
- Auth unit and integration test patterns are available.
- Phase 1 auth PRs can run the minimum tests documented in `docs/05-development/testing.md`.

###### Out of Scope
- Implementing product features outside authentication.
- Mobile app.

###### Files Allowed
- `apps/api/**`
- `package.json` files if explicitly approved.
- `docs/**`

###### Validation Commands
- Auth test command added by the implementation task.
- `pnpm --filter @alambiyah/api build`.

##### TASK-FOUNDATION-009 - CI Workflow Setup

Status: Planned
Phase: Phase 1 - Authentication
Epic: User Authentication
Story: Validation Readiness
Scope: CI configuration
Depends on: Phase 1 start approval

###### Objective
Create or apply the minimum validation gate for Phase 1 PRs.

###### Acceptance Criteria
- CI installs with pnpm.
- CI runs Prisma generate, API build, web build, lint, and tests when scripts exist.
- Docs-only PR validation remains check-only and does not rewrite source.

###### Out of Scope
- Deployment automation.
- Production release workflow.

###### Files Allowed
- `.github/**` if explicitly approved.
- `docs/**`

###### Validation Commands
- CI workflow validation once a workflow exists.

##### TASK-FOUNDATION-010 - Placeholder Endpoint Cleanup

Status: Planned
Phase: Phase 1 - Authentication
Epic: User Authentication
Story: Scaffold Hygiene
Scope: Backend scaffold hygiene
Depends on: Phase 1 start approval

###### Objective
Ensure auth-related placeholder routes and Swagger labels comply with scaffold policy before or during real auth implementation.

###### Acceptance Criteria
- Placeholder auth endpoints are either replaced by real implementation or clearly labeled as scaffold-only.
- Swagger does not claim auth behavior exists before it is implemented.
- Implemented auth endpoints satisfy the endpoint standard in `docs/03-architecture/scaffold-policy.md`.

###### Out of Scope
- Future workout, AI, mobile, or commercial product features.

###### Files Allowed
- `apps/api/src/modules/auth/**`
- `docs/**`

###### Validation Commands
- `pnpm --filter @alambiyah/api build`.

## Phase 1 - Authentication

### Epic: User Authentication

#### Story: Register User

##### TASK-AUTH-001 - Register User API

Status: Planned
Phase: Phase 1 - Authentication
Epic: User Authentication
Story: Register User
Scope: Backend only
Depends on: Foundation design review accepted with recommendations

###### Objective
Create a user registration endpoint with password hashing and a safe response.

###### Acceptance Criteria
- `POST /api/auth/register` exists.
- Email must be unique.
- Password is hashed.
- Password hash is never returned.
- Response follows API convention.
- Swagger is updated.
- Tests cover success and failure cases.

###### Out of Scope
- Google login.
- Password reset.
- Mobile app.
- Web UI.

###### Files Allowed
- `apps/api/src/modules/auth/**`
- `apps/api/src/modules/users/**`
- `apps/api/prisma/**` only if explicitly required by task
- `docs/**` for documentation updates

###### Validation Commands
- `pnpm --filter @alambiyah/api build`
- Safe test command when available

#### Story: Login User

##### TASK-AUTH-002 - Login User API

Status: Planned
Phase: Phase 1 - Authentication
Epic: User Authentication
Story: Login User
Scope: Backend only
Depends on: TASK-AUTH-001

###### Objective
Authenticate a registered user and return access and refresh token data according to the documented API convention.

###### Acceptance Criteria
- `POST /api/auth/login` verifies credentials.
- Invalid credentials return a safe error.
- Tokens are generated through backend service logic.
- Secrets and token internals are not logged.
- Swagger is updated.
- Tests cover success and failure cases.

###### Out of Scope
- Social login.
- Password reset.
- Web UI.
- Mobile app.

###### Files Allowed
- `apps/api/src/modules/auth/**`
- `apps/api/src/modules/users/**`
- `docs/**` for documentation updates

###### Validation Commands
- `pnpm --filter @alambiyah/api build`
- Safe test command when available

#### Story: Refresh and Revoke Tokens

##### TASK-AUTH-003 - Refresh Token Lifecycle

Status: Planned
Phase: Phase 1 - Authentication
Epic: User Authentication
Story: Refresh and Revoke Tokens
Scope: Backend only
Depends on: TASK-AUTH-002

###### Objective
Implement refresh token persistence, rotation or renewal behavior, and revocation.

###### Acceptance Criteria
- Refresh tokens are stored server-side.
- Revoked tokens cannot be reused.
- Expired tokens are rejected.
- Logout revokes the relevant refresh token or session.
- Tests cover valid, expired, revoked, and malformed tokens.

###### Out of Scope
- Multi-device session UI.
- Admin session management.
- Mobile app.

###### Files Allowed
- `apps/api/src/modules/auth/**`
- `apps/api/prisma/**` only if explicitly required by task
- `docs/**` for documentation updates

###### Validation Commands
- `pnpm --filter @alambiyah/api build`
- Safe test command when available

#### Story: Web Authentication

##### TASK-AUTH-004 - Web Authentication Flow

Status: Planned
Phase: Phase 1 - Authentication
Epic: User Authentication
Story: Web Authentication
Scope: Web only
Depends on: TASK-AUTH-001, TASK-AUTH-002, TASK-AUTH-003

###### Objective
Add web login and registration flows against the documented API contract.

###### Acceptance Criteria
- Web uses API endpoints only.
- Loading, error, and success states are handled.
- Token handling is documented before implementation.
- No Prisma or backend internals are imported.

###### Out of Scope
- Mobile app.
- Social login.
- Password reset.
- Database schema changes.

###### Files Allowed
- `apps/web/**`
- `packages/shared/**` if shared auth contracts are required
- `docs/**` for documentation updates

###### Validation Commands
- `pnpm --filter @alambiyah/web build`
- Safe test command when available

## Phase 2 - User Profile & Exercise Master

### Epic: User Profile

#### Story: Manage Profile
Placeholder only. Detailed tasks will be created after Phase 1 exits.

### Epic: Exercise Master

#### Story: Browse Exercise Library
Placeholder only. Detailed tasks will be created after Phase 1 exits.

## Phase 3 - Workout Planning

### Epic: Workout Plans

#### Story: Create and Manage Workout Plans
Placeholder only. Detailed tasks will be created after Phase 2 exits.

## Phase 4 - Workout Sessions

### Epic: Workout Logging

#### Story: Log WorkoutSession, WorkoutExercise, and WorkoutSet
Placeholder only. Detailed tasks will be created after Phase 3 exits.

## Phase 5 - Progressive Overload Engine

### Epic: Progression Rules

#### Story: Generate Deterministic Progression Recommendations
Placeholder only. Detailed tasks will be created after Phase 4 exits.

## Phase 6 - AI Trainer

### Epic: AI Trainer

#### Story: Ask AI Trainer With Minimal Context
Placeholder only. Detailed tasks will be created after Phase 5 exits.

## Phase 7 - Progress & Analytics

### Epic: Analytics

#### Story: View Progress Summary
Placeholder only. Detailed tasks will be created after Phase 4 and Phase 5 exits.

## Phase 8 - Mobile Application

### Epic: Future Mobile App

#### Story: Mobile Workout Experience
Future-only placeholder. Do not create mobile app files until Phase 8 is explicitly approved.
