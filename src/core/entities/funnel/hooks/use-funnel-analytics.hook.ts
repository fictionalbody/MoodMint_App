import { useCallback, useEffect, useRef } from "react";

import type { AnyFunnelStep, UtmParams } from "../types/funnel.types";
import { FunnelAnalytics } from "../services/analytics.service";

interface UseFunnelAnalyticsParams {
  currentStep: AnyFunnelStep;
  currentIndex: number;
  totalSteps: number;
  flowName: string;
  utm: UtmParams;
  funnelStartedAt: string | null;
}

/**
 * Manages analytics lifecycle for funnel steps:
 * - Fires `funnel_step_viewed` on each step change
 * - Tracks time spent on each step
 * - Fires `funnel_abandoned` on page close / unmount
 */
export function useFunnelAnalytics({
  currentStep,
  currentIndex,
  totalSteps,
  flowName,
  utm,
  funnelStartedAt,
}: UseFunnelAnalyticsParams) {
  const stepEnteredAt = useRef<number>(Date.now());
  const currentIndexRef = useRef(currentIndex);
  const currentStepRef = useRef(currentStep);
  currentIndexRef.current = currentIndex;
  currentStepRef.current = currentStep;

  // Track step viewed on index change
  useEffect(() => {
    stepEnteredAt.current = Date.now();

    FunnelAnalytics.trackStepViewed({
      stepId: currentStep.id,
      stepType: currentStep.type,
      stepIndex: currentIndex,
      totalSteps,
      flowName,
      utm,
      analyticsConfig: currentStep.analytics,
    });
  }, [currentIndex]);

  // Abandon tracking on unmount + beforeunload
  useEffect(() => {
    const handleBeforeUnload = () => {
      FunnelAnalytics.trackFunnelAbandoned({
        stepId: currentStepRef.current.id,
        stepType: currentStepRef.current.type,
        stepIndex: currentIndexRef.current,
        totalSteps,
        flowName,
        utm,
        timeSpentMs: Date.now() - stepEnteredAt.current,
      });
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [totalSteps, flowName, utm]);

  /** Get time spent on current step (call before advancing) */
  const getStepTimeSpent = useCallback(
    () => Date.now() - stepEnteredAt.current,
    []
  );

  /** Track funnel completion */
  const trackCompletion = useCallback(() => {
    const totalTimeMs = funnelStartedAt
      ? Date.now() - new Date(funnelStartedAt).getTime()
      : 0;

    FunnelAnalytics.trackFunnelCompleted({
      flowName,
      utm,
      totalTimeMs,
      totalSteps,
    });
  }, [flowName, utm, totalSteps, funnelStartedAt]);

  return { getStepTimeSpent, trackCompletion };
}
