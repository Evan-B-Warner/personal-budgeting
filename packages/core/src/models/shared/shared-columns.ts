import { timestamp, uuid } from 'drizzle-orm/pg-core';

export const sharedColumns = {
  id: uuid().primaryKey(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
};
