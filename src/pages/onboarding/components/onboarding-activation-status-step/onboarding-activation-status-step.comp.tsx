import { useOnboardingActivationStatusStep } from "./hooks/use-onboarding-activation-status-step.hook";
import { OnboardingActivationStatusStepView } from "./onboarding-activation-status-step.views";
import type { OnboardingActivationStatusStepProps } from "./onboarding-activation-status-step.types";

export type { OnboardingActivationStatusStepProps };

export function OnboardingActivationStatusStep(
  props: OnboardingActivationStatusStepProps,
) {
  const { view, stepHeader, actions } =
    useOnboardingActivationStatusStep(props);
  console.log("view", view);
  return (
    <OnboardingActivationStatusStepView
      view={view}
      stepHeader={stepHeader}
      actions={actions}
    />
  );
}
