/**
 * Lightweight email shape check for onboarding / checkout prefill.
 * Align with funnel input `validation.pattern` where applicable.
 */
export const EMAIL_FORMAT_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmailFormat(value: string): boolean {
  return EMAIL_FORMAT_REGEX.test(value.trim());
}

/**
 * Resolves the email to lock for Paddle checkout: prefers `inputData[emailStepKey]`,
 * otherwise the first value in `inputData` that passes {@link isValidEmailFormat}.
 */
export function resolveCheckoutEmailFromInputs(
  inputData: Record<string, string>,
  emailStepKey: string,
): string | undefined {
  const primary = inputData[emailStepKey];
  if (primary && isValidEmailFormat(primary)) return primary.trim();

  const fallback = Object.values(inputData).find((v) => isValidEmailFormat(v));
  return fallback?.trim();
}
