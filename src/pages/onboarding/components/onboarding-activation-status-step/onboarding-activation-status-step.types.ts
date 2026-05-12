import type { FunnelActivationStatusStep } from "@/core/entities/funnel";
import type { PaymentPollView } from "@/core/shared/payment-verification";

/** Props for the funnel activation-status step — kept stable for the step registry. */
export interface OnboardingActivationStatusStepProps {
  step: FunnelActivationStatusStep;
  title?: string;
  description?: string;
  lockedEmail?: string;
  jumpToStepById: (stepId: string) => void;
  setOnBeforeContinue: (fn: (() => Promise<void>) | null) => void;
}

export type ActivationStatusStepView =
  | Exclude<PaymentPollView, { kind: "error" }>
  | { kind: "error"; message: string; canChangeEmail: boolean };

export interface ActivationStatusStepHeader {
  title: string;
  subtitle?: string;
}
