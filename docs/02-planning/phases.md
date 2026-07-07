# Phase Plan

Do not implement future phases unless explicitly requested. Current phase: Phase 0 - Foundation.

## Dashboard

| Phase | Status | Progress | Milestone |
|---|---|---:|---|
| Phase 0 - Foundation | Ready for Phase 1 with recommendations | 90% | M1 Foundation |
| Phase 1 - Authentication | Planned | 0% | M2 Authentication |
| Phase 2 - User Profile & Exercise Master | Planned | 0% | M3 Workout CRUD |
| Phase 3 - Workout Planning | Planned | 0% | M3 Workout CRUD |
| Phase 4 - Workout Sessions | Planned | 0% | M3 Workout CRUD |
| Phase 5 - Progressive Overload Engine | Planned | 0% | M4 AI Recommendation |
| Phase 6 - AI Trainer | Planned | 0% | M4 AI Recommendation |
| Phase 7 - Progress & Analytics | Planned | 0% | M5 MVP Release |
| Phase 8 - Mobile Application | Future | 0% | Future Mobile |

## Phase 0 - Foundation
Status: Ready for Phase 1 with recommendations

Progress: 90%

Objective: Establish project structure, engineering governance, environment guidance, and baseline documentation.

Deliverables:
- Documentation handbook.
- ADRs.
- AI-agent guidance.
- API and web scaffolds.
- Shared package structure.
- Foundation blocker resolution plan.
- Scaffold policy.
- Phase 1 authentication design and threat model.
- Testing, CI, package-manager, and migration baseline policies.

Dependencies: None.

Exit Criteria:
- Documentation is consistent.
- Architecture decisions are recorded.
- Stale future-only references are removed.
- Next executable tasks are clear.
- Phase 1 readiness blockers are either resolved, mitigated, or explicitly tracked.
- Foundation design review records accepted risks and Phase 1 entry criteria.

Milestone: M1 Foundation.

Task Summary:
- Engineering governance documentation.
- Environment and deployment documentation.
- Foundation blocker policy documentation.
- Phase 1 authentication readiness planning.
- Remaining config, migration, test, and CI hygiene tracked as follow-up work.

## Phase 1 - Authentication
Status: Planned

Progress: 0%

Objective: Implement a secure custom JWT authentication vertical slice.

Deliverables:
- Register, login, refresh, and logout behavior.
- Refresh token persistence and revocation.
- Protected route pattern.
- Swagger documentation.
- Auth tests.

Dependencies: Phase 0 ready with recommendations accepted.

Exit Criteria:
- Auth flows pass validation and tests.
- Passwords and tokens are not leaked.
- Protected API conventions are documented.

Milestone: M2 Authentication.

Task Summary:
- Backend auth vertical slice.
- Web auth integration after backend contract exists.
- Follow `docs/02-planning/phase-1-authentication-design.md` before implementation.

## Phase 2 - User Profile & Exercise Master
Status: Planned

Progress: 0%

Objective: Build profile management and exercise master data foundations.

Deliverables:
- Profile read/update APIs.
- Exercise master read APIs.
- Seed strategy for exercise data.

Dependencies: Phase 1.

Exit Criteria:
- Profiles and exercises are available through documented API contracts.
- Seed data is deterministic and contains no private user data.

Milestone: M3 Workout CRUD.

Task Summary:
- Epic/story placeholders only until Phase 1 is complete.

## Phase 3 - Workout Planning
Status: Planned

Progress: 0%

Objective: Support workout plan creation and management.

Deliverables:
- Workout plan APIs.
- Plan validation rules.
- Plan-to-session linkage rules.

Dependencies: Phase 2.

Exit Criteria:
- Workout plans can be managed through service-owned business logic.
- API contracts are documented.

Milestone: M3 Workout CRUD.

Task Summary:
- Epic/story placeholders only.

## Phase 4 - Workout Sessions
Status: Planned

Progress: 0%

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

Milestone: M3 Workout CRUD.

Task Summary:
- Epic/story placeholders only.

## Phase 5 - Progressive Overload Engine
Status: Planned

Progress: 0%

Objective: Add deterministic progression recommendations based on workout history.

Deliverables:
- Progression service rules.
- Deload and safety-aware constraints.
- Tests for rule edge cases.

Dependencies: Phase 4.

Exit Criteria:
- Recommendations are reproducible and test-covered.
- AI does not own deterministic progression rules.

Milestone: M4 AI Recommendation.

Task Summary:
- Epic/story placeholders only.

## Phase 6 - AI Trainer
Status: Planned

Progress: 0%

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

Milestone: M4 AI Recommendation.

Task Summary:
- Epic/story placeholders only.

## Phase 7 - Progress & Analytics
Status: Planned

Progress: 0%

Objective: Provide progress summaries and analytics based on persisted workout data.

Deliverables:
- Progress summary APIs.
- Analytics query patterns.
- Performance and index review.

Dependencies: Phase 4 and Phase 5.

Exit Criteria:
- Analytics are based on database state.
- Expensive queries have documented constraints.

Milestone: M5 MVP Release.

Task Summary:
- Epic/story placeholders only.

## Phase 8 - Mobile Application
Status: Future

Progress: 0%

Objective: Add a mobile application after API and web MVP foundations are stable.

Deliverables:
- Mobile workspace only after explicit approval.
- Mobile authentication and workout workflows.
- Platform-specific storage and release guidance.

Dependencies: Phases 1 through 7.

Exit Criteria:
- Prior phases are complete.
- Mobile scope, stack, and ownership are approved.

Milestone: Future Mobile.

Task Summary:
- No executable tasks yet.
