// ──────────────────────────────────────────────
// Enum Types
// ──────────────────────────────────────────────

export type UserRole = 'USER' | 'PREMIUM' | 'ADMIN';

export type FitnessGoal =
  | 'WEIGHT_LOSS'
  | 'MUSCLE_GAIN'
  | 'ENDURANCE'
  | 'FLEXIBILITY'
  | 'GENERAL_FITNESS'
  | 'STRENGTH'
  | 'REHABILITATION';

export type DifficultyLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

export type ExerciseCategory =
  | 'STRENGTH'
  | 'CARDIO'
  | 'FLEXIBILITY'
  | 'BALANCE'
  | 'HIIT'
  | 'BODYWEIGHT'
  | 'PLYOMETRICS'
  | 'REHABILITATION';

export type MuscleGroup =
  | 'CHEST'
  | 'BACK'
  | 'SHOULDERS'
  | 'BICEPS'
  | 'TRICEPS'
  | 'LEGS'
  | 'GLUTES'
  | 'CORE'
  | 'FULL_BODY'
  | 'CARDIO'
  | 'FOREARMS'
  | 'CALVES'
  | 'HAMSTRINGS'
  | 'QUADRICEPS'
  | 'TRAPS'
  | 'LATS';

export type EquipmentType =
  | 'BARBELL'
  | 'DUMBBELL'
  | 'KETTBELL'
  | 'CABLE'
  | 'MACHINE'
  | 'BAND'
  | 'BODYWEIGHT'
  | 'MEDICINE_BALL'
  | 'FOAM_ROLLER'
  | 'TRX'
  | 'SLED'
  | 'PLATE'
  | 'OTHER';

export type WorkoutStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export type ChatRole = 'USER' | 'ASSISTANT';

export type RecommendationType =
  | 'WORKOUT_PLAN'
  | 'EXERCISE_VARIATION'
  | 'NUTRITION_TIP'
  | 'RECOVERY_ADVICE'
  | 'GOAL_ADJUSTMENT'
  | 'MOTIVATION'
  | 'FORM_CORRECTION';

// ──────────────────────────────────────────────
// Entity Interfaces
// ──────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  username: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  userId: string;
  displayName: string | null;
  bio: string | null;
  avatarUrl: string | null;
  heightCm: number | null;
  weightKg: number | null;
  dateOfBirth: string | null;
  fitnessGoals: FitnessGoal[];
  experienceLevel: DifficultyLevel | null;
  createdAt: string;
  updatedAt: string;
}

export interface Exercise {
  id: string;
  name: string;
  description: string | null;
  category: ExerciseCategory;
  muscleGroup: MuscleGroup;
  equipment: EquipmentType | null;
  difficulty: DifficultyLevel;
  instructions: string | null;
  videoUrl: string | null;
  imageUrl: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WorkoutPlan {
  id: string;
  userId: string;
  name: string;
  description: string | null;
  difficulty: DifficultyLevel;
  durationWeeks: number;
  sessionsPerWeek: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WorkoutSession {
  id: string;
  userId: string;
  workoutPlanId: string | null;
  name: string;
  notes: string | null;
  startTime: string;
  endTime: string | null;
  durationMinutes: number | null;
  status: WorkoutStatus;
  createdAt: string;
  updatedAt: string;
}

export interface WorkoutExercise {
  id: string;
  sessionId: string;
  exerciseId: string;
  notes: string | null;
  orderIndex: number;
  sets: WorkoutSet[];
  createdAt: string;
  updatedAt: string;
}

export interface WorkoutSet {
  id: string;
  workoutExerciseId: string;
  setNumber: number;
  reps: number | null;
  weightKg: number | null;
  durationSeconds: number | null;
  distanceMeters: number | null;
  rpe: number | null;
  isWarmup: boolean;
  isDropSet: boolean;
  isFailure: boolean;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  role: ChatRole;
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
  content: Record<string, unknown>;
  isApplied: boolean;
  appliedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

// ──────────────────────────────────────────────
// API Contracts
// ──────────────────────────────────────────────

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
}

export interface HealthStatus {
  status: 'ok' | 'degraded' | 'error';
  timestamp: string;
  uptime: number;
  services: {
    database: 'connected' | 'disconnected';
    redis: 'connected' | 'disconnected';
    ai: 'available' | 'unavailable';
  };
}
