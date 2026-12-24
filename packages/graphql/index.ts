import dotenv from 'dotenv';
export { schema } from './src/schema.js';
export type { GraphQLContext } from './src/context.js';
export { REFRESH_TOKEN_SECONDS, validateAccessToken } from './src/utils/auth.js';

import { fileURLToPath } from 'node:url';

const envPath = fileURLToPath(new URL('.env', import.meta.url));
dotenv.config({ path: envPath });
