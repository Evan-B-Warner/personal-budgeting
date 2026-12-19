import DataLoader from 'dataloader';
import {
  CategorySchema,
  findCategoriesByIds,
  findCategoriesByUserIds,
  type Category,
} from '@personal-finance/core';
import type { Cache } from '@personal-finance/cache';
import { loadGroupedWithCache, loadWithCache } from './load.js';

export const createCategoryLoaders = (cache: Cache) => {
  return {
    categories: new DataLoader<string, Category>(
      async (ids) => await loadWithCache(ids, cache, findCategoriesByIds, CategorySchema),
    ),
    userCategories: new DataLoader<string, Category[]>(async (userIds) =>
      loadGroupedWithCache(
        userIds,
        cache,
        findCategoriesByUserIds,
        CategorySchema,
        'user-categories',
      ),
    ),
  };
};
