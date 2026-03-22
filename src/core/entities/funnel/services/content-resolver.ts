import type {
  AnyFunnelStep,
  ContentOverride,
  ContentRuleCondition,
  FunnelFormData,
} from "../types/funnel.types";

/**
 * Check if a content rule condition matches the current form data.
 *
 * Logic: AND between step keys, OR between values within each key.
 * All referenced steps must have at least one matching selected value.
 *
 * @example
 * // condition: { goal: ["sleep", "stress"], mood: ["bad"] }
 * // Matches if user selected "sleep" OR "stress" for "goal" AND "bad" for "mood"
 */
export function matchCondition(
  when: ContentRuleCondition,
  formData: FunnelFormData
): boolean {
  return Object.entries(when).every(([stepId, requiredValues]) => {
    const stepSelections = formData[stepId];
    if (!stepSelections) return false;

    const selectedKeys = Object.keys(stepSelections).filter(
      (k) => stepSelections[k]
    );
    return requiredValues.some((v) => selectedKeys.includes(v));
  });
}

/**
 * Resolve personalized content for a step based on its contentRules
 * and the user's current form data.
 *
 * Evaluates rules in order — first match wins.
 * Falls back to `step.fallback` if no rule matches, or null.
 */
export function resolveStepContent(
  step: AnyFunnelStep,
  formData: FunnelFormData
): ContentOverride | null {
  for (const rule of step.contentRules ?? []) {
    if (matchCondition(rule.when, formData)) {
      return rule.content;
    }
  }
  return step.fallback ?? null;
}
