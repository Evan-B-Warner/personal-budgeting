import { createClient } from 'redis';

export const redis = createClient({
  url: process.env.REDIS_URL ?? 'redis://localhost:6379',
});

redis.on('error', (error) => {
  console.error('Redis error:', error);
});

redis.on('connect', () => {
  console.info('Redis connecting...');
});

redis.on('ready', () => {
  console.info('Redis ready');
});

redis.on('reconnecting', () => {
  console.warn('Redis reconnecting...');
});

export const connectRedis = async (): Promise<void> => {
  if (!redis.isOpen) {
    await redis.connect();
  }
};

export const disconnectRedis = async (): Promise<void> => {
  if (redis.isOpen) {
    await redis.close();
  }
};

await connectRedis();
