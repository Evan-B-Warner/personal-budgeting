import {
  pgTable,
  varchar,
  uuid,
  date,
  doublePrecision,
  type AnyPgColumn,
} from 'drizzle-orm/pg-core';
import { users } from '../users/table.js';
import { categories } from '../categories/table.js';
import { sharedColumns, sharedFields } from '../shared/shared-columns.js';
import * as z from 'zod';

export const transactions = pgTable('transactions', {
  ...sharedColumns,
  userId: uuid()
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  date: date().notNull(),
  amount: doublePrecision().notNull(),
  description: varchar(),
  categoryId: uuid().references(() => categories.id, { onDelete: 'set null' }),
  parentTransactionId: uuid().references((): AnyPgColumn => transactions.id, {
    onDelete: 'cascade',
  }),
});

export type Transaction = typeof transactions.$inferSelect;

export const TransactionSchema: z.ZodType<Transaction> = z.object({
  ...sharedFields,
  userId: z.string(),
  date: z.iso.date(),
  amount: z.number(),
  description: z.string().nullable(),
  categoryId: z.string(),
  parentTransactionId: z.string().nullable(),
});

export type NewTransaction = typeof transactions.$inferInsert;
export type UpdateTransaction = Partial<Omit<NewTransaction, 'id' | 'createdAt' | 'updatedAt'>>;
