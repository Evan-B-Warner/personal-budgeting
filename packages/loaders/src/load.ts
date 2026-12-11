import type { Cache } from '@personal-finance/cache';
import * as z from 'zod';

const hasId = (value: unknown): value is { id: string } => {
  return (
    typeof value === 'object' && value !== null && 'id' in value && typeof value.id === 'string'
  );
};

export const loadWithCache = async <T extends z.ZodType>(
  ids: readonly string[],
  cache: Cache,
  fetch: (ids: string[], schema: T) => Promise<Array<z.infer<T> | Error>>,
  schema: T,
) => {
  const cached = await cache.getMany(ids, schema);

  const notCached = ids.filter((_, index) => cached[index] === null);
  const fetched = notCached.length > 0 ? await fetch(notCached, schema) : [];

  await Promise.all(
    fetched.map((f) => (f && hasId(f) ? cache.set(f.id, f) : Promise.resolve(null))),
  );

  const idToValue = new Map<string, z.infer<T>>(
    [...cached, ...fetched]
      .filter((item): item is z.infer<T> => item != null)
      .flatMap((result) => (hasId(result) ? [[result.id, result]] : [])),
  );

  return ids.map((id) => idToValue.get(id) ?? new Error(`Failed to load value for: ${id}`));
};
