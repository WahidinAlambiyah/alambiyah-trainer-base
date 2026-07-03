# Software Design Document

## 1. Overview

Alambiyah Trainer is an AI-powered personal trainer platform that allows users to chat with an AI trainer, create workout sessions, log exercises, track progress, and receive personalized workout recommendations.

## 2. Architecture

### Monorepo Structure

```
apps/
  api/        NestJS REST API
  web/        Next.js web dashboard
packages/
  shared/     Shared TypeScript types & constants
```

### Data Flow

```
[Web App] <-> [NestJS API] <-> [PostgreSQL (Supabase)]
                     <-> [Upstash Redis]
                     <-> [AI Provider (OpenAI)]
```

## 3. Database Schema

### Models

- **User** - Core user account with email and password
- **UserProfile** - Extended profile with fitness goals and metrics
- **Exercise** - Exercise library with categories and muscle groups
- **WorkoutPlan** - User-created workout plans with scheduling
- **WorkoutSession** - Individual workout sessions linked to plans
- **ExerciseLog** - Logged sets, reps, and weights for exercises
- **ChatMessage** - AI trainer conversation history
- **AiRecommendation** - AI-generated workout recommendations

## 4. API Modules

| Module | Description |
|--------|-------------|
| Health | Service health checks |
| Auth | JWT-based authentication |
| Users | User CRUD |
| Profiles | User profile management |
| Exercises | Exercise library |
| Workout Plans | Workout plan creation & management |
| Workout Sessions | Session tracking |
| Exercise Logs | Exercise logging |
| AI | Chat & recommendations |
| Progress | Statistics & tracking |
| Redis | Caching layer |

## 5. Security

- JWT-based authentication (access + refresh tokens)
- Passwords hashed with bcrypt
- Input validation via class-validator
- Global exception filter
- CORS configured for web origin

## 6. Future Considerations

- OAuth2 social login
- Real-time workout tracking
- Progressive Web App
- Mobile app
- Video exercise demonstrations
- Social features
