import type { FunnelActivationStatusStep } from "@/core/entities/funnel";

/** Props for the funnel activation-status step — kept stable for the step registry. */
export interface OnboardingActivationStatusStepProps {
  step: FunnelActivationStatusStep;
  title?: string;
  description?: string;
  lockedEmail?: string;
  jumpToStepById: (stepId: string) => void;
  setOnBeforeContinue: (fn: (() => Promise<void>) | null) => void;
}

/**
 * Discriminated view model for the step UI.
 * Resolution order: error conditions first → timeout → paid → awaiting.
 */
export type ActivationStatusStepView =
  | { kind: "awaiting_payment"; emailLine: string }
  | { kind: "paid"; emailLine: string }
  | { kind: "error"; message: string }
  | { kind: "timeout" };

export interface ActivationStatusStepHeader {
  title: string;
  subtitle?: string;
}
