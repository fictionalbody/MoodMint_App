import type { FunnelInputStep } from "@/core/entities/funnel";

/**
 * Returns a user-facing validation message or null when the value is acceptable.
 */
export function getFunnelInputValidationError(
  rawValue: string,
  validation: FunnelInputStep["validation"],
): string | null {
  if (!validation) return null;

  const trimmed = rawValue.trim();

  if (validation.required && !trimmed) {
    return validation.message ?? "Please fill in this field.";
  }

  if (!trimmed) {
    return null;
  }

  if (validation.pattern) {
    try {
      const re = new RegExp(validation.pattern);
      if (!re.test(trimmed)) {
        return validation.message ?? "Invalid format.";
      }
    } catch {
      return null;
    }
  }

  return null;
}

export function funnelInputStepHasValidationRules(
  validation: FunnelInputStep["validation"],
): boolean {
  if (!validation) return false;
  return validation.required === true || Boolean(validation.pattern);
}
