import DataLoader from 'dataloader';
import { type Transaction, findTransactionsByIds, TransactionSchema } from '@personal-finance/core';
import type { Cache } from '@personal-finance/cache';
import { loadWithCache } from './load.js';

export const createTransactionLoaders = (cache: Cache) => {
  return {
    users: new DataLoader<string, Transaction>(
      async (ids) => await loadWithCache(ids, cache, findTransactionsByIds, TransactionSchema),
    ),
  };
};
