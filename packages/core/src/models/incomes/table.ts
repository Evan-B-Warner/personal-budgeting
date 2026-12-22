import { pgTable, varchar, uuid, doublePrecision } from 'drizzle-orm/pg-core';
import { users } from '../users/table.js';
import { sharedColumns, sharedFields } from '../shared/shared-columns.js';
import * as z from 'zod';

export const incomes = pgTable('incomes', {
  ...sharedColumns,
  userId: uuid()
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  amount: doublePrecision().notNull(),
  name: varchar().notNull(),
});

export type Income = typeof incomes.$inferSelect;

export const IncomeSchema: z.ZodType<Income> = z.object({
  ...sharedFields,
  userId: z.string(),
  amount: z.number(),
  name: z.string(),
});

export type NewIncome = typeof incomes.$inferInsert;
export type UpdateIncome = Partial<Omit<NewIncome, 'id' | 'createdAt' | 'updatedAt'>>;
