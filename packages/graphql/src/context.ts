import type { createCategoryLoaders } from '@personal-finance/loaders';

export type GraphQLContext = {
  loaders: ReturnType<typeof createCategoryLoaders>;
};
