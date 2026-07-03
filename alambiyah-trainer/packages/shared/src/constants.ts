export const API_PREFIX = 'api';
export const API_PORT = 3001;
export const WEB_PORT = 3000;

export const EXERCISE_CATEGORIES = [
  'strength',
  'cardio',
  'flexibility',
  'balance',
  'hiit',
  'bodyweight',
] as const;

export const MUSCLE_GROUPS = [
  'chest',
  'back',
  'shoulders',
  'biceps',
  'triceps',
  'legs',
  'glutes',
  'core',
  'full_body',
  'cardio',
] as const;

export const DIFFICULTY_LEVELS = ['beginner', 'intermediate', 'advanced'] as const;

export const WORKOUT_SESSION_STATUSES = ['scheduled', 'in_progress', 'completed', 'cancelled'] as const;

export const CHAT_MESSAGE_ROLES = ['user', 'assistant'] as const;

export const RECOMMENDATION_TYPES = [
  'workout_plan',
  'exercise_variation',
  'nutrition_tip',
  'recovery_advice',
  'goal_adjustment',
] as const;

export const FITNESS_GOALS = [
  'weight_loss',
  'muscle_gain',
  'endurance',
  'flexibility',
  'general_fitness',
  'strength',
] as const;

export const PAGINATION_DEFAULTS = {
  page: 1,
  limit: 20,
  maxLimit: 100,
} as const;
