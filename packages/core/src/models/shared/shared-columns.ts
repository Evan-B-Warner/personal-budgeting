import { timestamp, uuid } from 'drizzle-orm/pg-core';
import z from 'zod';

export const sharedColumns = {
  id: uuid().primaryKey().defaultRandom(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
};

export const sharedFields = {
  id: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
};
