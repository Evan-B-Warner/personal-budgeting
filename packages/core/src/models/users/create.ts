import { db } from '../../../index.js';
import { users, type NewUser, type User } from './table.js';

export const createUser = async (input: NewUser): Promise<User | undefined> => {
  const [user] = await db.insert(users).values(input).returning();

  return user;
};
