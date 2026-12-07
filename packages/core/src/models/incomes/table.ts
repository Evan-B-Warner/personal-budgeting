import { pgTable, varchar, uuid, doublePrecision } from 'drizzle-orm/pg-core';
import { users } from '../users/table.js';
import { sharedColumns } from '../shared/shared-columns.js';

export const incomes = pgTable('incomes', {
  ...sharedColumns,
  userId: uuid().references(() => users.id, { onDelete: 'cascade' }),
  amount: doublePrecision().notNull(),
  name: varchar().notNull(),
});

export type Income = typeof incomes.$inferSelect;
export type NewIncome = typeof incomes.$inferInsert;
export type UpdateIncome = Partial<Omit<NewIncome, 'id' | 'createdAt' | 'updatedAt'>>;
