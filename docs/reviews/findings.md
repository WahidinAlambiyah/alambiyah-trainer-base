# Foundation Audit Findings

This file tracks the Phase 0 readiness findings. Status values are `Open`, `Mitigated`, `Resolved`, `Accepted Risk`, or `Deferred`.

## FND-001

Category

Planning

Severity

Critical

Status

Accepted Risk

Current Situation

Phase 0 - Foundation is marked ready for Phase 1 with recommendations, not complete. Remaining implementation/config hygiene is explicitly tracked.

Impact

Starting Phase 1 is acceptable only if the team accepts the documented recommendations and does not treat mitigated findings as resolved.

Recommendation

Use `docs/reviews/foundation-design-review.md`, `docs/reviews/foundation-blocker-resolution-plan.md`, and the Phase 0/Phase 1 backlog to govern remaining recommendations.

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

Mitigated

Current Situation

Placeholder API routes exist before their implementation phases.

Impact

Swagger and local API consumers may mistake scaffold routes for implemented product behavior.

Recommendation

Apply `docs/03-architecture/scaffold-policy.md` before adding or retaining placeholder routes.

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

Mitigated

Current Situation

Auth-shaped routes and guards exist before real custom JWT behavior is implemented.

Impact

Phase 1 could proceed without a clearly reviewed auth boundary, token policy, and threat model.

Recommendation

Use `docs/02-planning/phase-1-authentication-design.md` as the Phase 1 design baseline before implementation.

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

Mitigated

Current Situation

Testing expectations existed only at a high level and no executable test baseline is present.

Impact

Authentication work may start without enough validation coverage for security-sensitive behavior.

Recommendation

Follow the Phase 1 testing expectations in `docs/05-development/testing.md`. Add scripts and tests in a later approved implementation task.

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

Mitigated

Current Situation

No CI workflow is currently defined.

Impact

Phase 1 changes could merge without automated install, build, lint, test, or Prisma validation.

Recommendation

Use `docs/05-development/ci-cd.md` as the minimum CI gate design. Create the actual workflow only after explicit approval.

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

Mitigated

Current Situation

pnpm is documented as canonical, but non-canonical lockfiles are present and the root package metadata does not enforce a pnpm version.

Impact

Dependency resolution can drift between contributors and agents.

Recommendation

Follow `docs/05-development/package-manager.md`. Do not mark this resolved until lockfile cleanup and package-manager enforcement are handled in an approved config task.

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

Mitigated

Current Situation

The Prisma schema exists, but the migration baseline strategy is not yet operational.

Impact

Phase 1 auth work depends on deterministic user and refresh-token database state.

Recommendation

Follow the Migration Baseline Policy in `docs/03-architecture/database.md`. Do not mark this resolved until an initial migration or approved local-only strategy is selected.

Target Phase

Phase 0 / Phase 1 - Authentication

Owner

Database Owner / Backend Lead

## FND-009

Category

Security

Severity

Medium

Status

Mitigated

Current Situation

Phase 1 custom JWT work lacked a dedicated authentication threat model.

Impact

Auth implementation could miss password, token, replay, CORS, logging, secret, and error-handling risks.

Recommendation

Use `docs/02-planning/phase-1-authentication-design.md` as the initial auth threat model and keep it current during Phase 1.

Target Phase

Phase 0 / Phase 1 - Authentication

Owner

Security / Backend Lead
