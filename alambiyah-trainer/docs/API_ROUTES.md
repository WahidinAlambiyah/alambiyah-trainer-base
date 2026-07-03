# API Routes — Alambiyah Trainer

Base URL: `http://localhost:3001/api`

## Health

| Method | Path       | Description        |
|--------|------------|--------------------|
| GET    | `/health`  | API health status  |

## Auth

| Method | Path              | Description              |
|--------|-------------------|--------------------------|
| POST   | `/auth/register`  | Register a new user      |
| POST   | `/auth/login`     | Authenticate user        |
| POST   | `/auth/refresh`   | Refresh access token     |

## Users

| Method | Path        | Description          |
|--------|-------------|----------------------|
| GET    | `/users`    | Get all users        |
| GET    | `/users/:id`| Get user by ID       |

## Profiles

| Method | Path             | Description           |
|--------|------------------|-----------------------|
| GET    | `/profiles/:userId`| Get user profile     |
| PUT    | `/profiles/:userId`| Update user profile  |

## Exercises

| Method | Path             | Description              |
|--------|------------------|--------------------------|
| GET    | `/exercises`     | Get all exercises        |
| GET    | `/exercises/:id` | Get exercise by ID       |
| POST   | `/exercises`     | Create a new exercise    |

## Workout Plans

| Method | Path                  | Description               |
|--------|-----------------------|---------------------------|
| GET    | `/workout-plans`      | Get all workout plans     |
| GET    | `/workout-plans/:id`  | Get workout plan by ID    |
| POST   | `/workout-plans`      | Create a new workout plan |

## Workout Sessions

| Method | Path                      | Description                |
|--------|---------------------------|----------------------------|
| GET    | `/workout-sessions`       | Get all workout sessions   |
| GET    | `/workout-sessions/:id`   | Get workout session by ID  |
| POST   | `/workout-sessions`       | Create a new workout session|

## Exercise Logs

| Method | Path                  | Description               |
|--------|-----------------------|---------------------------|
| GET    | `/exercise-logs`      | Get all exercise logs     |
| GET    | `/exercise-logs/:id`  | Get exercise log by ID    |
| POST   | `/exercise-logs`      | Create a new exercise log |

## AI

| Method | Path                    | Description                    |
|--------|-------------------------|--------------------------------|
| POST   | `/ai/chat`              | Send a chat message to AI      |
| GET    | `/ai/recommendations`   | Get AI recommendations         |

## Progress

| Method | Path                        | Description                     |
|--------|-----------------------------|---------------------------------|
| GET    | `/progress/summary`         | Get overall progress summary    |
| GET    | `/progress/:userId`         | Get user-specific progress      |

## Swagger Docs

| Path         | Description        |
|--------------|--------------------|
| `/api/docs`  | Swagger UI explorer|
