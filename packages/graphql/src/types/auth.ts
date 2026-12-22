import { builder } from '../builder.js';
import { parseCookie } from 'cookie';
import { createToken, refreshAccessToken } from '../utils/auth.js';
import { validateLogin } from '@personal-finance/core';
import { UserType } from './user.js';

const LoginInput = builder.inputType('LoginInput', {
  fields: (t) => ({
    email: t.string({ required: true }),
    password: t.string({ required: true }),
  }),
});

type LoginResponse = {
  userId: string | null;
  accessToken: string | null;
};

const LoginResponseRef = builder.objectRef<LoginResponse>('LoginResponse');

LoginResponseRef.implement({
  fields: (t) => ({
    userId: t.exposeString('userId', { nullable: true }),
    user: t.field({
      type: UserType,
      nullable: true,
      resolve: (parent, _, context) =>
        parent.userId ? context.loaders.users.load(parent.userId) : null,
    }),
    accessToken: t.exposeString('accessToken', { nullable: true }),
  }),
});

builder.mutationField('login', (t) =>
  t.field({
    type: LoginResponseRef,
    args: { input: t.arg({ type: LoginInput, required: true }) },
    resolve: async (_parent, { input }, context) => {
      const userId = await validateLogin(input.email, input.password);
      let accessToken = null;

      if (userId) {
        accessToken = await createToken(context, userId, 'access_token');
        context.setRefreshToken(await createToken(context, userId, 'refresh_token'));
      }

      return { userId, accessToken };
    },
  }),
);

type RefreshSession = {
  accessToken: string | null;
};

const RefreshSessionRef = builder.objectRef<RefreshSession>('RefreshSession');

RefreshSessionRef.implement({
  fields: (t) => ({
    accessToken: t.exposeString('accessToken', { nullable: true }),
  }),
});

builder.mutationField('refreshSession', (t) =>
  t.field({
    type: RefreshSessionRef,
    args: {},
    resolve: async (_parent, _, context) => {
      const cookies = parseCookie(context.headers.get('Cookie') ?? '');
      const refreshToken = cookies['refreshToken'];

      return { accessToken: await refreshAccessToken(context, refreshToken) };
    },
  }),
);
