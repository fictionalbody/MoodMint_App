import type { AnyFunnelStep, FunnelFormData, FunnelOptionStep } from "../types/funnel.types";

function isOptionStep(step: AnyFunnelStep): step is FunnelOptionStep {
  return step.type === "option";
}

/**
 * Converts funnel formData (nested boolean map) into a flat answers record
 * with human-readable keys (step titles) and values (option labels),
 * suitable for API submission.
 *
 * Falls back to the raw stepId / option value with a console.warn when a
 * matching step or option cannot be found in the provided steps array.
 */
export function formDataToAnswers(
  formData: FunnelFormData,
  steps: AnyFunnelStep[]
): Record<string, string | string[]> {
  const optionStepMap = new Map<string, FunnelOptionStep>(
    steps.filter(isOptionStep).map((s) => [s.id, s])
  );

  return Object.entries(formData).reduce<Record<string, string | string[]>>(
    (acc, [stepId, stepAnswers]) => {
      const step = optionStepMap.get(stepId);

      if (!step) {
        console.warn(
          `[formDataToAnswers] No option step found for stepId="${stepId}". Using raw id as key.`
        );
      }

      const key = step?.title ?? stepId;

      const selected = Object.entries(stepAnswers)
        .filter(([, isSelected]) => isSelected)
        .map(([optionValue]) => {
          const label = step?.options.find((o) => o.value === optionValue)?.label;
          if (label === undefined) {
            console.warn(
              `[formDataToAnswers] No label found for value="${optionValue}" in step="${stepId}". Using raw value.`
            );
          }
          return label ?? optionValue;
        });

      if (selected.length > 0) {
        acc[key] = selected.length === 1 ? selected[0] : selected;
      }
      return acc;
    },
    {}
  );
}
