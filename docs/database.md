# Database Schema

## Entity Relationship Diagram (Text)

```
User (1) ──── (0..1) UserProfile
User (1) ──── (0..n) RefreshToken
User (1) ──── (0..n) WorkoutPlan
User (1) ──── (0..n) WorkoutSession
User (1) ──── (0..n) ChatMessage
User (1) ──── (0..n) AiRecommendation

WorkoutPlan (1) ──── (0..n) WorkoutSession
WorkoutSession (1) ──── (0..n) WorkoutExercise
WorkoutExercise (1) ──── (0..n) WorkoutSet
Exercise (1) ──── (0..n) WorkoutExercise
```

## Enums

| Enum | Values |
|------|--------|
| `UserRole` | USER, PREMIUM, ADMIN |
| `FitnessGoal` | WEIGHT_LOSS, MUSCLE_GAIN, ENDURANCE, FLEXIBILITY, GENERAL_FITNESS, STRENGTH, REHABILITATION |
| `DifficultyLevel` | BEGINNER, INTERMEDIATE, ADVANCED |
| `ExerciseCategory` | STRENGTH, CARDIO, FLEXIBILITY, BALANCE, HIIT, BODYWEIGHT, PLYOMETRICS, REHABILITATION |
| `MuscleGroup` | CHEST, BACK, SHOULDERS, BICEPS, TRICEPS, LEGS, GLUTES, CORE, FULL_BODY, CARDIO, FOREARMS, CALVES, HAMSTRINGS, QUADRICEPS, TRAPS, LATS |
| `EquipmentType` | BARBELL, DUMBBELL, KETTBELL, CABLE, MACHINE, BAND, BODYWEIGHT, MEDICINE_BALL, FOAM_ROLLER, TRX, SLED, PLATE, OTHER |
| `WorkoutStatus` | SCHEDULED, IN_PROGRESS, COMPLETED, CANCELLED |
| `ChatRole` | USER, ASSISTANT |
| `RecommendationType` | WORKOUT_PLAN, EXERCISE_VARIATION, NUTRITION_TIP, RECOVERY_ADVICE, GOAL_ADJUSTMENT, MOTIVATION, FORM_CORRECTION |

## Models

### User
Core user account. Passwords are stored as bcrypt hashes (`passwordHash`). Supports role-based access.

### UserProfile
Extended profile with fitness goals (enum array), experience level, and physical metrics. One-to-one with User.

### RefreshToken
Stores JWT refresh tokens for session management. Supports revocation (`revokedAt`).

### Exercise
The exercise library. Each exercise has a category, muscle group, equipment type, and difficulty level.

### WorkoutPlan
User-created workout templates with difficulty, duration, and weekly frequency.

### WorkoutSession
Individual workout sessions. Linked to a plan (optional) and tracks status through its lifecycle.

### WorkoutExercise
An exercise performed during a session. Contains ordering and notes. Links Session → Set.

### WorkoutSet
Individual set within an exercise. Tracks weight, reps, RPE, warmup/drop set/failure flags. This is the lowest granularity tracking unit.

### ChatMessage
AI trainer conversation history. Supports JSON metadata for future context preservation.

### AiRecommendation
AI-generated recommendations. Supports a type system for different kinds of recommendations and an `isApplied` flag for tracking adoption.

## Key Decisions

1. **UUID primary keys** — Portable across databases, no sequential ID exposure
2. **String enums** — Prisma native enums for type safety and database-level validation
3. **Cascade deletes** — User deletion cascades to all related data
4. **Indexed foreign keys** — `@@index` on frequently queried relations (sessionId, userId, workoutExerciseId)
5. **`passwordHash`** — Named explicitly to distinguish from plaintext
