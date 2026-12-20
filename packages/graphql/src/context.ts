import type { createCategoryLoaders } from '@personal-finance/loaders';
import type { Session } from './utils/auth.js';
import type { Cache } from '@personal-finance/cache';

export type GraphQLContext = {
  headers: Headers;
  cache: Cache;
  loaders: ReturnType<typeof createCategoryLoaders>;
  session: Session;
  setRefreshToken: (token: string) => void;
};
