import { eq } from 'drizzle-orm';
import { db } from '../../../index.js';
import { users, type UpdateUser, type User } from './table.js';

export const updateUser = async (id: string, updates: UpdateUser): Promise<User | undefined> => {
  const [user] = await db.update(users).set(updates).where(eq(users.id, id)).returning();

  return user;
};
