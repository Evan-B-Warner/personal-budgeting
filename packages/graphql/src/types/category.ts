import { builder } from '../builder.js';
import type { Category } from '@personal-finance/core';

export const CategoryRef = builder.objectRef<Category>('Category');

CategoryRef.implement({
  fields: (t) => ({
    id: t.exposeID('id'),
    name: t.exposeString('name'),
    type: t.exposeString('type'),
  }),
});

builder.queryField('category', (t) =>
  t.field({
    type: CategoryRef,
    nullable: true,
    args: {
      id: t.arg.id({ required: true }),
    },
    resolve: (_parent, { id }, context) => context.loaders.categories.load(String(id)),
  }),
);
