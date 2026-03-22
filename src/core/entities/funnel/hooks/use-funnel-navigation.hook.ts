import { useCallback, useMemo, useRef, useState } from "react";

import type {
  FunnelFlowConfig,
  FunnelFormData,
  FunnelInputData,
  FunnelOptionType,
  UtmParams,
} from "../types/funnel.types";
import { isOptionStep } from "../types/funnel.guards";
import { FunnelAnalytics } from "../services/analytics.service";
import { useFunnelAnalytics } from "./use-funnel-analytics.hook";

interface UseFunnelNavigationParams {
  config: FunnelFlowConfig;
  store: {
    currentIndex: number;
    formData: FunnelFormData;
    inputData: FunnelInputData;
    isCompleted: boolean;
    utm: UtmParams;
    funnelStartedAt: string | null;
    flowName: string;
    setCurrentIndex: (i: number) => void;
    updateFormData: (stepId: string, values: Record<string, boolean>) => void;
    updateInputData: (stepId: string, value: string) => void;
    complete: () => void;
    reset: () => void;
  };
  /** Delay in ms before auto-advancing on single-select options. Default: 200 */
  autoAdvanceDelay?: number;
}

export function useFunnelNavigation({
  config,
  store,
  autoAdvanceDelay = 200,
}: UseFunnelNavigationParams) {
  const { steps } = config;
  const {
    currentIndex,
    formData,
    inputData,
    setCurrentIndex,
    updateFormData,
    updateInputData,
    complete,
    utm,
    funnelStartedAt,
    flowName,
  } = store;

  const { getStepTimeSpent, trackCompletion } = useFunnelAnalytics({
    currentStep: steps[currentIndex],
    currentIndex,
    totalSteps: steps.length,
    flowName,
    utm,
    funnelStartedAt,
  });

  const [stepDirection, setStepDirection] = useState<"forward" | "backward">(
    "forward"
  );

  // Ref for setTimeout — always reads the latest index without stale closure
  const currentIndexRef = useRef(currentIndex);
  currentIndexRef.current = currentIndex;

  const currentStep = steps[currentIndex];
  const optionStep = isOptionStep(currentStep) ? currentStep : null;

  const navigate = useCallback(
    (toIndex: number, direction: "forward" | "backward") => {
      setStepDirection(direction);
      setCurrentIndex(toIndex);
    },
    [setCurrentIndex]
  );

  const onBack = useCallback(() => {
    if (currentIndex > 0) navigate(currentIndex - 1, "backward");
  }, [currentIndex, navigate]);

  const onContinue = useCallback(() => {
    const timeSpentMs = getStepTimeSpent();

    // Track checkable option steps before advancing
    if (optionStep?.options[0]?.type === "checkable") {
      const stepValues = formData[optionStep.id] ?? {};
      const selected = Object.keys(stepValues).filter((k) => stepValues[k]);
      FunnelAnalytics.trackStepCompleted({
        stepId: optionStep.id,
        stepType: "option",
        stepIndex: currentIndex,
        flowName,
        utm,
        selectedValues: selected,
        timeSpentMs,
        analyticsConfig: optionStep.analytics,
      });
    }

    const next = currentIndex + 1;
    if (next < steps.length) {
      navigate(next, "forward");
    } else {
      trackCompletion();
      complete();
    }
  }, [currentIndex, optionStep, formData, navigate, complete, steps.length, getStepTimeSpent, flowName, utm, trackCompletion]);

  const onChangeOption = useCallback(
    (stepId: string) =>
      (value: string, type: FunnelOptionType) => {
        const prev = formData[stepId] ?? {};
        let next: Record<string, boolean>;

        if (type === "default") {
          next = { [value]: true };
          const step = steps.find((s) => s.id === stepId);
          FunnelAnalytics.trackStepCompleted({
            stepId,
            stepType: "option",
            stepIndex: currentIndex,
            flowName,
            utm,
            selectedValues: [value],
            timeSpentMs: getStepTimeSpent(),
            analyticsConfig: step?.analytics,
          });
        } else {
          next = { ...prev, [value]: !prev[value] };
        }

        updateFormData(stepId, next);

        // Auto-advance for single-select after delay (allows selection animation)
        if (type === "default") {
          setTimeout(() => {
            const nextIndex = currentIndexRef.current + 1;
            if (nextIndex < steps.length) navigate(nextIndex, "forward");
          }, autoAdvanceDelay);
        }
      },
    [formData, updateFormData, navigate, steps, currentIndex, flowName, utm, getStepTimeSpent, autoAdvanceDelay]
  );

  const onChangeInput = useCallback(
    (stepId: string) => (value: string) => {
      updateInputData(stepId, value);
    },
    [updateInputData]
  );

  /** Continue button is disabled when checkable step has no selection */
  const isContinueDisabled = useMemo(() => {
    if (!optionStep || optionStep.options[0]?.type !== "checkable") return false;
    const stepValues = formData[optionStep.id] ?? {};
    return !Object.values(stepValues).some(Boolean);
  }, [optionStep, formData]);

  /**
   * Show Continue if:
   * - step doesn't have hideContinueButton
   * - step is not an auto-advance option step (default type)
   */
  const showContinueButton = useMemo(() => {
    if (currentStep?.hideContinueButton) return false;
    if (optionStep?.options[0]?.type === "default") return false;
    return true;
  }, [currentStep, optionStep]);

  /** Progress bar — show only on option steps */
  const isProgressStep = currentStep?.type === "option";

  const progress = useMemo(() => {
    if (!isProgressStep) return 0;
    const optionSteps = steps.filter((s) => s.type === "option");
    const optionIndex = optionSteps.findIndex((s) => s.id === currentStep.id);
    return Math.round(((optionIndex + 1) / optionSteps.length) * 100);
  }, [currentStep, isProgressStep, steps]);

  /** Stepper is hidden on the first step */
  const showStepper = currentIndex > 0;

  return {
    currentIndex,
    currentStep,
    stepDirection,
    formData,
    inputData,
    canGoBack: currentIndex > 0,
    showStepper,
    isProgressStep,
    isContinueDisabled,
    showContinueButton,
    progress,
    onChangeOption,
    onChangeInput,
    onContinue,
    onBack,
    complete,
  };
}
