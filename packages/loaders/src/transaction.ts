import DataLoader from 'dataloader';
import {
  type Transaction,
  findTransactionsByIds,
  findTransactionsByUserIds,
  TransactionSchema,
} from '@personal-finance/core';
import type { Cache } from '@personal-finance/cache';
import { loadGroupedWithCache, loadWithCache } from './load.js';

export const createTransactionLoaders = (cache: Cache) => {
  return {
    transactions: new DataLoader<string, Transaction>(
      async (ids) => await loadWithCache(ids, cache, findTransactionsByIds, TransactionSchema),
    ),
    userTransactions: new DataLoader<string, Transaction[]>(async (userIds) =>
      loadGroupedWithCache(
        userIds,
        cache,
        findTransactionsByUserIds,
        TransactionSchema,
        'user-transactions',
      ),
    ),
  };
};
