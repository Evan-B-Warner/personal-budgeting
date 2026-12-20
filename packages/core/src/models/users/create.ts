import { db } from '../../../index.js';
import { hashPassword } from './password.js';
import { users, type NewUser, type User } from './table.js';

export const createUser = async (input: NewUser): Promise<User | undefined> => {
  const userWithHashedPassword = { ...input, password: hashPassword(input.password) };

  const [user] = await db.insert(users).values(userWithHashedPassword).returning();

  return user;
};
