import { createUser } from '@personal-finance/core';
import { builder } from '../builder.js';

const CreateUserInput = builder.inputType('CreateUserInput', {
  fields: (t) => ({
    email: t.string({ required: true }),
    password: t.string({ required: true }),
  }),
});

type UserType = {
  email: string;
  password: string;
};

export const UserType = builder.objectRef<UserType>('UserType');

UserType.implement({
  fields: (t) => ({
    email: t.exposeString('email', { nullable: false }),
    password: t.exposeString('password', { nullable: false }),
  }),
});

builder.mutationField('createUser', (t) =>
  t.field({
    type: UserType,
    args: { input: t.arg({ type: CreateUserInput, required: true }) },
    shield: async ({ context }) => context.session.type === 'server',
    resolve: async (_parent, { input }) => await createUser(input),
  }),
);
