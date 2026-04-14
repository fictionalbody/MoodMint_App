import React, { useMemo, useState } from "react";
import { useOnboardingFeedbackQuery } from "@/core/entities/ai";
import { formDataToAnswers } from "@/core/entities/funnel";
import type { AnyFunnelStep, FunnelFormData, FunnelPersonalSummaryStep } from "@/core/entities/funnel";
import { PersonalSummaryCalculating } from "./personal-summary-calculating.comp";
import { PersonalSummaryResult } from "./personal-summary-result.comp";

interface Props {
  formData: FunnelFormData;
  step: FunnelPersonalSummaryStep;
  steps: AnyFunnelStep[];
}

export const PersonalSummaryStep: React.FC<Props> = ({ formData, step, steps }) => {
  const answers = useMemo(() => formDataToAnswers(formData, steps), [formData, steps]);
  const { data } = useOnboardingFeedbackQuery(answers, step.assessmentParameters);
  const [showResult, setShowResult] = useState(false);

  if (!showResult) {
    return <PersonalSummaryCalculating onComplete={() => setShowResult(true)} />;
  }

  return (
    <PersonalSummaryResult
      metrics={data?.metrics ?? []}
      personalInsight={data?.personalInsight?.description ?? ""}
    />
  );
};
