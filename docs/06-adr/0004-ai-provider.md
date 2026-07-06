# ADR-0004: AI Provider Abstraction

## Status
Accepted

## Context
The AI trainer feature should support multiple providers over time. Business logic must not depend directly on one vendor SDK or response format.

## Decision
Use an AI provider abstraction. Never tightly couple business logic to OpenAI.

## Supported Provider Direction
- OpenAI
- Gemini
- Claude
- Mock Provider

## Rationale
- Provider abstraction keeps business rules testable without live AI calls.
- It protects the product from pricing, availability, or model changes from one vendor.
- A mock provider supports local development and CI without external credentials.
- Safety rules can stay in application services instead of being hidden in provider-specific prompts.

## Trade-offs
- The abstraction can become too generic if it tries to support every provider feature.
- Provider-specific capabilities should be introduced through explicit decisions, not leaks into business logic.

## Consequences
- Business logic must call an application-level AI service, not a vendor SDK directly.
- Tests should use the mock provider by default.
- Provider-specific behavior must remain isolated and documented.

## Related Documents
- [AI Safety](../04-ai/ai-safety.md)
- [Prompt Strategy](../04-ai/prompt-strategy.md)
- [AI Memory](../04-ai/ai-memory.md)
