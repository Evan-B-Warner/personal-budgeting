import { inArray } from 'drizzle-orm';
import { users, type User } from './table.js';
import { db } from '../../../index.js';

export const findUsersByIds = async (userIds: string[]): Promise<User[]> => {
  return await db.select().from(users).where(inArray(users.id, userIds));
};
