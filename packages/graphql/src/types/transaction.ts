import { builder } from '../builder.js';
import {
  createTransaction,
  deleteTransaction,
  updateTransaction,
  type Transaction,
} from '@personal-finance/core';
import { ForbiddenError } from '../utils/errors.js';
import { UserType } from './user.js';
import { CategoryType } from './category.js';

const TransactionType = builder.objectRef<Transaction>('TransactionType');

TransactionType.implement({
  fields: (t) => ({
    id: t.exposeString('id'),
    createdAt: t.expose('createdAt', {
      type: 'Date',
    }),
    updatedAt: t.expose('updatedAt', {
      type: 'Date',
    }),
    userId: t.exposeString('userId'),
    user: t.field({
      type: UserType,
      nullable: true,
      resolve: (parent, _, context) =>
        parent.userId ? context.loaders.users.load(parent.userId) : null,
    }),
    date: t.exposeString('date'),
    amount: t.exposeFloat('amount'),
    description: t.exposeString('description'),
    categoryId: t.exposeString('categoryId'),
    category: t.field({
      type: CategoryType,
      nullable: true,
      resolve: (parent, _, context) =>
        parent.categoryId ? context.loaders.categories.load(parent.categoryId) : null,
    }),
    parentTransactionId: t.exposeString('parentTransactionId'),
    parentTransaction: t.field({
      type: TransactionType,
      nullable: true,
      resolve: (parent, _, context) =>
        parent.parentTransactionId
          ? context.loaders.transactions.load(parent.parentTransactionId)
          : null,
    }),
  }),
});

const TransactionInput = builder.inputType('TransactionInput', {
  fields: (t) => ({
    id: t.string({ required: true }),
  }),
});

builder.queryField('transactions', (t) =>
  t.field({
    type: TransactionType,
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
    type: [TransactionType],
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
    type: TransactionType,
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
    type: TransactionType,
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
    resolve: async (_parent, { input }, context) => {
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

      const updatedTransaction = await updateTransaction(id, transactionUpdates);
      if (updatedTransaction) {
        await context.cache.invalidate(updatedTransaction.id);
      }

      return updatedTransaction;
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
    type: TransactionType,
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
    resolve: async (_parent, { input }, context) => {
      const deletedTransaction = await deleteTransaction(input.id);
      if (deletedTransaction) {
        await context.cache.invalidate(deletedTransaction.id);
      }

      return deletedTransaction;
    },
  }),
);
