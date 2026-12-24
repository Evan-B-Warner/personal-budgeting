import SchemaBuilder, {
  BasePlugin,
  type PothosOutputFieldConfig,
  type SchemaTypes,
} from '@pothos/core';
import type { GraphQLFieldResolver, GraphQLResolveInfo } from 'graphql';
import { GraphQLError } from 'graphql/error';
import './global-types.js';

export interface ShieldArgs<Types extends SchemaTypes> {
  parent: unknown;
  args: Record<string, any>;
  context: Types['Context'];
  info: GraphQLResolveInfo;
}

export type ShieldRule<Types extends SchemaTypes> = (
  params: ShieldArgs<Types>,
) => boolean | Promise<boolean>;

export class ShieldPlugin<Types extends SchemaTypes> extends BasePlugin<Types> {
  wrapResolve(
    resolver: GraphQLFieldResolver<unknown, Types['Context'], object>,
    fieldConfig: PothosOutputFieldConfig<Types>,
  ): GraphQLFieldResolver<unknown, Types['Context'], object> {
    if (fieldConfig.kind !== 'Query' && fieldConfig.kind !== 'Mutation') {
      return resolver;
    }

    const shield = fieldConfig.pothosOptions.shield;

    if (!shield) {
      return resolver;
    }

    return async (parent, args, context, info) => {
      const authorized = await shield({
        parent,
        args,
        context,
        info,
      });

      if (!authorized) {
        throw new GraphQLError('Unauthorized', {
          extensions: {
            code: 'FORBIDDEN',
          },
        });
      }

      return resolver(parent, args, context, info);
    };
  }
}

const pluginName = 'shield';

SchemaBuilder.registerPlugin(pluginName, ShieldPlugin);

export default pluginName;
