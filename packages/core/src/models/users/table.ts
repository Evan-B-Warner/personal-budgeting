import { pgTable, varchar } from 'drizzle-orm/pg-core';
import { sharedColumns } from '../shared/shared-columns.js';

export const users = pgTable('users', {
  ...sharedColumns,
  email: varchar().notNull(),
  password: varchar().notNull(),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type UpdateUser = Partial<Omit<NewUser, 'id' | 'createdAt' | 'updatedAt'>>;
