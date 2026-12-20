import { GraphQLError } from 'graphql/error';

export const ForbiddenError = new GraphQLError('Forbidden', {
  extensions: {
    code: 'FORBIDDEN',
  },
});
