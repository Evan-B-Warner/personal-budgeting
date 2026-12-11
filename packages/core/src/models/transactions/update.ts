import { eq } from 'drizzle-orm';
import { db } from '../../../index.js';
import { transactions, type Transaction, type UpdateTransaction } from './table.js';

export const updateTransaction = async (
  id: string,
  updates: UpdateTransaction,
): Promise<Transaction | undefined> => {
  const [transaction] = await db
    .update(transactions)
    .set(updates)
    .where(eq(transactions.id, id))
    .returning();

  return transaction;
};
