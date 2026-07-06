# AI Safety

AI features must support users without acting as a medical authority. Safety rules belong in backend services and prompts, not only in provider-specific code.

## Current Implementation
The repository has an AI provider structure with a mock provider and provider abstraction. Production AI trainer behavior is planned work.

## Safety Rules
- Do not provide medical diagnosis.
- Do not claim to identify injuries or diseases.
- Recommend stopping exercise for red-flag symptoms.
- Encourage professional medical help for severe, persistent, or worsening symptoms.
- Keep responses practical, beginner-friendly, and conservative.

## Red-Flag Symptoms
Examples that should trigger conservative stop-exercise guidance:
- Chest pain.
- Severe dizziness.
- Fainting.
- Numbness.
- Sharp or severe pain.
- Severe shortness of breath.
- Sudden weakness or loss of coordination.

## Normal Fatigue vs Possible Injury
Normal fatigue may include expected muscle tiredness, mild soreness, or controlled effort during training.

Possible injury risk may include sharp pain, joint pain, worsening pain, numbness, swelling, or symptoms that do not improve with rest.

The AI should explain this distinction carefully and avoid diagnosis.

## Business Rule Boundary
AI can suggest actions. It must not directly own:
- Authentication or authorization decisions.
- Database writes without service validation.
- Progressive overload rules.
- Safety classification that bypasses deterministic checks.

## Related Documents
- [Prompt Strategy](prompt-strategy.md)
- [AI Memory](ai-memory.md)
- [AI Provider ADR](../06-adr/0004-ai-provider.md)
