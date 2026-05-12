import { useOnboardingActivationStatusStep } from "./hooks/use-onboarding-activation-status-step.hook";
import { OnboardingActivationStatusStepView } from "./onboarding-activation-status-step.views";
import type { OnboardingActivationStatusStepProps } from "./onboarding-activation-status-step.types";

export type { OnboardingActivationStatusStepProps };

// export type PaymentPollView =
//   | { kind: "awaiting_payment"; emailLine: string }
//   | { kind: "paid"; emailLine: string }
//   | { kind: "error"; message: string }
//   | { kind: "timeout" };

export function OnboardingActivationStatusStep(
  props: OnboardingActivationStatusStepProps,
) {
  const { view, stepHeader, actions } =
    useOnboardingActivationStatusStep(props);
  return (
    <OnboardingActivationStatusStepView
      view={view}
      stepHeader={stepHeader}
      actions={actions}
    />
  );
}
