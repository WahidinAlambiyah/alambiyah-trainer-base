import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

export interface CacheOptions {
  ttl?: number;
  prefix?: string;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
  total: number;
}

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private client: Redis | null = null;
  private enabled = false;

  private readonly CACHE_PREFIX = 'alambiyah:cache:';
  private readonly SESSION_PREFIX = 'alambiyah:session:';
  private readonly RATE_LIMIT_PREFIX = 'alambiyah:ratelimit:';
  private readonly AI_MEMORY_PREFIX = 'alambiyah:ai:memory:';

  constructor(private configService: ConfigService) {}

  async onModuleInit() {
    const url = this.configService.get<string>('UPSTASH_REDIS_REST_URL');
    const token = this.configService.get<string>('UPSTASH_REDIS_REST_TOKEN');

    if (url && token) {
      try {
        this.client = new Redis({
          host: url.replace('https://', '').replace(':6379', ''),
          port: 6379,
          password: token,
          tls: {},
          retryStrategy: (times) => Math.min(times * 50, 2000),
          maxRetriesPerRequest: 3,
          lazyConnect: true,
        });

        await this.client.connect();
        this.enabled = true;
        this.logger.log('Connected to Redis (Upstash)');
      } catch (error) {
        this.logger.error('Failed to connect to Redis', error);
        this.enabled = false;
      }
    } else {
      this.logger.warn('Redis credentials not configured. Running without cache.');
    }
  }

  // ──────────────────────────────────────────────
  // Cache
  // ──────────────────────────────────────────────

  async cacheGet<T>(key: string, options?: CacheOptions): Promise<T | null> {
    if (!this.enabled) return null;
    const fullKey = `${options?.prefix || this.CACHE_PREFIX}${key}`;
    const value = await this.client!.get(fullKey);
    return value ? JSON.parse(value) : null;
  }

  async cacheSet(
    key: string,
    value: unknown,
    options?: CacheOptions,
  ): Promise<void> {
    if (!this.enabled) return;
    const fullKey = `${options?.prefix || this.CACHE_PREFIX}${key}`;
    const serialized = JSON.stringify(value);
    const ttl = options?.ttl || 300; // default 5 minutes

    await this.client!.setex(fullKey, ttl, serialized);
  }

  async cacheDel(key: string, prefix?: string): Promise<void> {
    if (!this.enabled) return;
    const fullKey = `${prefix || this.CACHE_PREFIX}${key}`;
    await this.client!.del(fullKey);
  }

  async cacheFlush(pattern?: string): Promise<void> {
    if (!this.enabled) return;
    const searchPattern = `${this.CACHE_PREFIX}${pattern || '*'}`;
    const keys = await this.client!.keys(searchPattern);
    if (keys.length > 0) {
      await this.client!.del(...keys);
    }
  }

  // ──────────────────────────────────────────────
  // Rate Limiting
  // ──────────────────────────────────────────────

  async rateLimit(
    identifier: string,
    maxRequests: number,
    windowSeconds: number,
  ): Promise<RateLimitResult> {
    if (!this.enabled) {
      return { allowed: true, remaining: maxRequests, resetAt: Date.now(), total: maxRequests };
    }

    const key = `${this.RATE_LIMIT_PREFIX}${identifier}`;
    const now = Date.now();
    const window = now + windowSeconds * 1000;

    const current = await this.client!.get(key);
    const count = current ? parseInt(current, 10) : 0;

    if (count >= maxRequests) {
      const ttl = await this.client!.ttl(key);
      return {
        allowed: false,
        remaining: 0,
        resetAt: now + ttl * 1000,
        total: maxRequests,
      };
    }

    await this.client!.multi()
      .incr(key)
      .expire(key, windowSeconds)
      .exec();

    return {
      allowed: true,
      remaining: maxRequests - (count + 1),
      resetAt: window,
      total: maxRequests,
    };
  }

  // ──────────────────────────────────────────────
  // Session Cache
  // ──────────────────────────────────────────────

  async sessionGet<T>(sessionId: string): Promise<T | null> {
    return this.cacheGet<T>(sessionId, { prefix: this.SESSION_PREFIX });
  }

  async sessionSet(sessionId: string, data: unknown, ttl = 3600): Promise<void> {
    await this.cacheSet(sessionId, data, { prefix: this.SESSION_PREFIX, ttl });
  }

  async sessionDel(sessionId: string): Promise<void> {
    await this.cacheDel(sessionId, this.SESSION_PREFIX);
  }

  // ──────────────────────────────────────────────
  // AI Memory / Temporary Context
  // ──────────────────────────────────────────────

  async aiMemoryGet(userId: string, key: string): Promise<unknown | null> {
    return this.cacheGet(`${userId}:${key}`, { prefix: this.AI_MEMORY_PREFIX });
  }

  async aiMemorySet(
    userId: string,
    key: string,
    value: unknown,
    ttl = 1800,
  ): Promise<void> {
    await this.cacheSet(`${userId}:${key}`, value, {
      prefix: this.AI_MEMORY_PREFIX,
      ttl,
    });
  }

  async aiMemoryClear(userId: string): Promise<void> {
    const pattern = `${userId}:*`;
    const fullPattern = `${this.AI_MEMORY_PREFIX}${pattern}`;
    if (this.enabled) {
      const keys = await this.client!.keys(fullPattern);
      if (keys.length > 0) {
        await this.client!.del(...keys);
      }
    }
  }

  // ──────────────────────────────────────────────
  // Utility
  // ──────────────────────────────────────────────

  isConnected(): boolean {
    return this.enabled && this.client?.status === 'ready';
  }

  async ping(): Promise<boolean> {
    if (!this.enabled) return false;
    try {
      const result = await this.client!.ping();
      return result === 'PONG';
    } catch {
      return false;
    }
  }

  async onModuleDestroy() {
    if (this.client) {
      await this.client.quit();
      this.logger.log('Redis connection closed');
    }
  }
}
