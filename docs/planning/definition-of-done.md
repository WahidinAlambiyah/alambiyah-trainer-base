# Definition of Done

This document defines when work can be considered complete. Acceptance criteria from the task always take priority.

## All Tasks
- Scope matches the approved task.
- No unrelated files or modules were changed.
- Acceptance criteria are satisfied.
- Relevant documentation is updated.
- Known limitations are documented.
- `git status` is reviewed before handoff.

## Backend Task
- API behavior is implemented in services, with thin controllers.
- DTO validation is present for external input.
- Errors use the documented error format.
- Swagger decorators and examples are updated.
- Database access goes through approved backend services and Prisma.
- Unit tests cover core service behavior where practical.
- Integration tests cover API/database behavior when the task changes persistence or auth.
- Lint and build pass, or failures are documented with exact causes.

## Frontend Task
- UI calls documented API contracts only.
- No Prisma, NestJS, or backend internals are imported.
- Loading, empty, error, and success states are handled.
- Accessibility basics are checked for forms and controls.
- Shared types come from `packages/shared` when appropriate.
- Lint and build pass, or failures are documented with exact causes.

## Documentation Task
- Only documentation files are changed unless explicitly approved.
- Current implementation, planned work, and future ideas are clearly labeled.
- Terminology matches canonical Prisma model names.
- Related documents are cross-linked.
- Stale or contradictory guidance is removed.
- No formatter or lint command is run if it can rewrite source files.

## Not Done
Work is not done if it relies on undocumented assumptions, changes unrelated modules, bypasses validation, silently changes architecture, or leaves future work described as current behavior.
