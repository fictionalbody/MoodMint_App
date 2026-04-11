import type { FunnelFormData } from "../types/funnel.types";

/**
 * Converts funnel formData (nested boolean map) into a flat answers record
 * suitable for API submission.
 */
export function formDataToAnswers(
  formData: FunnelFormData
): Record<string, string | string[]> {
  return Object.entries(formData).reduce<Record<string, string | string[]>>(
    (acc, [stepId, stepAnswers]) => {
      const selected = Object.entries(stepAnswers)
        .filter(([, isSelected]) => isSelected)
        .map(([key]) => key);
      if (selected.length > 0) {
        acc[stepId] = selected.length === 1 ? selected[0] : selected;
      }
      return acc;
    },
    {}
  );
}
