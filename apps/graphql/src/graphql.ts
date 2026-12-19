import { createYoga, type YogaServerInstance } from 'graphql-yoga';
import { schema } from '@personal-finance/graphql';
import { createCategoryLoaders } from '@personal-finance/loaders';
import type { Cache } from '@personal-finance/cache';
import type { GraphQLContext } from '@personal-finance/graphql';
import { validateAccessToken } from '@personal-finance/graphql/src/utils/auth.js';

export const createGraphQLServer = (cache: Cache): YogaServerInstance<{}, GraphQLContext> => {
  return createYoga({
    schema,
    graphqlEndpoint: '/graphql',
    graphiql: {
      title: 'Personal Finance GraphQL',
    },
    context: async ({ request }) => {
      const token = request.headers.get('Authorization');
      const session = await validateAccessToken(token);

      return {
        loaders: createCategoryLoaders(cache),
        session,
      };
    },
  });
};
