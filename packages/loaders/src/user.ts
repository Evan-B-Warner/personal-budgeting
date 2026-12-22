import DataLoader from 'dataloader';
import { findUsersByIds, UserSchema, type User } from '@personal-finance/core';
import type { Cache } from '@personal-finance/cache';
import { loadWithCache } from './load.js';

export const createUserLoaders = (cache: Cache) => {
  return {
    users: new DataLoader<string, User>(
      async (ids) => await loadWithCache(ids, cache, findUsersByIds, UserSchema),
    ),
  };
};
