# Milestones

Milestones group phases into meaningful delivery targets. They do not authorize future phase work by themselves.

## M1 Foundation
Goals:
- Establish monorepo structure and engineering governance.
- Record core architecture decisions.
- Remove contradictory documentation.

Required Completed Phases:
- Phase 0 - Foundation.

Definition of Success:
- Documentation is consistent and usable by human and AI contributors.
- Current architecture is reflected in ADRs.
- No feature work is hidden inside documentation tasks.

## M2 Authentication
Goals:
- Deliver secure user authentication.
- Establish protected API patterns.

Required Completed Phases:
- Phase 0 - Foundation.
- Phase 1 - Authentication.

Definition of Success:
- Registration, login, refresh, and logout behavior are implemented and tested.
- Swagger reflects authentication requirements.
- Security-sensitive data is not logged or exposed.

## M3 Workout CRUD
Goals:
- Support core profile, exercise, workout plan, and session workflows.

Required Completed Phases:
- Phase 2 - User Profile & Exercise Master.
- Phase 3 - Workout Planning.
- Phase 4 - Workout Sessions.

Definition of Success:
- Users can manage profiles and use exercise data.
- Workout plans and sessions persist through documented API contracts.
- `WorkoutSession`, `WorkoutExercise`, and `WorkoutSet` terminology is consistent.

## M4 AI Recommendation
Goals:
- Add deterministic progression logic and AI trainer support.

Required Completed Phases:
- Phase 5 - Progressive Overload Engine.
- Phase 6 - AI Trainer.

Definition of Success:
- AI recommendations use minimal context and safety rules.
- Business rules remain deterministic and service-owned.
- Provider abstraction supports mock and production providers.

## M5 MVP Release
Goals:
- Prepare the product for an MVP release.
- Add progress and analytics on top of reliable workout data.

Required Completed Phases:
- Phase 7 - Progress & Analytics.

Definition of Success:
- Core user, workout, AI, and analytics flows are validated.
- Documentation and Swagger are current.
- Build, lint, and test results are known before release.

## Future Mobile Milestone
Goals:
- Introduce mobile app only after MVP foundations are stable.

Required Completed Phases:
- Phase 8 - Mobile Application.

Definition of Success:
- Mobile scope and stack are approved before creating files.
- Mobile does not bypass API contracts or backend validation.
