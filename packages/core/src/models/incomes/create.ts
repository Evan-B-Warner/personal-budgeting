import { db } from '../../../index.js';
import { incomes, type Income, type NewIncome } from './table.js';

export const createIncome = async (input: NewIncome): Promise<Income | undefined> => {
  const [income] = await db.insert(incomes).values(input).returning();

  return income;
};
