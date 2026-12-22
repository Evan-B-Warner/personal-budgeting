import type { Cache } from '@personal-finance/cache';
import * as z from 'zod';

const hasId = (value: unknown): value is { id: string } => {
  return (
    typeof value === 'object' && value !== null && 'id' in value && typeof value.id === 'string'
  );
};

const toCacheKey = (id: string, prefix?: string) => {
  if (!prefix) {
    return id;
  }

  return `${prefix}:${id}`;
};

export const loadWithCache = async <T extends z.ZodType>(
  ids: readonly string[],
  cache: Cache,
  fetch: (ids: string[]) => Promise<Array<z.infer<T>>>,
  schema: T,
  cachePrefix?: string,
) => {
  const cached = await cache.getMany(
    ids.map((id) => toCacheKey(id, cachePrefix)),
    schema,
  );

  const notCached = ids.filter((_, index) => cached[index] === null);
  const fetched = notCached.length > 0 ? await fetch(notCached) : [];

  await Promise.all(
    fetched.map((f) =>
      f && hasId(f) ? cache.set(toCacheKey(f.id, cachePrefix), f) : Promise.resolve(null),
    ),
  );

  const idToValue = new Map<string, z.infer<T>>(
    [...cached, ...fetched]
      .filter((item): item is z.infer<T> => item != null)
      .flatMap((result) => (hasId(result) ? [[result.id, result]] : [])),
  );

  return ids.map((id) => idToValue.get(id) ?? new Error(`Failed to load value for: ${id}`));
};

export const loadGroupedWithCache = async <T extends z.ZodType>(
  ids: readonly string[],
  cache: Cache,
  fetch: (ids: string[]) => Promise<Array<Array<z.infer<T>>>>,
  schema: T,
  cachePrefix: string,
) => {
  const cached = await cache.getMany(
    ids.map((id) => toCacheKey(id, cachePrefix)),
    z.array(schema),
  );

  const notCached = ids.filter((_, index) => cached[index] === null);
  const fetched = notCached.length > 0 ? await fetch(notCached) : [];

  await Promise.all(
    notCached.flatMap((id, index) => {
      const entities = fetched[index];
      if (!entities) {
        return [];
      }

      const groupCacheKey = toCacheKey(id, cachePrefix);
      const entityIds = entities.flatMap((e) => (hasId(e) ? [e.id] : []));

      return [
        cache.set(groupCacheKey, entities),
        ...entityIds.map((id) => cache.set(`${id}:groups`, groupCacheKey)),
      ];
    }),
  );

  const idToValue = new Map<string, Array<z.core.output<T>>>(
    [
      ...ids.flatMap((id, index) => (cached[index] ? [[id, cached[index]] as const] : [])),
      ...notCached.flatMap((id, index) => (fetched[index] ? [[id, fetched[index]] as const] : [])),
    ].filter(
      (entry): entry is readonly [string, z.core.output<T>[]] =>
        entry[1] !== null && entry[1] !== undefined,
    ),
  );

  return ids.map((id) => idToValue.get(id) ?? new Error(`Failed to load value for: ${id}`));
};
