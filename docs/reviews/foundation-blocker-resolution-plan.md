# Foundation Blocker Resolution Plan

Current branch target: `chore/package-manager-cleanup`

Current phase: Phase 0 - Foundation

Goal: complete the Phase 0 readiness pass so Phase 1 Authentication can start with explicit recommendations and tracked risks.

This plan supports a `PASS WITH RECOMMENDATIONS` decision. Items that require application code, migrations, test harness implementation, or CI workflow implementation remain non-resolved until those changes are explicitly approved.

| Blocker ID | Current Status | Resolution Approach | Change Type | Target Branch/Phase | Acceptance Criteria |
|---|---|---|---|---|---|
| FND-001 | Accepted Risk | Phase 0 is ready for Phase 1 with recommendations, not complete. Remaining recommendations are tracked. | Docs / process | `chore/complete-foundation-readiness`, Phase 0 | Foundation design review records the decision and entry criteria. |
| FND-002 | Mitigated | Add scaffold policy for placeholder endpoints, Swagger labeling, and implementation standards. | Docs / process | `chore/complete-foundation-readiness`, Phase 0 | `docs/03-architecture/scaffold-policy.md` exists and is linked from API and agent docs. |
| FND-003 | Mitigated | Add Phase 1 auth boundary and threat model before implementation. | Docs / process | `chore/complete-foundation-readiness`, Phase 0 / Phase 1 | `docs/02-planning/phase-1-authentication-design.md` documents auth endpoints, token lifecycle, logging, errors, tests, and out-of-scope items. |
| FND-004 | Mitigated | Expand testing strategy with minimum Phase 1 auth test expectations and script-readiness notes. | Docs / process | `chore/complete-foundation-readiness`, Phase 0 / Phase 1 | `docs/05-development/testing.md` lists unit, integration, negative, and dependency-mocking expectations for Phase 1. |
| FND-005 | Mitigated | Add minimum CI gate documentation without creating a workflow. | Docs / process | `chore/complete-foundation-readiness`, Phase 0 | `docs/05-development/ci-cd.md` defines expected checks for Phase 1 PRs and docs-only PRs. |
| FND-006 | Resolved | Enforce pnpm through root package metadata, remove non-canonical lockfiles, and add canonical `pnpm-lock.yaml`. | Config / docs | `chore/package-manager-cleanup`, Phase 0 follow-up | Root `package.json` has `packageManager`, only `pnpm-lock.yaml` remains, and package-manager docs reflect pnpm enforcement. |
| FND-007 | Mitigated | Add Prisma migration baseline policy without creating migrations. | Docs / process | `chore/complete-foundation-readiness`, Phase 0 / Phase 1 | `docs/03-architecture/database.md` includes migration baseline guidance and production-like migration requirements. |
| FND-009 | Mitigated | Treat the Phase 1 auth design as the initial threat model for custom JWT work. | Docs / process | `chore/complete-foundation-readiness`, Phase 0 / Phase 1 | Threat-model topics cover password hashing, token lifecycle, replay handling, rate limiting, CORS, secrets, logging, errors, Swagger, and tests. |

## Remaining Non-Resolved Work

- Add actual test scripts and test files only in an approved implementation task.
- Add CI workflow configuration only when explicitly approved.
- Create Prisma migration baseline only after the schema baseline strategy is approved.
- Implement auth behavior only in Phase 1 tasks after Phase 0 exits.
