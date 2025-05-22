export const getMostFrequent = <T, K extends keyof T>(
  data: T[],
  key: K
): T[K] | null => {
  const counts = new Map<T[K], number>();
  let maxCount = 0;
  let mostFrequentValue: T[K] | null = null;

  for (const item of data) {
    const value = item[key];
    const count = (counts.get(value) || 0) + 1;
    counts.set(value, count);

    if (count > maxCount) {
      maxCount = count;
      mostFrequentValue = value;
    }
  }

  return mostFrequentValue;
};
