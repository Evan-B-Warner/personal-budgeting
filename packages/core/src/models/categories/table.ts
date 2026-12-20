import { pgTable, varchar, uuid, pgEnum, doublePrecision, jsonb } from 'drizzle-orm/pg-core';
import { users } from '../users/table.js';
import { sharedColumns, sharedFields } from '../shared/shared-columns.js';
import * as z from 'zod';

export const categoryTypeEnum = pgEnum('type', ['SPENDING', 'SAVINGS']);

export type Amount = {
  amount: number;
  date: Date;
};

export const categories = pgTable('categories', {
  ...sharedColumns,
  userId: uuid()
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  name: varchar().notNull(),
  description: varchar().notNull(),
  type: categoryTypeEnum('type').notNull(),
  amount: doublePrecision().notNull(),
  amountHistory: jsonb('amountHistory').$type<Array<Amount>>().default([]),
});

export type Category = typeof categories.$inferSelect;

export const CategorySchema: z.ZodType<Category> = z.object({
  ...sharedFields,
  userId: z.string(),
  name: z.string(),
  description: z.string(),
  type: z.enum(['SPENDING', 'SAVINGS']),
  amount: z.number(),
  amountHistory: z
    .array(
      z.object({
        amount: z.number(),
        date: z.coerce.date(),
      }),
    )
    .nullable(),
});

export type NewCategory = typeof categories.$inferInsert;
export type UpdateCategory = Partial<
  Omit<NewCategory, 'id' | 'createdAt' | 'updatedAt' | 'userId'>
>;
