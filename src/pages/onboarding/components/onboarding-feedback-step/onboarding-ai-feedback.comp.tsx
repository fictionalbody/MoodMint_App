import { useMemo } from "react";
import { stableAnswersHash, useOnboardingFeedbackQuery } from "@/core/entities/ai";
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
  const answers = useMemo(() => formDataToAnswers(formData, steps), [formData, steps]);
  const hash = useMemo(() => stableAnswersHash(answers), [answers]);

  const { data, isLoading } = useOnboardingFeedbackQuery(answers, hash);

  const title = data?.title || staticTitle;
  const description = data?.personalInsight?.description || staticDescription;

  return (
    <OnbordingFeedbackStep
      img={step.img ?? ""}
      title={title}
      description={description}
      isLoading={isLoading}
    />
  );
};
