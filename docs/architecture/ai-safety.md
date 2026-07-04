# AI Safety

AI features must support users without acting as a medical authority. Safety rules belong in backend services and prompts, not only in provider-specific code.

## Current Implementation
The repository has an AI provider structure with a mock provider and provider abstraction. Production AI trainer behavior is planned work.

## Safety Rules
- Do not provide medical diagnosis.
- Do not claim to identify injuries or diseases.
- Recommend stopping exercise for red-flag symptoms such as chest pain, severe dizziness, fainting, numbness, sharp pain, or severe shortness of breath.
- Distinguish normal training fatigue from possible injury in plain language.
- Encourage professional medical help for severe, persistent, or worsening symptoms.
- Keep responses practical, beginner-friendly, and conservative.

## Context Minimization
Do not send full workout history to an LLM by default. Use the smallest useful payload:
- Stable profile summary.
- Recent workout summary.
- Active workout session context.
- Current user message.

## Business Rule Boundary
AI can suggest actions. It must not directly own:
- Authentication or authorization decisions.
- Database writes without service validation.
- Progressive overload rules.
- Safety classification that bypasses deterministic checks.

## Planned Memory Direction
- `UserProfile` stores stable user facts.
- Future `AiMemory` stores AI-generated long-term summaries.
- Temporary AI context may use Redis with TTL.

## Related Documents
- [ADR-0004 AI Provider](../adr/0004-ai-provider.md)
- [AI Agent Guidelines](../../.agent/ai-guidelines.md)
