import React, { useCallback, useMemo, useState } from "react";
import { formDataToAnswers } from "@/core/entities/funnel";
import type {
  AnyFunnelStep,
  FunnelFormData,
  FunnelPersonalSummaryStep,
} from "@/core/entities/funnel";
import { OnboardingSummaryStepCalculating } from "./ui/calculating/onboarding-summary-step-calculating.comp";
import { OnboardingSummaryStepResult } from "./ui/result/onboarding-summary-step-result.comp";
import { useOnboardingSummaryStepOrchestrator } from "./model/use-onboarding-summary-step-orchestrator.hook";
import { FALLBACK_INSIGHT, FALLBACK_METRICS } from "./model/onboarding-summary-step.const";

interface Props {
  formData: FunnelFormData;
  step: FunnelPersonalSummaryStep;
  steps: AnyFunnelStep[];
  className?: string;
}

export const OnboardingSummaryStep: React.FC<Props> = ({
  formData,
  step,
  steps,
  className,
}) => {
  const answers = useMemo(
    () => formDataToAnswers(formData, steps),
    [formData, steps],
  );
  const { durationMs, data, isFallback } =
    useOnboardingSummaryStepOrchestrator(answers, steps);
  const [showResult, setShowResult] = useState(false);
  const onComplete = useCallback(() => {
    setShowResult(true);
  }, [setShowResult]);
  if (!showResult) {
    return (
      <OnboardingSummaryStepCalculating
        durationMs={durationMs}
        onComplete={onComplete}
        title={step.calculatingTitle}
        className={className}
      />
    );
  }

  return (
    <OnboardingSummaryStepResult
      metrics={isFallback ? FALLBACK_METRICS : (data?.metrics ?? [])}
      personalInsight={
        isFallback
          ? FALLBACK_INSIGHT
          : (data?.personalInsight?.description ?? "")
      }
      title={step.title}
      description={step.description}
      className={className}
    />
  );
};
