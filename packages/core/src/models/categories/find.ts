import { inArray } from 'drizzle-orm';
import { db } from '../../../index.js';
import { categories, type Category } from './table.js';
import { groupByUser } from '../shared/group-by-user.js';

export const findCategoriesByIds = async (categoryIds: string[]): Promise<Array<Category>> => {
  return await db.select().from(categories).where(inArray(categories.id, categoryIds));
};

export const findCategoriesByUserIds = async (
  userIds: string[],
): Promise<Array<Array<Category>>> => {
  const results = await db.select().from(categories).where(inArray(categories.userId, userIds));

  return groupByUser(userIds, results);
};
