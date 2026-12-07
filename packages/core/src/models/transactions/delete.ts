import { eq } from 'drizzle-orm';
import { db } from '../../../index.js';
import { transactions, type Transaction } from './table.js';

export const deleteTransaction = async (id: string): Promise<Transaction | undefined> => {
  const [transaction] = await db.delete(transactions).where(eq(transactions.id, id)).returning();

  return transaction;
};
