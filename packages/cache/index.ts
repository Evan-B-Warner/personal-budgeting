import { Cache } from './src/cache.js';
import { redis } from './src/client.js';

export const cache = new Cache(redis);
