import { eq } from 'drizzle-orm';
import { db } from '../../../index.js';
import { incomes, type Income } from './table.js';

export const deleteIncome = async (id: string): Promise<Income | undefined> => {
  const [income] = await db.delete(incomes).where(eq(incomes.id, id)).returning();

  return income;
};
