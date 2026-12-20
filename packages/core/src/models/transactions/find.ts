import { inArray } from 'drizzle-orm';
import { db } from '../../../index.js';
import { transactions, type Transaction } from './table.js';

export const findTransactionsByIds = async (
  transactionIds: string[],
): Promise<Array<Transaction>> => {
  return await db.select().from(transactions).where(inArray(transactions.id, transactionIds));
};
