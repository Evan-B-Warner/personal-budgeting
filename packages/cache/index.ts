import { Cache } from './src/cache.js';
import { redis } from './src/client.js';

export type { Cache } from './src/cache.js';
export const cache = new Cache(redis);
