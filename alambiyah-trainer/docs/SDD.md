# Software Design Document — Alambiyah Trainer

## 1. Purpose

Alambiyah Trainer is an AI-powered personal trainer application. Users interact with an AI trainer via chat to create workout plans, log exercises, track progress, and receive personalized fitness recommendations.

## 2. Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      Web (Next.js)                      │
│                     localhost:3000                       │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP / JSON
┌────────────────────────▼────────────────────────────────┐
│                   API (NestJS)                          │
│                    localhost:3001                        │
│                                                          │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌─────┐ ┌─────┐ ┌──────┐  │
│  │Auth  │ │Users │ │Exerc.│ │Wkout│ │Wkout│ │ AI   │  │
│  │      │ │      │ │      │ │Plans│ │Sess.│ │      │  │
│  └──┬───┘ └──┬───┘ └──┬───┘ └──┬──┘ └──┬──┘ └──┬───┘  │
│     └────────┴─────────┴────────┴───────┴───────┘      │
│                         │                               │
│            ┌────────────▼────────────┐                  │
│            │    Prisma ORM           │                  │
│            └────────────┬────────────┘                  │
└─────────────────────────┼──────────────────────────────┘
                          │
              ┌───────────▼───────────┐
              │   Supabase PostgreSQL │
              └───────────────────────┘
```

## 3. Monorepo Structure

```
alambiyah-trainer/
├── apps/
│   ├── api/             # NestJS backend
│   └── web/             # Next.js frontend
├── packages/
│   └── shared/          # Shared types & constants
├── docs/                # Documentation
├── package.json         # Root workspace config
├── pnpm-workspace.yaml  # pnpm workspace
└── tsconfig.base.json   # Shared TS config
```

## 4. Database Schema

### Models

| Model              | Description                         |
|--------------------|-------------------------------------|
| User               | Core user account                   |
| UserProfile        | Extended user profile data          |
| Exercise           | Exercise library entries            |
| WorkoutPlan        | User-created workout plans          |
| WorkoutSession     | Individual workout sessions         |
| ExerciseLog        | Per-exercise log within a session   |
| ChatMessage        | AI chat conversation messages       |
| AiRecommendation   | AI-generated recommendations        |

### Key Relationships

- User → UserProfile (1:1)
- User → WorkoutPlan (1:N)
- User → WorkoutSession (1:N)
- User → ChatMessage (1:N)
- User → AiRecommendation (1:N)
- WorkoutPlan → WorkoutSession (1:N)
- WorkoutSession → ExerciseLog (1:N)
- Exercise → ExerciseLog (1:N)

All primary keys use UUIDs.

## 5. Backend Modules

| Module           | Purpose                                    |
|------------------|--------------------------------------------|
| auth             | JWT-based authentication & registration    |
| users            | User CRUD                                  |
| profiles         | User profile management                    |
| exercises        | Exercise library CRUD                      |
| workout-plans    | Workout plan creation & management         |
| workout-sessions | Session tracking & management              |
| exercise-logs    | Per-exercise logging within sessions       |
| ai               | AI chat & recommendation endpoints         |
| progress         | Progress summary & analytics               |
| redis            | Caching layer (Upstash Redis)              |
| health           | Health check endpoint                      |

## 6. Design Decisions

- **Monorepo**: Single repo for API, web, and shared code, managed with pnpm workspaces.
- **NestJS**: Modular backend architecture with dependency injection, decorators, and OpenAPI support.
- **Prisma**: Type-safe database access with auto-generated client and migration management.
- **JWT Auth**: Custom authentication layer using Passport.js + JWT (no Supabase Auth dependency).
- **Minimalist UI**: Web app follows a clean, minimal design with generous whitespace and restrained palette.

## 7. Security

- Passwords hashed with bcryptjs
- JWT tokens with configurable expiry
- Validation pipes on all inputs
- CORS restricted to known origins
- Environment-based secrets (never hardcoded)
