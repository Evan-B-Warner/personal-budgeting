import { eq } from 'drizzle-orm';
import { db } from '../../../index.js';
import { categories, type Category, type UpdateCategory } from './table.js';

export const updateCategory = async (
  id: string,
  updates: UpdateCategory,
): Promise<Category | undefined> => {
  const [category] = await db
    .update(categories)
    .set(updates)
    .where(eq(categories.id, id))
    .returning();

  return category;
};
