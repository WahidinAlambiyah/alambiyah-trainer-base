# AI Memory

## Current Status
There is no current `AiMemory` Prisma model. AI memory is planned future work.

## Recommended Design Direction
- `UserProfile` stores stable user facts.
- Future `AiMemory` stores AI-generated summaries and long-term context.
- Upstash Redis REST may store temporary AI context with a TTL.

## Stable User Facts
Examples:
- General training goal.
- Experience level.
- User-provided limitations.
- Profile preferences.

These belong in `UserProfile` or related profile-owned structures when implemented.

## AI-Generated Memory
Future `AiMemory` should store summaries created by backend services, such as:
- Recent training themes.
- Repeated constraints.
- Long-term preference summaries.
- Summaries useful for minimizing prompt context.

## Temporary Context
Temporary context should use Redis only when it is safe to expire. It should not be the source of truth for persistent workout history.

## Privacy Rules
- Do not send full workout history by default.
- Do not store sensitive free-form AI summaries without a review of privacy and deletion behavior.
- Do not treat AI-generated memory as verified fact without source context.

## Implementation Gate
Do not add `AiMemory` schema or persistence until a task explicitly approves that phase and updates the database docs.
