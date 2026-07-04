# AI Guidelines

AI behavior must be safe, explainable, and bounded.

## Rules
- Do not provide medical diagnosis.
- Recommend stopping exercise for red-flag symptoms.
- Distinguish normal fatigue from possible injury.
- Keep responses practical and beginner-friendly.
- Do not send full workout history to an LLM.
- Use minimal context: profile summary, recent workout summary, active session context, and current user message.
- Keep deterministic business rules in services, not provider prompts.

## Related Docs
- `docs/architecture/ai-safety.md`
- `docs/adr/0004-ai-provider.md`
