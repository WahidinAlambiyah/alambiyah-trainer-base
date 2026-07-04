# Phase Plan

Phases define the recommended build order. Do not implement future phases unless explicitly requested.

## Phase 0 - Foundation
Objective: Establish project structure, engineering governance, environment configuration, and baseline documentation.

Deliverables:
- Monorepo structure.
- Shared documentation and ADRs.
- API and web scaffolds.
- Validation commands documented.

Dependencies: None.

Exit Criteria:
- Documentation handbook is consistent.
- Current architecture decisions are recorded.
- No stale references to removed or future-only platforms.

Estimated Milestone: M1 Foundation.

Recommended Order: Complete before product features.

## Phase 1 - Authentication
Objective: Implement a secure authentication vertical slice.

Deliverables:
- Registration and login.
- Access token and refresh token behavior.
- Logout and token revocation.
- Swagger documentation.
- Auth tests.

Dependencies: Phase 0.

Exit Criteria:
- Auth flows pass validation and tests.
- Secrets are not logged.
- Protected route pattern is documented.

Estimated Milestone: M2 Authentication.

Recommended Order: First product feature phase.

## Phase 2 - User Profile & Exercise Master
Objective: Build profile management and exercise master data.

Deliverables:
- User profile read/update workflows.
- Exercise master read workflows.
- Seed strategy for exercise data.
- Validation for profile and exercise fields.

Dependencies: Phase 1.

Exit Criteria:
- Profiles and exercises are available through documented API contracts.
- Seed data is deterministic and contains no private user data.

Estimated Milestone: M3 Workout CRUD.

Recommended Order: Before workout planning.

## Phase 3 - Workout Planning
Objective: Support workout plan creation and management.

Deliverables:
- Workout plan APIs.
- Plan validation rules.
- Links from plans to future sessions.

Dependencies: Phase 2.

Exit Criteria:
- Plans can be created, read, updated, and deactivated according to documented rules.
- Business logic is in services.

Estimated Milestone: M3 Workout CRUD.

Recommended Order: Before session logging.

## Phase 4 - Workout Sessions
Objective: Log actual workout sessions, exercises, and sets.

Deliverables:
- `WorkoutSession` lifecycle behavior.
- `WorkoutExercise` ordering.
- `WorkoutSet` logging.
- Idempotency rules for critical mutations.

Dependencies: Phase 3.

Exit Criteria:
- Session logging preserves data integrity.
- Duplicate submissions are handled safely where required.

Estimated Milestone: M3 Workout CRUD.

Recommended Order: Before progression logic.

## Phase 5 - Progressive Overload Engine
Objective: Add deterministic progression recommendations based on workout history.

Deliverables:
- Progression service rules.
- Deload and safety-aware constraints.
- Tests for rule edge cases.

Dependencies: Phase 4.

Exit Criteria:
- Recommendations are reproducible and test-covered.
- AI does not own deterministic progression rules.

Estimated Milestone: M4 AI Recommendation.

Recommended Order: Before AI trainer recommendations depend on progression.

## Phase 6 - AI Trainer
Objective: Add AI trainer interactions using provider abstraction and safety rules.

Deliverables:
- Minimal context payload construction.
- Provider-backed chat or recommendation workflow.
- Safety guardrails.
- Future memory design documented before implementation.

Dependencies: Phase 5.

Exit Criteria:
- AI responses follow safety rules.
- Provider failures degrade safely.
- Business rules remain outside provider code.

Estimated Milestone: M4 AI Recommendation.

Recommended Order: After deterministic training logic exists.

## Phase 7 - Progress & Analytics
Objective: Provide progress summaries and analytics based on persisted workout data.

Deliverables:
- Progress summary APIs.
- Analytics query patterns.
- Clear performance/index review.

Dependencies: Phase 4, Phase 5.

Exit Criteria:
- Analytics are based on database state.
- Expensive queries have documented indexes or constraints.

Estimated Milestone: M5 MVP Release.

Recommended Order: After enough workout data exists.

## Phase 8 - Mobile Application
Objective: Add a mobile application after the API and web MVP are stable.

Deliverables:
- Mobile app workspace only after explicit approval.
- Mobile authentication and workout workflows.
- Platform-specific storage and release guidance.

Dependencies: Phases 1 through 7.

Exit Criteria:
- Prior phases are complete.
- Mobile scope, stack, and ownership are approved in documentation.

Estimated Milestone: Future post-MVP milestone.

Recommended Order: Do not start until previous phases are complete.
