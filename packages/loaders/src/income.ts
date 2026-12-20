import DataLoader from 'dataloader';
import { type Income, findIncomesByIds, IncomeSchema } from '@personal-finance/core';
import type { Cache } from '@personal-finance/cache';
import { loadWithCache } from './load.js';

export const createIncomeLoaders = (cache: Cache) => {
  return {
    users: new DataLoader<string, Income>(
      async (ids) => await loadWithCache(ids, cache, findIncomesByIds, IncomeSchema),
    ),
  };
};
