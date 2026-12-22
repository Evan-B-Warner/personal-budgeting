import type { RedisClientType } from 'redis';
import * as z from 'zod';

export class Cache {
  constructor(private readonly client: RedisClientType) {}

  zodParseString = <T extends z.ZodType>(value: string | null, schema: T): z.infer<T> | null => {
    try {
      let result = null;

      if (value) {
        const parsed = schema.safeParse(JSON.parse(value));

        if (parsed.success) {
          result = parsed.data;
        } else {
          console.error(`Failed to parse cached value: ${parsed.error}`);
        }
      }

      return result;
    } catch {
      return null;
    }
  };

  get = async <T extends z.ZodType>(key: string, schema: T): Promise<z.infer<T> | null> => {
    const value = await this.client.get(key);

    return this.zodParseString(value, schema);
  };

  getMany = async <T extends z.ZodType>(
    keys: readonly string[],
    schema: T,
  ): Promise<Array<z.infer<T> | null>> => {
    const values = await this.client.mGet([...keys]);

    return values.map((value) => this.zodParseString(value, schema));
  };

  set = async <T>(key: string, value: T, ttl?: number): Promise<void> => {
    const serialized = JSON.stringify(value);

    await this.client.set(key, serialized, ttl ? { EX: ttl } : {});
  };

  delete = async (keys: string | string[]): Promise<boolean> => {
    const toDelete = Array.isArray(keys) ? keys : [keys];
    const deleted = await this.client.del(toDelete);

    return deleted > 0;
  };

  invalidate = async (id: string) => {
    const groupKeys = await this.get(`${id}:groups`, z.array(z.string()));

    await this.delete([id, ...(groupKeys ?? [])]);
  };
}
