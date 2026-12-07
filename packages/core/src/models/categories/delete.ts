import { eq } from 'drizzle-orm';
import { db } from '../../../index.js';
import { categories, type Category } from './table.js';

export const deleteCategory = async (id: string): Promise<Category | undefined> => {
  const [category] = await db.delete(categories).where(eq(categories.id, id)).returning();

  return category;
};
