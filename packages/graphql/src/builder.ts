import SchemaBuilder from '@pothos/core';
import type { GraphQLContext } from './context.js';
import ShieldPlugin from './plugins/shield/plugin.js';

export const builder = new SchemaBuilder<{
  Context: GraphQLContext;
  Scalars: {
    Date: {
      Input: Date;
      Output: Date;
    };
  };
}>({
  plugins: [ShieldPlugin],
});

builder.scalarType('Date', {
  serialize: (date) => date.toISOString(),
  parseValue: (value) => new Date(value as string),
  parseLiteral: (ast) => (ast.kind === 'StringValue' ? new Date(ast.value) : null),
});
