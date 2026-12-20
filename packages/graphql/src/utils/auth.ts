import { findUsersByIds } from '@personal-finance/core';
import { SignJWT, jwtVerify, type JWTPayload } from 'jose';
import type { Cache } from '@personal-finance/cache';
import * as z from 'zod';

const ACCESS_TOKEN_SECONDS = 15 * 60;
export const REFRESH_TOKEN_SECONDS = 24 * 60 * 60;

const getTokenSecret = (type: TokenType) =>
  new TextEncoder().encode(
    type === 'access_token' ? process.env.ACCESS_TOKEN_SECRET : process.env.REFRESH_TOKEN_SECRET,
  );

type PublicSession = {
  type: 'public';
};

type UserSession = {
  type: 'user';
  userId: string;
};

type ServerSession = {
  type: 'server';
};

export type Session = PublicSession | UserSession | ServerSession;

const publicSession: Session = { type: 'public' };

const serverSession: Session = { type: 'server' };

const TokenTypeEnum = z.enum(['access_token', 'refresh_token']);

type TokenType = z.infer<typeof TokenTypeEnum>;

const tokenSchema = z.object({
  type: TokenTypeEnum,
  userId: z.string(),
});

type TokenSchema = z.infer<typeof tokenSchema>;

const tokenCacheKey = (userId: string, type: TokenType) => `${userId}:${type}`;

export const createToken = async (cache: Cache, userId: string, type: TokenType) => {
  const tokenPayload: TokenSchema = {
    type,
    userId,
  };

  const token = await new SignJWT(tokenPayload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${type === 'access_token' ? ACCESS_TOKEN_SECONDS : REFRESH_TOKEN_SECONDS}s`)
    .sign(getTokenSecret(type));

  await cache.set(
    tokenCacheKey(userId, type),
    token,
    type === 'access_token' ? ACCESS_TOKEN_SECONDS : REFRESH_TOKEN_SECONDS,
  );

  return token;
};

export const validateAccessToken = async (cache: Cache, token: string | null): Promise<Session> => {
  if (!token) {
    return publicSession;
  }

  if (token === process.env.SERVER_TOKEN) {
    return serverSession;
  }

  let payload: JWTPayload | undefined;
  try {
    ({ payload } = await jwtVerify(token, getTokenSecret('access_token')));
  } catch {
    return publicSession;
  }
  const parsed = tokenSchema.safeParse(payload);

  if (!parsed.success) {
    return publicSession;
  }

  const { type, userId } = parsed.data;
  if (type !== 'access_token') {
    return publicSession;
  }

  const [user] = await findUsersByIds([userId]);

  if (!user) {
    return publicSession;
  }

  const stored = await cache.get(tokenCacheKey(userId, 'access_token'), z.string());
  if (stored !== token) {
    return publicSession;
  }

  return { type: 'user', userId: user.id };
};

export const refreshAccessToken = async (
  cache: Cache,
  token?: string | null,
): Promise<string | null> => {
  if (!token) {
    return null;
  }

  const { payload } = await jwtVerify(token, getTokenSecret('refresh_token'));
  const parsed = tokenSchema.safeParse(payload);

  if (!parsed.success) {
    return null;
  }

  const { type, userId } = parsed.data;
  if (type !== 'refresh_token') {
    return null;
  }

  const [user] = await findUsersByIds([userId]);

  if (!user) {
    return null;
  }

  const stored = await cache.get(tokenCacheKey(userId, 'refresh_token'), z.string());
  if (stored !== token) {
    return null;
  }

  return await createToken(cache, userId, 'access_token');
};
