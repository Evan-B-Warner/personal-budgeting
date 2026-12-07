import { pgTable, varchar, uuid, pgEnum, doublePrecision, jsonb } from 'drizzle-orm/pg-core';
import { users } from '../users/table.js';
import { sharedColumns } from '../shared/shared-columns.js';

export const categoryTypeEnum = pgEnum('type', ['SPENDING', 'SAVINGS']);

export type Amount = {
  amount: number;
  date: Date;
};

export const categories = pgTable('categories', {
  ...sharedColumns,
  userId: uuid().references(() => users.id, { onDelete: 'cascade' }),
  name: varchar().notNull(),
  description: varchar().notNull(),
  type: categoryTypeEnum('type').notNull(),
  amount: doublePrecision().notNull(),
  amountHistory: jsonb('amountHistory').$type<Array<Amount>>().default([]),
});

export type Category = typeof categories.$inferSelect;
export type NewCategory = typeof categories.$inferInsert;
export type UpdateCategory = Partial<Omit<NewCategory, 'id' | 'createdAt' | 'updatedAt'>>;
