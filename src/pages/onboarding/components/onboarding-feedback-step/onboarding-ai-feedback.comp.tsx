import { useEffect } from "react";
import { useOnboardingFeedbackMutation } from "@/core/entities/ai";
import { formDataToAnswers } from "@/core/entities/funnel";
import { OnbordingFeedbackStep } from "./onboarding-feedback.step.comp";
import type { AnyFunnelStep, FunnelFeedbackStep, FunnelFormData } from "@/core/entities/funnel";

interface Props {
  step: FunnelFeedbackStep;
  staticTitle: string;
  staticDescription: string;
  formData: FunnelFormData;
  steps: AnyFunnelStep[];
}

export const OnboardingAiFeedback: React.FC<Props> = ({
  step,
  staticTitle,
  staticDescription,
  formData,
  steps,
}) => {
  const { mutate, data, isPending } = useOnboardingFeedbackMutation();

  useEffect(() => {
    // Fire once on mount — answers won't change while on feedback step
    mutate({ answers: formDataToAnswers(formData, steps) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const title = data?.title || staticTitle;
  const description = data?.personalInsight?.description || staticDescription;

  return (
    <OnbordingFeedbackStep
      img={step.img ?? ""}
      title={title}
      description={description}
      isLoading={isPending}
    />
  );
};
