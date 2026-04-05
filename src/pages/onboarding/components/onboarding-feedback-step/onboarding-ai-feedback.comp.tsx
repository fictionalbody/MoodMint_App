import { useEffect } from "react";
import { useOnboardingFeedbackMutation } from "@/core/entities/ai";
import { OnbordingFeedbackStep } from "./onboarding-feedback.step.comp";
import type { FunnelFeedbackStep, FunnelFormData } from "@/core/entities/funnel";

interface Props {
  step: FunnelFeedbackStep;
  staticTitle: string;
  staticDescription: string;
  formData: FunnelFormData;
}

export const OnboardingAiFeedback: React.FC<Props> = ({
  step,
  staticTitle,
  staticDescription,
  formData,
}) => {
  const { mutate, data, isPending } = useOnboardingFeedbackMutation();

  useEffect(() => {
    const answers = Object.entries(formData).reduce<
      Record<string, string | string[]>
    >((acc, [stepId, stepAnswers]) => {
      const selected = Object.entries(stepAnswers)
        .filter(([, isSelected]) => isSelected)
        .map(([key]) => key);
      if (selected.length > 0) {
        acc[stepId] = selected.length === 1 ? selected[0] : selected;
      }
      return acc;
    }, {});

    mutate({ answers });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Fire once on mount — answers won't change while on feedback step

  const title = data?.title || staticTitle;
  const description = data?.description || staticDescription;

  return (
    <OnbordingFeedbackStep
      img={step.img ?? ""}
      title={title}
      description={description}
      isLoading={isPending}
    />
  );
};
