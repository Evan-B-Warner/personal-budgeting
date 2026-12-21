import { inArray } from 'drizzle-orm';
import { db } from '../../../index.js';
import { transactions, type Transaction } from './table.js';
import { groupByUser } from '../shared/group-by-user.js';

export const findTransactionsByIds = async (
  transactionIds: string[],
): Promise<Array<Transaction>> => {
  return await db.select().from(transactions).where(inArray(transactions.id, transactionIds));
};

export const findTransactionsByUserIds = async (
  userIds: string[],
): Promise<Array<Array<Transaction>>> => {
  const results = await db.select().from(transactions).where(inArray(transactions.userId, userIds));

  return groupByUser(userIds, results);
};
