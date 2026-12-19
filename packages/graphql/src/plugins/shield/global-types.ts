import type { SchemaTypes } from '@pothos/core';
import type { ShieldPlugin, ShieldRule } from './plugin.js';

declare global {
  namespace PothosSchemaTypes {
    interface Plugins<Types extends SchemaTypes> {
      shield: ShieldPlugin<Types>;
    }

    interface FieldOptions<Types extends SchemaTypes> {
      shield?: ShieldRule<Types>;
    }
  }
}
