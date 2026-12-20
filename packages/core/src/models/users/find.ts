import { eq, inArray } from 'drizzle-orm';
import { users, type User } from './table.js';
import { db } from '../../../index.js';
import { verifyPassword } from './password.js';

export const findUsersByIds = async (userIds: string[]): Promise<User[]> => {
  return await db.select().from(users).where(inArray(users.id, userIds));
};

export const validateLogin = async (email: string, password: string): Promise<string | null> => {
  const [user] = await db.select().from(users).where(eq(users.email, email));

  return user && verifyPassword(password, user.password) ? user.id : null;
};
