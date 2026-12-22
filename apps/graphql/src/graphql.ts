import { createYoga, type YogaServerInstance } from 'graphql-yoga';
import { schema } from '@personal-finance/graphql';
import { createLoaders } from '@personal-finance/loaders';
import type { Cache } from '@personal-finance/cache';
import type { GraphQLContext } from '@personal-finance/graphql';
import {
  REFRESH_TOKEN_SECONDS,
  validateAccessToken,
} from '@personal-finance/graphql/src/utils/auth.js';
import { stringifyCookie } from 'cookie';

const refreshTokens = new WeakMap<Request, string>();

export const createGraphQLServer = (cache: Cache): YogaServerInstance<{}, GraphQLContext> => {
  return createYoga({
    schema,
    graphqlEndpoint: '/graphql',
    graphiql: {
      title: 'Personal Finance GraphQL',
    },
    context: async ({ request }) => {
      const token = request.headers.get('Authorization');
      const loaders = createLoaders(cache);
      const session = await validateAccessToken(cache, loaders, token);

      return {
        headers: request.headers,
        cache,
        loaders,
        session,
        setRefreshToken: (token: string) => {
          refreshTokens.set(request, token);
        },
      };
    },
    plugins: [
      {
        onResponse({ request, response }) {
          const refreshToken = refreshTokens.get(request);

          if (refreshToken) {
            response.headers.append(
              'Set-Cookie',
              stringifyCookie({
                name: 'refreshToken',
                value: refreshToken,
                httpOnly: 'true',
                secure: 'true',
                sameSite: 'lax',
                path: '/',
                maxAge: String(REFRESH_TOKEN_SECONDS),
              }),
            );

            refreshTokens.delete(request);
          }
        },
      },
    ],
  });
};
