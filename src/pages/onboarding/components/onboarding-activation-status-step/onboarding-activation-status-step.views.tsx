import type {
  ActivationStatusStepHeader,
  ActivationStatusStepView,
} from "./onboarding-activation-status-step.types";
import { ActivationAwaitingPaymentView } from "./views/activation-awaiting-payment.view";
import { ActivationErrorView } from "./views/activation-error.view";
import { ActivationPaidView } from "./views/activation-paid.view";
import { ActivationTimeoutView } from "./views/activation-timeout.view";

export interface OnboardingActivationStatusStepViewProps {
  view: ActivationStatusStepView;
  stepHeader: ActivationStatusStepHeader;
  actions: {
    changeEmail: () => void;
    checkAgain: () => void;
  };
}

export function OnboardingActivationStatusStepView({
  view,
  stepHeader,
  actions,
}: OnboardingActivationStatusStepViewProps) {
  switch (view.kind) {
    case "error":
      return (
        <ActivationErrorView
          message={view.message}
          canChangeEmail={view.canChangeEmail}
          onChangeEmail={actions.changeEmail}
        />
      );

    case "timeout":
      return <ActivationTimeoutView onCheckAgain={actions.checkAgain} />;

    case "paid":
      return (
        <ActivationPaidView emailLine={view.emailLine} stepHeader={stepHeader} />
      );

    case "awaiting_payment":
      return (
        <ActivationAwaitingPaymentView
          emailLine={view.emailLine}
          stepHeader={stepHeader}
        />
      );

    default: {
      const _exhaustive: never = view;
      return _exhaustive;
    }
  }
}
