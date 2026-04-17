/**
 * Returns a stable 32-char key for a given answers object.
 * Keys are sorted so insertion order doesn't affect the result.
 */
export function stableAnswersHash(
  answers: Record<string, string | string[]>
): string {
  const sorted = Object.keys(answers)
    .sort()
    .reduce<Record<string, string | string[]>>((acc, key) => {
      acc[key] = answers[key];
      return acc;
    }, {});
  const json = JSON.stringify(sorted);
  const binary = encodeURIComponent(json).replace(
    /%([0-9A-F]{2})/gi,
    (_, h) => String.fromCharCode(parseInt(h, 16)),
  );
  return btoa(binary).slice(0, 32);
}
