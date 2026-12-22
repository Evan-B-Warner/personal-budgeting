import { pgTable, varchar } from 'drizzle-orm/pg-core';
import { sharedColumns, sharedFields } from '../shared/shared-columns.js';
import * as z from 'zod';

export const users = pgTable('users', {
  ...sharedColumns,
  email: varchar().notNull(),
  password: varchar().notNull(),
});

export type User = typeof users.$inferSelect;

export const UserSchema: z.ZodType<User> = z.object({
  ...sharedFields,
  email: z.string(),
  password: z.string(),
});

export type NewUser = typeof users.$inferInsert;
export type UpdateUser = Partial<Omit<NewUser, 'id' | 'createdAt' | 'updatedAt'>>;
