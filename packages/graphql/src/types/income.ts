import { createIncome, deleteIncome, updateIncome, type Income } from '@personal-finance/core';
import { builder } from '../builder.js';
import { ForbiddenError } from '../utils/errors.js';

const IncomeRef = builder.objectRef<Income>('Income');

IncomeRef.implement({
  fields: (t) => ({
    id: t.exposeString('id'),
    createdAt: t.expose('createdAt', {
      type: 'Date',
    }),
    updatedAt: t.expose('updatedAt', {
      type: 'Date',
    }),
    name: t.exposeString('name'),
    amount: t.exposeFloat('amount'),
  }),
});

const IncomeInput = builder.inputType('IncomeInput', {
  fields: (t) => ({
    id: t.string({ required: true }),
  }),
});

builder.queryField('income', (t) =>
  t.field({
    type: IncomeRef,
    nullable: true,
    args: {
      input: t.arg({ type: IncomeInput, required: true }),
    },
    shield: async ({ args, context }) => {
      if (context.session.type !== 'user') {
        return false;
      }

      const income = await context.loaders.incomes.load(args.id);
      return income.userId === context.session.userId;
    },
    resolve: (_parent, { input }, context) => context.loaders.incomes.load(input.id),
  }),
);

builder.queryField('myIncomes', (t) =>
  t.field({
    type: [IncomeRef],
    nullable: true,
    args: {},
    shield: ({ context }) => context.session.type !== 'public',
    resolve: (_parent, _, context) => {
      if (context.session.type === 'user') {
        return context.loaders.userIncomes.load(context.session.userId);
      }
    },
  }),
);

const CreateIncomeInput = builder.inputType('CreateIncomeInput', {
  fields: (t) => ({
    name: t.string({ required: true }),
    amount: t.float({ required: true }),
  }),
});

builder.mutationField('createIncome', (t) =>
  t.field({
    type: IncomeRef,
    nullable: true,
    args: {
      input: t.arg({ type: CreateIncomeInput, required: true }),
    },
    shield: ({ context }) => context.session.type !== 'public',
    resolve: (_parent, { input }, context) => {
      if (context.session.type !== 'user') {
        throw ForbiddenError;
      }

      return createIncome({ ...input, userId: context.session.userId });
    },
  }),
);

const UpdateIncomeInput = builder.inputType('UpdateIncomeInput', {
  fields: (t) => ({
    id: t.string({ required: true }),
    name: t.string({ required: false }),
    amount: t.float({ required: false }),
  }),
});

builder.mutationField('updateIncome', (t) =>
  t.field({
    type: IncomeRef,
    nullable: true,
    args: {
      input: t.arg({ type: UpdateIncomeInput, required: true }),
    },
    shield: async ({ args, context }) => {
      if (context.session.type !== 'user') {
        return false;
      }

      const income = await context.loaders.incomes.load(args.id);
      return income.userId === context.session.userId;
    },
    resolve: async (_parent, { input }) => {
      const { id, ...updates } = input;

      const incomeUpdates = {
        ...(updates.name ? { name: updates.name } : {}),
        ...(updates.amount ? { amount: updates.amount } : {}),
      };

      return await updateIncome(id, incomeUpdates);
    },
  }),
);

const DeleteIncomeInput = builder.inputType('DeleteIncomeInput', {
  fields: (t) => ({
    id: t.string({ required: true }),
  }),
});

builder.mutationField('deleteIncome', (t) =>
  t.field({
    type: IncomeRef,
    nullable: true,
    args: {
      input: t.arg({ type: DeleteIncomeInput, required: true }),
    },
    shield: async ({ args, context }) => {
      if (context.session.type !== 'user') {
        return false;
      }

      const income = await context.loaders.incomes.load(args.id);
      return income.userId === context.session.userId;
    },
    resolve: async (_parent, { input }) => {
      return await deleteIncome(input.id);
    },
  }),
);
