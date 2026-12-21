import { inArray } from 'drizzle-orm';
import { db, type Income } from '../../../index.js';
import { incomes } from './table.js';
import { groupByUser } from '../shared/group-by-user.js';

export const findIncomesByIds = async (incomeIds: string[]): Promise<Array<Income>> => {
  return await db.select().from(incomes).where(inArray(incomes.id, incomeIds));
};

export const findIncomesByUserIds = async (userIds: string[]): Promise<Array<Array<Income>>> => {
  const results = await db.select().from(incomes).where(inArray(incomes.userId, userIds));

  return groupByUser(userIds, results);
};
