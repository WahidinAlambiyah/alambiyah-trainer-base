# Prompt Strategy

## Goals
- Keep prompts small and relevant.
- Avoid sending full workout history to an LLM.
- Keep AI guidance practical, beginner-friendly, and safety-aware.
- Keep deterministic business rules outside prompts.

## Minimal Context Payload
Use the smallest useful context:

```json
{
  "profileSummary": {
    "goal": "muscle_gain",
    "experienceLevel": "BEGINNER"
  },
  "recentWorkoutSummary": "Recent sessions and notable constraints summarized by backend services.",
  "activeSession": {
    "sessionId": "uuid",
    "status": "IN_PROGRESS"
  },
  "message": "Current user message"
}
```

## Provider Abstraction
Business logic should call an application-level AI service, not a vendor SDK directly. Provider implementations may include:
- OpenAI.
- Gemini.
- Claude.
- Mock provider.

## Mock Provider Usage
Use a mock provider for local development, deterministic tests, and environments without provider credentials.

## Prompt Boundaries
Prompts may guide tone, format, and safety reminders. Prompts must not be the only place that defines:
- Progression rules.
- Authorization rules.
- Persistence rules.
- Safety-critical stop conditions.

## Failure Behavior
If a provider fails, the API should degrade safely and avoid storing incomplete or misleading AI output as authoritative state.
