// ─── API ────────────────────────────────────────────────────────────────────

export const API_PREFIX = "/api";
export const API_VERSION = "v1";

// ─── Pagination ─────────────────────────────────────────────────────────────

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// ─── AI ─────────────────────────────────────────────────────────────────────

export const AI_PROVIDERS = ["openai", "anthropic", "google"] as const;

// ─── Rate Limiting ──────────────────────────────────────────────────────────

export const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
export const RATE_LIMIT_MAX_REQUESTS = 100;

// ─── Cache ──────────────────────────────────────────────────────────────────

export const CACHE_TTL_SECONDS = {
  SHORT: 60,
  MEDIUM: 300,
  LONG: 3600,
} as const;
