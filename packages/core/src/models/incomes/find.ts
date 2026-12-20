import { inArray } from 'drizzle-orm';
import { db, type Income } from '../../../index.js';
import { incomes } from './table.js';

export const findIncomesByIds = async (incomeIds: string[]): Promise<Array<Income>> => {
  return await db.select().from(incomes).where(inArray(incomes.id, incomeIds));
};
