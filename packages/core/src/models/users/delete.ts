import { eq } from 'drizzle-orm';
import { db } from '../../../index.js';
import { users, type User } from './table.js';

export const deleteUser = async (id: string): Promise<User | undefined> => {
  const [user] = await db.delete(users).where(eq(users.id, id)).returning();

  return user;
};
