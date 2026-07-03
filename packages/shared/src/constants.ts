export const API_PREFIX = 'api';
export const API_PORT = 3001;
export const WEB_PORT = 3000;

export const USER_ROLES = ['USER', 'PREMIUM', 'ADMIN'] as const;

export const FITNESS_GOALS = [
  'WEIGHT_LOSS',
  'MUSCLE_GAIN',
  'ENDURANCE',
  'FLEXIBILITY',
  'GENERAL_FITNESS',
  'STRENGTH',
  'REHABILITATION',
] as const;

export const DIFFICULTY_LEVELS = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'] as const;

export const EXERCISE_CATEGORIES = [
  'STRENGTH',
  'CARDIO',
  'FLEXIBILITY',
  'BALANCE',
  'HIIT',
  'BODYWEIGHT',
  'PLYOMETRICS',
  'REHABILITATION',
] as const;

export const MUSCLE_GROUPS = [
  'CHEST',
  'BACK',
  'SHOULDERS',
  'BICEPS',
  'TRICEPS',
  'LEGS',
  'GLUTES',
  'CORE',
  'FULL_BODY',
  'CARDIO',
  'FOREARMS',
  'CALVES',
  'HAMSTRINGS',
  'QUADRICEPS',
  'TRAPS',
  'LATS',
] as const;

export const EQUIPMENT_TYPES = [
  'BARBELL',
  'DUMBBELL',
  'KETTBELL',
  'CABLE',
  'MACHINE',
  'BAND',
  'BODYWEIGHT',
  'MEDICINE_BALL',
  'FOAM_ROLLER',
  'TRX',
  'SLED',
  'PLATE',
  'OTHER',
] as const;

export const WORKOUT_STATUSES = [
  'SCHEDULED',
  'IN_PROGRESS',
  'COMPLETED',
  'CANCELLED',
] as const;

export const CHAT_ROLES = ['USER', 'ASSISTANT'] as const;

export const RECOMMENDATION_TYPES = [
  'WORKOUT_PLAN',
  'EXERCISE_VARIATION',
  'NUTRITION_TIP',
  'RECOVERY_ADVICE',
  'GOAL_ADJUSTMENT',
  'MOTIVATION',
  'FORM_CORRECTION',
] as const;

export const PAGINATION_DEFAULTS = {
  page: 1,
  limit: 20,
  maxLimit: 100,
} as const;

export const PASSWORD_MIN_LENGTH = 8;
export const USERNAME_MIN_LENGTH = 3;
export const JWT_ACCESS_EXPIRY = '15m';
export const JWT_REFRESH_EXPIRY = '7d';
