import { useOnboardingInstructionStep } from "./hooks/use-onboarding-instruction-step.hook";
import type { OnboardingInstructionStepProps } from "./onboarding-instruction-step.types";
import { InstructionDesktopView } from "./views/instruction-desktop.view";
import { InstructionMobileView } from "./views/instruction-mobile.view";

export function OnboardingInstructionStep(
  props: OnboardingInstructionStepProps,
) {
  const { view, stepHeader } = useOnboardingInstructionStep(props);

  switch (view.kind) {
    case "mobile":
      return <InstructionMobileView view={view} stepHeader={stepHeader} />;

    case "desktop_with_prompt":
    case "desktop_no_prompt":
      return <InstructionDesktopView view={view} stepHeader={stepHeader} />;

    default: {
      const _exhaustive: never = view;
      return _exhaustive;
    }
  }
}
