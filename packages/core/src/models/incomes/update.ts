import { eq } from 'drizzle-orm';
import { db } from '../../../index.js';
import { incomes, type Income, type UpdateIncome } from './table.js';

export const updateIncome = async (
  id: string,
  updates: UpdateIncome,
): Promise<Income | undefined> => {
  const [income] = await db.update(incomes).set(updates).where(eq(incomes.id, id)).returning();

  return income;
};
