import { createUser } from '@personal-finance/core';
import { builder } from '../builder.js';

const CreateUserInput = builder.inputType('CreateUserInput', {
  fields: (t) => ({
    email: t.string({ required: true }),
    password: t.string({ required: true }),
  }),
});

type CreateUserResponse = {
  email: string;
  password: string;
};

const CreateUserResponseRef = builder.objectRef<CreateUserResponse>('CreateUserResponse');

CreateUserResponseRef.implement({
  fields: (t) => ({
    email: t.exposeString('email', { nullable: false }),
    password: t.exposeString('password', { nullable: false }),
  }),
});

builder.mutationField('createUser', (t) =>
  t.field({
    type: CreateUserResponseRef,
    args: { input: t.arg({ type: CreateUserInput, required: true }) },
    shield: async ({ context }) => context.session.type === 'server',
    resolve: async (_parent, { input }) => await createUser(input),
  }),
);
