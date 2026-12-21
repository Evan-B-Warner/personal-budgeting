import { builder } from '../builder.js';
import {
  createTransaction,
  deleteTransaction,
  updateTransaction,
  type Transaction,
} from '@personal-finance/core';
import { ForbiddenError } from '../utils/errors.js';

const TransactionRef = builder.objectRef<Transaction>('Transaction');

TransactionRef.implement({
  fields: (t) => ({
    id: t.exposeString('id'),
    createdAt: t.expose('createdAt', {
      type: 'Date',
    }),
    updatedAt: t.expose('updatedAt', {
      type: 'Date',
    }),
    userId: t.exposeString('userId'),
    date: t.exposeString('date'),
    amount: t.exposeFloat('amount'),
    description: t.exposeString('description'),
    categoryId: t.exposeString('categoryId'),
    parentTransactionId: t.exposeString('parentTransactionId'),
  }),
});

const TransactionInput = builder.inputType('TransactionInput', {
  fields: (t) => ({
    id: t.string({ required: true }),
  }),
});

builder.queryField('transactions', (t) =>
  t.field({
    type: TransactionRef,
    nullable: true,
    args: {
      input: t.arg({ type: TransactionInput, required: true }),
    },
    shield: async ({ args, context }) => {
      if (context.session.type !== 'user') {
        return false;
      }

      const transaction = await context.loaders.transactions.load(args.id);
      return transaction.userId === context.session.userId;
    },
    resolve: (_parent, { input }, context) => context.loaders.transactions.load(input.id),
  }),
);

builder.queryField('myTransactions', (t) =>
  t.field({
    type: [TransactionRef],
    nullable: true,
    args: {},
    shield: ({ context }) => context.session.type !== 'public',
    resolve: (_parent, _, context) => {
      if (context.session.type === 'user') {
        return context.loaders.userTransactions.load(context.session.userId);
      }
    },
  }),
);

const CreateTransactionInput = builder.inputType('CreateTransactionInput', {
  fields: (t) => ({
    date: t.string({ required: true }),
    amount: t.float({ required: true }),
    description: t.string(),
    categoryId: t.string(),
    parentTransactionId: t.string(),
  }),
});

builder.mutationField('createTransaction', (t) =>
  t.field({
    type: TransactionRef,
    nullable: true,
    args: {
      input: t.arg({ type: CreateTransactionInput, required: true }),
    },
    shield: ({ context }) => context.session.type !== 'public',
    resolve: (_parent, { input }, context) => {
      if (context.session.type !== 'user') {
        throw ForbiddenError;
      }

      return createTransaction({ ...input, userId: context.session.userId });
    },
  }),
);

const UpdateTransactionInput = builder.inputType('UpdateTransactionInput', {
  fields: (t) => ({
    id: t.string({ required: true }),
    date: t.string(),
    amount: t.float({ required: true }),
    description: t.string(),
    categoryId: t.string(),
    parentTransactionId: t.string(),
  }),
});

builder.mutationField('updateTransaction', (t) =>
  t.field({
    type: TransactionRef,
    nullable: true,
    args: {
      input: t.arg({ type: UpdateTransactionInput, required: true }),
    },
    shield: async ({ args, context }) => {
      if (context.session.type !== 'user') {
        return false;
      }

      const transaction = await context.loaders.transactions.load(args.id);
      return transaction.userId === context.session.userId;
    },
    resolve: async (_parent, { input }) => {
      const { id, ...updates } = input;

      const transactionUpdates = {
        ...(updates.date ? { date: updates.date } : {}),
        ...(updates.amount ? { amount: updates.amount } : {}),
        ...(updates.description ? { description: updates.description } : {}),
        ...(updates.categoryId ? { categoryId: updates.categoryId } : {}),
        ...(updates.parentTransactionId
          ? { parentTransactionId: updates.parentTransactionId }
          : {}),
      };

      return await updateTransaction(id, transactionUpdates);
    },
  }),
);

const DeleteTransactionInput = builder.inputType('DeleteTransactionInput', {
  fields: (t) => ({
    id: t.string({ required: true }),
  }),
});

builder.mutationField('deleteTransaction', (t) =>
  t.field({
    type: TransactionRef,
    nullable: true,
    args: {
      input: t.arg({ type: DeleteTransactionInput, required: true }),
    },
    shield: async ({ args, context }) => {
      if (context.session.type !== 'user') {
        return false;
      }

      const transaction = await context.loaders.transactions.load(args.id);
      return transaction.userId === context.session.userId;
    },
    resolve: async (_parent, { input }) => {
      return await deleteTransaction(input.id);
    },
  }),
);
