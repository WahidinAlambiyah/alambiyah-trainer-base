# API Routes

Base URL: `http://localhost:3001/api`

## Health

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Service health status |

## Auth

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/auth/register` | Register new user |
| POST | `/api/v1/auth/login` | Login with credentials |
| POST | `/api/v1/auth/refresh` | Refresh access token |

## Users

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/users` | List all users |
| GET | `/api/v1/users/:id` | Get user by ID |

## Profiles

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/profiles/:userId` | Get user profile |
| PUT | `/api/v1/profiles/:userId` | Update user profile |

## Exercises

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/exercises` | List exercises (optional: ?category, ?muscleGroup) |
| GET | `/api/v1/exercises/:id` | Get exercise by ID |

## Workout Plans

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/workout-plans` | List workout plans |
| GET | `/api/v1/workout-plans/:id` | Get plan by ID |
| POST | `/api/v1/workout-plans` | Create workout plan |

## Workout Sessions

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/workout-sessions` | List sessions (?userId) |
| GET | `/api/v1/workout-sessions/:id` | Get session by ID |
| POST | `/api/v1/workout-sessions` | Create session |

## Exercise Logs

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/exercise-logs` | List exercise logs |
| GET | `/api/v1/exercise-logs/:id` | Get log by ID |
| POST | `/api/v1/exercise-logs` | Create log entry |

## AI

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/ai/chat` | Send message to AI trainer |
| POST | `/api/v1/ai/recommendations` | Generate workout recommendations |

## Progress

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/progress/summary` | User progress summary (?userId) |
| GET | `/api/v1/progress/history` | Progress history (?userId, ?days) |

## Response Format

Success:
```json
{
  "success": true,
  "data": { ... },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

Error:
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [...],
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/api/v1/exercises"
}
```
