# Goals

## Project Goals
- Present a professional portfolio project with clear architecture and disciplined execution.
- Build a backend-first workout platform with predictable business rules.
- Use AI as an assistant layer, not as the owner of safety or progression logic.
- Keep future commercial product direction visible without claiming commercial readiness.
- Make the repository usable by human developers and AI coding agents.

## Engineering Goals
- Keep controllers thin and services responsible for business behavior.
- Keep API contracts clear and documented.
- Keep Prisma models canonical and consistent.
- Keep frontend clients dependent on API contracts, not backend internals.
- Record architecture decisions in ADRs.

## Product Goals
- Help users log workouts and understand progress.
- Provide safe, beginner-friendly training support.
- Offer deterministic progression recommendations before relying on AI suggestions.
- Support future analytics and commercial workflows after the MVP foundation is stable.

## Non-Goals
- No mobile app until Phase 8.
- No medical diagnosis.
- No commercial readiness claim during the portfolio phase.
- No AI-only business rules.
- No undocumented dependencies or architecture changes.
