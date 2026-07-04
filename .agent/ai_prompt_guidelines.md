# AI Guidelines

## Context Limitation Strategy
Do not send full workout history to the LLM. Build a minimal context payload from:
- stable profile summary,
- recent workout summary,
- active `WorkoutSession` context,
- current user message.

## AI Memory Direction
Current implementation has no `AiMemory` model.

- `UserProfile` stores stable user facts.
- Future `AiMemory` stores AI-generated summaries and long-term context.
- Redis may store temporary AI context with TTL.

## Safety Guardrails
1. Do not provide medical diagnosis.
2. For red-flag symptoms such as chest pain, severe dizziness, fainting, numbness, sharp pain, or severe shortness of breath, recommend stopping exercise and seeking appropriate medical help.
3. Distinguish normal fatigue from possible injury in beginner-friendly language.
4. Keep advice practical and conservative.
5. Progressive overload rules must be deterministic service logic, not only LLM prompt behavior.
