import { message } from "antd";
import { isAxiosError } from "axios";
import { useMutation } from "@tanstack/react-query";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { baseAPI } from "@/core/api";
import { formDataToAnswers } from "@/core/entities/funnel";
import type {
  AnyFunnelStep,
  FunnelFlowConfig,
  FunnelFormData,
  FunnelPersonalSummaryStep,
} from "@/core/entities/funnel";
import { isValidEmailFormat } from "@/utils/email-format";
import { OnboardingSummaryStepCalculating } from "./ui/calculating/onboarding-summary-step-calculating.comp";
import { OnboardingSummaryStepResult } from "./ui/result/onboarding-summary-step-result.comp";
import { useOnboardingSummaryStepOrchestrator } from "./model/use-onboarding-summary-step-orchestrator.hook";
import {
  FALLBACK_INSIGHT,
  FALLBACK_METRICS,
} from "./model/onboarding-summary-step.const";
import { useOnboardingFunnelStore } from "../../onboarding-funnel.store";

interface Props {
  formData: FunnelFormData;
  step: FunnelPersonalSummaryStep;
  steps: AnyFunnelStep[];
  flowConfig: FunnelFlowConfig;
  className?: string;
  setContinueButtonLoading: (loading: boolean) => void;
  jumpToStepById: (stepId: string) => void;
}

export const OnboardingSummaryStep: React.FC<Props> = ({
  formData,
  step,
  steps,
  flowConfig,
  className,
  setContinueButtonLoading,
  jumpToStepById,
}) => {
  const answers = useMemo(
    () => formDataToAnswers(formData, steps),
    [formData, steps],
  );
  const { durationMs, data, isFallback } = useOnboardingSummaryStepOrchestrator(
    answers,
    steps,
  );
  const [showResult, setShowResult] = useState(false);
  const onComplete = useCallback(() => {
    setShowResult(true);
  }, [setShowResult]);

  const emailFromStore = useOnboardingFunnelStore((s) => s.inputData.email ?? "");
  const emailTrim = emailFromStore.trim();
  const emailOk = isValidEmailFormat(emailFromStore);
  const normalizedEmail = emailTrim.toLowerCase();

  const activationId = useOnboardingFunnelStore((s) => s.onboardingActivationId);
  const lockedEmail = useOnboardingFunnelStore((s) => s.onboardingLockedEmail);
  const setOnboardingActivation = useOnboardingFunnelStore(
    (s) => s.setOnboardingActivation,
  );
  const clearOnboardingActivation = useOnboardingFunnelStore(
    (s) => s.clearOnboardingActivation,
  );
  const setOnboardingEmailConflict = useOnboardingFunnelStore(
    (s) => s.setOnboardingEmailConflict,
  );

  const getSubmission = useOnboardingFunnelStore((s) => s.getSubmissionObject);

  const activationOnce = useRef(false);

  useEffect(() => {
    activationOnce.current = false;
  }, [normalizedEmail]);

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      const sub = getSubmission(flowConfig);
      const onboardingChoices = {
        ...sub.answers,
        ...sub.inputs,
      } as Record<string, unknown>;
      const res = await baseAPI.createOnboardingActivation({
        email: emailTrim,
        onboardingChoices,
      });
      return res.data;
    },
    onSuccess: (res) => {
      setOnboardingActivation(res.activationId, res.email);
    },
    onError: (err: unknown) => {
      if (
        isAxiosError(err) &&
        err.response?.status === 409 &&
        (err.response?.data as { code?: string } | undefined)?.code ===
          "email_already_exists"
      ) {
        activationOnce.current = false;
        clearOnboardingActivation();
        setOnboardingEmailConflict(true);
        jumpToStepById("email");
        return;
      }
      message.error(
        "We couldn't prepare checkout. Please check your connection and try again.",
      );
    },
  });

  useEffect(() => {
    if (showResult) return;
    if (!emailOk) return;
    if (activationId && lockedEmail === normalizedEmail) return;
    if (activationOnce.current) return;
    if (isPending) return;
    activationOnce.current = true;
    mutate();
  }, [
    showResult,
    emailOk,
    normalizedEmail,
    activationId,
    lockedEmail,
    isPending,
    mutate,
  ]);

  useEffect(() => {
    setContinueButtonLoading(!showResult || (emailOk && !activationId));

    return () => setContinueButtonLoading(false);
  }, [setContinueButtonLoading, showResult, emailOk, activationId]);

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
