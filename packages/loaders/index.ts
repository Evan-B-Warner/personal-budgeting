import type { Cache } from '@personal-finance/cache';
import { createCategoryLoaders } from './src/categories.js';
import { createIncomeLoaders } from './src/income.js';
import { createTransactionLoaders } from './src/transaction.js';
import { createUserLoaders } from './src/user.js';

export const createLoaders = (cache: Cache) => ({
  ...createCategoryLoaders(cache),
  ...createIncomeLoaders(cache),
  ...createTransactionLoaders(cache),
  ...createUserLoaders(cache),
});
