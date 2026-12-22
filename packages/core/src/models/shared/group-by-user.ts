type EntityWithUserId = {
  userId: string;
};

export const groupByUser = <T extends EntityWithUserId>(
  userIds: string[],
  results: Array<T>,
): Array<Array<T>> => {
  const incomesByUserId = new Map<string, T[]>();
  for (const result of results) {
    const existing = incomesByUserId.get(result.userId) ?? [];
    existing.push(result);
    incomesByUserId.set(result.userId, existing);
  }

  return userIds.map((userId) => incomesByUserId.get(userId) ?? []);
};
