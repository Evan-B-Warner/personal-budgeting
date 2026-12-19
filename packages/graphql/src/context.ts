import type { createCategoryLoaders } from '@personal-finance/loaders';
import type { Session } from './utils/auth.js';

export type GraphQLContext = {
  loaders: ReturnType<typeof createCategoryLoaders>;
  session: Session;
};
