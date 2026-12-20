import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const KEY_LENGTH = 64;

export const hashPassword = (password: string): string => {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, KEY_LENGTH);

  return `${salt}:${hash.toString('hex')}`;
};

export const verifyPassword = (password: string, storedHash: string): boolean => {
  const [salt, key] = storedHash.split(':');

  if (!salt || !key) {
    return false;
  }

  const newHash = scryptSync(password, salt, KEY_LENGTH);
  const storedKey = Buffer.from(key, 'hex');

  return newHash.length === storedKey.length && timingSafeEqual(storedKey, newHash);
};
