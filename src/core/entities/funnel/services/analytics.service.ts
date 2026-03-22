import * as amplitude from "@amplitude/analytics-browser";

import type { StepAnalyticsConfig, UtmParams } from "../types/funnel.types";

interface BaseEventParams {
  stepId: string;
  stepType: string;
  stepIndex: number;
  flowName: string;
  utm: UtmParams;
}

interface StepViewedParams extends BaseEventParams {
  totalSteps: number;
  analyticsConfig?: StepAnalyticsConfig;
}

interface StepCompletedParams extends BaseEventParams {
  selectedValues?: string[];
  timeSpentMs: number;
  analyticsConfig?: StepAnalyticsConfig;
}

interface FunnelAbandonedParams extends BaseEventParams {
  totalSteps: number;
  timeSpentMs: number;
}

interface FunnelCompletedParams {
  flowName: string;
  utm: UtmParams;
  totalTimeMs: number;
  totalSteps: number;
}

function flatUtm(utm: UtmParams): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(utm)) {
    if (value) result[key] = value;
  }
  return result;
}

/**
 * Funnel analytics service.
 * Wraps Amplitude and provides structured event tracking.
 *
 * Global events fire automatically:
 * - funnel_step_viewed
 * - funnel_step_completed
 * - funnel_abandoned
 * - funnel_completed
 *
 * Per-step custom events (viewEvent, completeEvent) fire IN ADDITION to globals.
 */
export const FunnelAnalytics = {
  trackStepViewed(params: StepViewedParams): void {
    const base = {
      step_id: params.stepId,
      step_type: params.stepType,
      step_index: params.stepIndex,
      total_steps: params.totalSteps,
      flow_name: params.flowName,
      ...flatUtm(params.utm),
      ...params.analyticsConfig?.customProps,
    };

    amplitude.track("funnel_step_viewed", base);

    if (params.analyticsConfig?.viewEvent) {
      amplitude.track(params.analyticsConfig.viewEvent, base);
    }
  },

  trackStepCompleted(params: StepCompletedParams): void {
    const base = {
      step_id: params.stepId,
      step_type: params.stepType,
      step_index: params.stepIndex,
      flow_name: params.flowName,
      selected_values: params.selectedValues ?? [],
      time_spent_ms: params.timeSpentMs,
      ...flatUtm(params.utm),
      ...params.analyticsConfig?.customProps,
    };

    amplitude.track("funnel_step_completed", base);

    if (params.analyticsConfig?.completeEvent) {
      amplitude.track(params.analyticsConfig.completeEvent, base);
    }
  },

  trackFunnelAbandoned(params: FunnelAbandonedParams): void {
    amplitude.track("funnel_abandoned", {
      step_id: params.stepId,
      step_type: params.stepType,
      step_index: params.stepIndex,
      total_steps: params.totalSteps,
      flow_name: params.flowName,
      time_spent_ms: params.timeSpentMs,
      ...flatUtm(params.utm),
    });
  },

  trackFunnelCompleted(params: FunnelCompletedParams): void {
    amplitude.track("funnel_completed", {
      flow_name: params.flowName,
      total_time_ms: params.totalTimeMs,
      total_steps: params.totalSteps,
      ...flatUtm(params.utm),
    });
  },
};
