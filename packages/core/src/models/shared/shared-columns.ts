import { timestamp, uuid } from 'drizzle-orm/pg-core';

export const sharedColumns = {
  id: uuid().primaryKey().defaultRandom(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
};
