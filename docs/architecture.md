# Architecture

## Overview

Alambiyah Trainer follows a **modular monorepo architecture** designed for scalability, maintainability, and clear separation of concerns.

## Core Principles

1. **Feature Modules** — Each domain (auth, users, exercises) is a self-contained NestJS module
2. **Provider Abstraction** — External integrations (AI, cache) are behind interfaces, swappable at runtime
3. **Shared Contracts** — Types and constants live in `packages/shared`, consumed by both API and Web
4. **Clean Layering** — Controller → Service → Repository/Domain — never skip layers

## Monorepo Structure

```
apps/
  api/                    NestJS REST API
    src/
      common/             Shared infrastructure (filters, interceptors, Prisma)
      modules/            Feature modules (11 total)
        auth/             Authentication & authorization
        users/            User management
        profiles/         User profiles
        exercises/        Exercise library
        workout-plans/    Workout plan management
        workout-sessions/ Session tracking
        exercise-logs/    Exercise + set logging
        ai/               AI provider abstraction
        progress/         Progress tracking & analytics
        redis/            Caching infrastructure
        health/           Service health checks
  web/                    Next.js frontend application
packages/
  shared/                 Shared TypeScript types, constants, and utilities
docs/                     Project documentation
```

## Data Flow

```
Client (Web) ──HTTP──> NestJS API ──Prisma──> PostgreSQL (Supabase)
                               ├──Redis (Upstash)──> Cache / Sessions
                               └──AI Provider──> OpenAI / Mock
```

## Design Decisions

### Why NestJS Modules over Flat Structure?
Feature modules provide clear boundaries. Each module owns its controllers, services, DTOs, and interfaces. Adding a new feature means adding a new module, not spreading code across disparate folders.

### Why Provider Abstractions?
Swapping AI providers (OpenAI → Gemini → Claude) should not change business logic. The `AIProvider` interface ensures any provider implementing the contract can be hot-swapped via environment config.

### Why Not Supabase Auth?
Custom JWT auth keeps full control over the auth flow, enables role-based access (USER, PREMIUM, ADMIN), and avoids vendor lock-in. The bcrypt + JWT + refresh token pattern is industry standard.

### Why WorkoutExercise + WorkoutSet?
The flat `ExerciseLog` model doesn't represent real gym tracking. Production fitness apps track `Session → Exercise → Set` as a hierarchy, where each set has its own weight, reps, RPE, and metadata.
