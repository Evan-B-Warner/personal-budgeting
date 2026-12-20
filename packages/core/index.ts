import dotenv from 'dotenv';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { fileURLToPath } from 'node:url';

const envPath = fileURLToPath(new URL('.env', import.meta.url));
dotenv.config({ path: envPath });

export const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 5432),
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  ssl: false,
});

export const db = drizzle({ client: pool });

export * from './src/models/categories/index.js';
export * from './src/models/incomes/index.js';
export * from './src/models/transactions/index.js';
export * from './src/models/users/index.js';
