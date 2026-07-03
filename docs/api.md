# API Reference

Base URL: `http://localhost:3001/api`

---

## Health

### GET /health

Service health check.

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "ok",
    "timestamp": "2024-01-01T00:00:00.000Z",
    "uptime": 3600,
    "services": {
      "database": "pending",
      "redis": "pending",
      "ai": "pending"
    }
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Auth

### POST /api/auth/register

**Body:**
```json
{
  "email": "user@example.com",
  "username": "johndoe",
  "password": "SecurePass123",
  "displayName": "John"
}
```

### POST /api/auth/login

**Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

### POST /api/auth/refresh

**Body:**
```json
{
  "refreshToken": "uuid-or-jwt-token"
}
```

---

## Users

### GET /api/users

### GET /api/users/:id

---

## Profiles

### GET /api/profiles/:userId

### PUT /api/profiles/:userId

---

## Exercises

### GET /api/exercises

Query params: `category`, `muscleGroup`, `difficulty`

### GET /api/exercises/:id

---

## Workout Plans

### GET /api/workout-plans

### GET /api/workout-plans/:id

### POST /api/workout-plans

---

## Workout Sessions

### GET /api/workout-sessions?userId=

### GET /api/workout-sessions/:id

### POST /api/workout-sessions

---

## Workout Exercises & Sets

### GET /api/workout-exercises/session/:sessionId

Get all exercises in a session with their sets.

### GET /api/workout-exercises/:id

Get a single workout exercise with all sets.

### POST /api/workout-exercises

Add an exercise to a session.

### POST /api/workout-exercises/:exerciseId/sets

Log a set for an exercise.

---

## AI

### POST /api/ai/chat

**Body:**
```json
{
  "message": "Create a workout for me",
  "userId": "optional-uuid"
}
```

### POST /api/ai/recommendations

**Body:**
```json
{
  "userId": "uuid",
  "context": "{\"fitnessGoals\": [\"STRENGTH\"]}"
}
```

---

## Progress

### GET /api/progress/summary?userId=

### GET /api/progress/history?userId=&days=30

---

## Response Format

All API responses follow a consistent envelope:

**Success:**
```json
{
  "success": true,
  "data": { ... },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

**Error:**
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "errors": ["email must be an email"],
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/api/auth/register"
}
```
