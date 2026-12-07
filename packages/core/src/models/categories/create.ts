import { db } from '../../../index.js';
import { categories, type Category, type NewCategory } from './table.js';

export const createCategory = async (input: NewCategory): Promise<Category | undefined> => {
  const [category] = await db.insert(categories).values(input).returning();

  return category;
};
