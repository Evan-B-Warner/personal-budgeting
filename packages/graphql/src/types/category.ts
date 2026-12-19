import { builder } from '../builder.js';
import {
  createCategory,
  deleteCategory,
  updateCategory,
  type Amount,
  type Category,
} from '@personal-finance/core';
import { ForbiddenError } from '../utils/errors.js';

const CategoryType = builder.enumType('CategoryType', {
  values: ['SPENDING', 'SAVINGS'] as const,
});

const AmountHistoryItemRef = builder.objectRef<Amount>('AmountHistoryItem');

AmountHistoryItemRef.implement({
  fields: (t) => ({
    amount: t.exposeFloat('amount'),
    date: t.expose('date', { type: 'Date' }),
  }),
});

const CategoryRef = builder.objectRef<Category>('Category');

CategoryRef.implement({
  fields: (t) => ({
    id: t.exposeString('id'),
    createdAt: t.expose('createdAt', {
      type: 'Date',
    }),
    updatedAt: t.expose('updatedAt', {
      type: 'Date',
    }),
    userId: t.exposeString('userId'),
    name: t.exposeString('name'),
    description: t.exposeString('description'),
    type: t.field({ type: CategoryType, resolve: (parent) => parent.type }),
    amount: t.exposeFloat('amount'),
    amountHistory: t.expose('amountHistory', { type: [AmountHistoryItemRef] }),
  }),
});

const CategoryInput = builder.inputType('CategoryInput', {
  fields: (t) => ({
    id: t.string({ required: true }),
  }),
});

builder.queryField('category', (t) =>
  t.field({
    type: CategoryRef,
    nullable: true,
    args: {
      input: t.arg({ type: CategoryInput, required: true }),
    },
    shield: async ({ args, context }) => {
      if (context.session.type === 'public') {
        return false;
      }

      const category = await context.loaders.categories.load(args.id);
      return category.userId === context.session.userId;
    },
    resolve: (_parent, { input }, context) => context.loaders.categories.load(input.id),
  }),
);

builder.queryField('myCategories', (t) =>
  t.field({
    type: [CategoryRef],
    nullable: true,
    args: {},
    shield: ({ context }) => context.session.type !== 'public',
    resolve: (_parent, _, context) => {
      if (context.session.type === 'user') {
        return context.loaders.userCategories.load(context.session.userId);
      }
    },
  }),
);

const CreateCategoryInput = builder.inputType('CreateCategoryInput', {
  fields: (t) => ({
    name: t.string({ required: true }),
    description: t.string({ required: true }),
    type: t.field({ type: CategoryType, required: true }),
    amount: t.float({ required: true }),
  }),
});

builder.mutationField('createCategory', (t) =>
  t.field({
    type: CategoryRef,
    nullable: true,
    args: {
      input: t.arg({ type: CreateCategoryInput, required: true }),
    },
    shield: ({ context }) => context.session.type !== 'public',
    resolve: (_parent, { input }, context) => {
      if (context.session.type === 'public') {
        throw ForbiddenError;
      }

      return createCategory({ ...input, userId: context.session.userId });
    },
  }),
);

const AmountHistoryInput = builder.inputType('AmountHistoryInput', {
  fields: (t) => ({
    amount: t.float({ required: true }),
    date: t.field({ type: 'Date', required: true }),
  }),
});

const UpdateCategoryInput = builder.inputType('UpdateCategoryInput', {
  fields: (t) => ({
    id: t.string({ required: true }),
    name: t.string({ required: false }),
    description: t.string({ required: false }),
    type: t.field({ type: CategoryType, required: false }),
    amount: t.float({ required: false }),
    amountHistory: t.field({ type: [AmountHistoryInput], required: false }),
  }),
});

builder.mutationField('updateCategory', (t) =>
  t.field({
    type: CategoryRef,
    nullable: true,
    args: {
      input: t.arg({ type: UpdateCategoryInput, required: true }),
    },
    shield: async ({ args, context }) => {
      if (context.session.type === 'public') {
        return false;
      }

      const category = await context.loaders.categories.load(args.id);
      return category.userId === context.session.userId;
    },
    resolve: async (_parent, { input }) => {
      const { id, ...updates } = input;

      const categoryUpdates = {
        ...(updates.name ? { name: updates.name } : {}),
        ...(updates.description ? { description: updates.description } : {}),
        ...(updates.type ? { type: updates.type } : {}),
        ...(updates.amount ? { amount: updates.amount } : {}),
        ...(updates.amountHistory ? { amountHistory: updates.amountHistory } : {}),
      };

      return await updateCategory(id, categoryUpdates);
    },
  }),
);

const DeleteCategoryInput = builder.inputType('DeleteCategoryInput', {
  fields: (t) => ({
    id: t.string({ required: true }),
  }),
});

builder.mutationField('deleteCategory', (t) =>
  t.field({
    type: CategoryRef,
    nullable: true,
    args: {
      input: t.arg({ type: DeleteCategoryInput, required: true }),
    },
    shield: async ({ args, context }) => {
      if (context.session.type === 'public') {
        return false;
      }

      const category = await context.loaders.categories.load(args.id);
      return category.userId === context.session.userId;
    },
    resolve: async (_parent, { input }) => {
      return await deleteCategory(input.id);
    },
  }),
);
