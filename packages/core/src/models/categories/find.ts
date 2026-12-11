import { inArray } from 'drizzle-orm';
import { db } from '../../../index.js';
import { categories, type Category } from './table.js';

export const findCategoriesByIds = async (categoryIds: string[]): Promise<Array<Category>> => {
  return await db.select().from(categories).where(inArray(categories.id, categoryIds));
};
