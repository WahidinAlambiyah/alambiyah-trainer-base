import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private client: Redis | null = null;

  constructor(private configService: ConfigService) {
    const url = this.configService.get<string>('UPSTASH_REDIS_REST_URL');
    const token = this.configService.get<string>('UPSTASH_REDIS_REST_TOKEN');

    if (url && token) {
      this.client = new Redis({
        host: url.replace('https://', '').replace(':6379', ''),
        port: 6379,
        password: token,
        tls: {},
        retryStrategy: (times) => Math.min(times * 50, 2000),
      });

      this.client.on('connect', () => this.logger.log('Connected to Redis'));
      this.client.on('error', (err) => this.logger.error('Redis error', err));
    } else {
      this.logger.warn('Redis credentials not configured. Running without cache.');
    }
  }

  async get<T>(key: string): Promise<T | null> {
    if (!this.client) return null;
    const value = await this.client.get(key);
    return value ? JSON.parse(value) : null;
  }

  async set(key: string, value: unknown, ttlSeconds?: number): Promise<void> {
    if (!this.client) return;
    const serialized = JSON.stringify(value);
    if (ttlSeconds) {
      await this.client.setex(key, ttlSeconds, serialized);
    } else {
      await this.client.set(key, serialized);
    }
  }

  async del(key: string): Promise<void> {
    if (!this.client) return;
    await this.client.del(key);
  }

  isConnected(): boolean {
    return this.client?.status === 'ready';
  }

  onModuleDestroy() {
    if (this.client) {
      this.client.disconnect();
    }
  }
}
