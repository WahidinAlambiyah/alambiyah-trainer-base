// ─── User & Auth ────────────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  name: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  userId: string;
  displayName: string | null;
  avatarUrl: string | null;
  heightCm: number | null;
  weightKg: number | null;
  dateOfBirth: string | null;
  goal: FitnessGoal | null;
  experienceLevel: ExperienceLevel | null;
  createdAt: string;
  updatedAt: string;
}

// ─── Exercises ──────────────────────────────────────────────────────────────

export interface Exercise {
  id: string;
  name: string;
  description: string | null;
  category: ExerciseCategory;
  muscleGroup: MuscleGroup;
  equipment: Equipment;
  instructions: string | null;
  videoUrl: string | null;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

// ─── Workout Plans ──────────────────────────────────────────────────────────

export interface WorkoutPlan {
  id: string;
  userId: string;
  name: string;
  description: string | null;
  difficulty: Difficulty;
  estimatedDurationMinutes: number | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── Workout Sessions ───────────────────────────────────────────────────────

export interface WorkoutSession {
  id: string;
  userId: string;
  workoutPlanId: string | null;
  startedAt: string;
  completedAt: string | null;
  durationMinutes: number | null;
  notes: string | null;
  status: SessionStatus;
  createdAt: string;
  updatedAt: string;
}

// ─── Exercise Logs ──────────────────────────────────────────────────────────

export interface ExerciseLog {
  id: string;
  sessionId: string;
  exerciseId: string;
  sets: number | null;
  reps: number | null;
  weightKg: number | null;
  durationSeconds: number | null;
  distanceMeters: number | null;
  rpe: number | null;
  notes: string | null;
  order: number;
  createdAt: string;
  updatedAt: string;
}

// ─── AI ─────────────────────────────────────────────────────────────────────

export interface ChatMessage {
  id: string;
  userId: string;
  role: "user" | "assistant" | "system";
  content: string;
  metadata: Record<string, unknown> | null;
  createdAt: string;
}

export interface AiRecommendation {
  id: string;
  userId: string;
  type: RecommendationType;
  title: string;
  description: string | null;
  data: Record<string, unknown> | null;
  isRead: boolean;
  createdAt: string;
}

// ─── Enums / Literal Unions ────────────────────────────────────────────────

export type FitnessGoal =
  | "WEIGHT_LOSS"
  | "MUSCLE_GAIN"
  | "ENDURANCE"
  | "FLEXIBILITY"
  | "GENERAL_FITNESS";

export type ExperienceLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export type ExerciseCategory =
  | "STRENGTH"
  | "CARDIO"
  | "FLEXIBILITY"
  | "BALANCE"
  | "HIIT";

export type MuscleGroup =
  | "CHEST"
  | "BACK"
  | "SHOULDERS"
  | "BICEPS"
  | "TRICEPS"
  | "LEGS"
  | "GLUTES"
  | "CORE"
  | "FULL_BODY"
  | "CARDIO_VASCULAR";

export type Equipment =
  | "BODYWEIGHT"
  | "DUMBBELLS"
  | "BARBELL"
  | "KETTLEBELL"
  | "BAND"
  | "CABLE"
  | "MACHINE"
  | "BENCH"
  | "CARDIO"
  | "NONE";

export type Difficulty = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export type SessionStatus = "SCHEDULED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

export type RecommendationType =
  | "WORKOUT_SUGGESTION"
  | "FORM_TIP"
  | "NUTRITION_ADVICE"
  | "PROGRESS_MILESTONE"
  | "RECOVERY_ADVICE";
