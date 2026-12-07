import { db } from '../../../index.js';
import { transactions, type NewTransaction, type Transaction } from './table.js';

export const createTransaction = async (
  input: NewTransaction,
): Promise<Transaction | undefined> => {
  const [transaction] = await db.insert(transactions).values(input).returning();

  return transaction;
};
