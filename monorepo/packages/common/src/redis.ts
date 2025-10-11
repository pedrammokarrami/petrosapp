import Redis from 'ioredis';
import { logger } from './logger';
import { env } from './env';

const redisConfig = {
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  password: env.REDIS_PASSWORD,
  retryDelayOnFailover: 100,
  maxRetriesPerRequest: 3,
  lazyConnect: true,
};

export const redis = new Redis(redisConfig);

redis.on('connect', () => {
  logger.info('Redis connected');
});

redis.on('error', (error) => {
  logger.error({ error }, 'Redis connection error');
});

redis.on('close', () => {
  logger.info('Redis connection closed');
});

export class RedisService {
  private client: Redis;

  constructor() {
    this.client = new Redis(redisConfig);
  }

  async get<T = any>(key: string): Promise<T | null> {
    try {
      const value = await this.client.get(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      logger.error({ error, key }, 'Failed to get value from Redis');
      return null;
    }
  }

  async set(key: string, value: any, ttlSeconds?: number): Promise<boolean> {
    try {
      const serialized = JSON.stringify(value);
      if (ttlSeconds) {
        await this.client.setex(key, ttlSeconds, serialized);
      } else {
        await this.client.set(key, serialized);
      }
      return true;
    } catch (error) {
      logger.error({ error, key }, 'Failed to set value in Redis');
      return false;
    }
  }

  async del(key: string): Promise<boolean> {
    try {
      await this.client.del(key);
      return true;
    } catch (error) {
      logger.error({ error, key }, 'Failed to delete key from Redis');
      return false;
    }
  }

  async exists(key: string): Promise<boolean> {
    try {
      const result = await this.client.exists(key);
      return result === 1;
    } catch (error) {
      logger.error({ error, key }, 'Failed to check key existence in Redis');
      return false;
    }
  }

  async publish(channel: string, message: any): Promise<boolean> {
    try {
      await this.client.publish(channel, JSON.stringify(message));
      return true;
    } catch (error) {
      logger.error({ error, channel }, 'Failed to publish message to Redis');
      return false;
    }
  }

  async subscribe(channel: string, messageHandler: (message: any) => void): Promise<void> {
    try {
      const subscriber = new Redis(redisConfig);
      await subscriber.subscribe(channel);
      
      subscriber.on('message', (receivedChannel, message) => {
        if (receivedChannel === channel) {
          try {
            const parsedMessage = JSON.parse(message);
            messageHandler(parsedMessage);
          } catch (error) {
            logger.error({ error }, 'Failed to parse Redis message');
          }
        }
      });
    } catch (error) {
      logger.error({ error, channel }, 'Failed to subscribe to Redis channel');
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    await this.client.disconnect();
  }
}

// Rate limiting utilities
export class RateLimiter {
  private redis: Redis;

  constructor() {
    this.redis = new Redis(redisConfig);
  }

  async isAllowed(key: string, limit: number, windowSeconds: number): Promise<boolean> {
    try {
      const current = await this.redis.incr(key);
      
      if (current === 1) {
        await this.redis.expire(key, windowSeconds);
      }
      
      return current <= limit;
    } catch (error) {
      logger.error({ error, key }, 'Failed to check rate limit');
      return true; // Fail open
    }
  }

  async getRemaining(key: string, limit: number): Promise<number> {
    try {
      const current = await this.redis.get(key);
      return Math.max(0, limit - (current ? parseInt(current) : 0));
    } catch (error) {
      logger.error({ error, key }, 'Failed to get remaining rate limit');
      return limit; // Fail open
    }
  }
}
