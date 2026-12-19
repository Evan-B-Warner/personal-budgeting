import { findUsersByIds } from '@personal-finance/core';

type PublicSession = {
  type: 'public';
};

type UserSession = {
  type: 'user';
  userId: string;
};

export type Session = PublicSession | UserSession;

export const validateAccessToken = async (token: string | null): Promise<Session> => {
  // TODO parse expiry, userId, role properly
  if (!token) {
    return { type: 'public' };
  }

  const [user] = await findUsersByIds([token]);

  if (!user) {
    return { type: 'public' };
  }

  return { type: 'user', userId: user.id };
};

// TODO - refresh
