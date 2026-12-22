import DataLoader from 'dataloader';
import {
  type Income,
  findIncomesByIds,
  findIncomesByUserIds,
  IncomeSchema,
} from '@personal-finance/core';
import type { Cache } from '@personal-finance/cache';
import { loadGroupedWithCache, loadWithCache } from './load.js';

export const createIncomeLoaders = (cache: Cache) => {
  return {
    incomes: new DataLoader<string, Income>(
      async (ids) => await loadWithCache(ids, cache, findIncomesByIds, IncomeSchema),
    ),
    userIncomes: new DataLoader<string, Income[]>(async (userIds) =>
      loadGroupedWithCache(userIds, cache, findIncomesByUserIds, IncomeSchema, 'user-incomes'),
    ),
  };
};
