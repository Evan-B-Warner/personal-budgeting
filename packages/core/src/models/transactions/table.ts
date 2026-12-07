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

export const transactions = pgTable('transactions', {
  id: uuid().primaryKey(),
  userId: uuid().references(() => users.id, { onDelete: 'cascade' }),
  date: date().notNull(),
  amount: doublePrecision().notNull(),
  description: varchar(),
  categoryId: uuid().references(() => categories.id, { onDelete: 'set null' }),
  parentTransactionId: uuid().references((): AnyPgColumn => transactions.id, {
    onDelete: 'cascade',
  }),
});

export type Transaction = typeof transactions.$inferSelect;
export type NewTransaction = typeof transactions.$inferInsert;
export type UpdateTransaction = Partial<Omit<NewTransaction, 'id' | 'createdAt' | 'updatedAt'>>;
