import { inArray } from 'drizzle-orm';
import { db } from '../../../index.js';
import { categories, type Category } from './table.js';

export const findCategoriesByIds = async (categoryIds: string[]): Promise<Array<Category>> => {
  return await db.select().from(categories).where(inArray(categories.id, categoryIds));
};

export const findCategoriesByUserIds = async (
  userIds: string[],
): Promise<Array<Array<Category>>> => {
  const results = await db.select().from(categories).where(inArray(categories.userId, userIds));

  const categoriesByUserId = new Map<string, Category[]>();
  for (const category of results) {
    const existing = categoriesByUserId.get(category.userId) ?? [];
    existing.push(category);
    categoriesByUserId.set(category.userId, existing);
  }

  return userIds.map((userId) => categoriesByUserId.get(userId) ?? []);
};
