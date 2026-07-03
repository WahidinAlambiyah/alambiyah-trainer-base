# Backend Architecture

## NestJS Setup

The API uses NestJS 11 with the following global configuration:

- **Global prefix**: `/api` (except `/health`)
- **Validation**: Global `ValidationPipe` with whitelist and transform
- **Error handling**: Global `HttpExceptionFilter` for consistent error responses
- **Response format**: Global `TransformInterceptor` wrapping all responses in `{ success, data, timestamp }`
- **Swagger**: Auto-generated OpenAPI docs at `/api/docs`
- **CORS**: Configured for web app origin

## Module Pattern

Every feature module follows this structure:

```
module-name/
  module-name.module.ts    # @Module decorator, imports/providers/exports
  module-name.controller.ts  # Route definitions, Swagger decorators
  module-name.service.ts     # Business logic (placeholder for now)
  dto/                       # Request validation DTOs
  interfaces/                # TypeScript interfaces specific to module
  guards/                    # Auth guards (auth module)
  decorators/                # Custom decorators (auth module)
  entities/                  # Enums or entity classes
  providers/                 # Provider implementations (ai module)
```

## API Versioning

Routes are not versioned in the URL (e.g., `/api/exercises` not `/api/v1/exercises`).
Versioning is handled through Swagger documentation and the API contract.

## Authentication

Structure is prepared but not implemented:

- **Password hashing**: bcryptjs (available, ready to use)
- **Access tokens**: JWT with configurable expiry (default 15m)
- **Refresh tokens**: Long-lived tokens stored in database
- **Roles**: USER, PREMIUM, ADMIN (future-ready `RolesGuard`)

See `apps/api/src/modules/auth/` for the prepared structure.

## AI Integration

The AI module uses a **strategy pattern** (provider abstraction):

```
AIProvider (interface)
  ├── OpenAIProvider (when AI_API_KEY is set)
  └── MockProvider (default, always available)
```

Configure via environment: `AI_PROVIDER=mock` or `AI_PROVIDER=openai`

## Database

- **ORM**: Prisma 6 with PostgreSQL
- **Migrations**: Managed via `prisma db push` (dev) or `prisma migrate` (production)
- **Client generation**: `pnpm db:generate`

## Redis

Upstash Redis REST via @upstash/redis.

Used for:

- **Cache**: Response caching with configurable TTL
- **Rate Limiting**: Per-identifier request limiting
- **Session Cache**: Temporary session data
- **AI Memory**: Short-term conversational context

All operations gracefully degrade when Redis is unavailable.
