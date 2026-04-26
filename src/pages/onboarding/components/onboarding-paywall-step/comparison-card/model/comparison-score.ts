import type { MetricItemDto } from "@/generated-base-api/data-contracts";

const GOAL_SCORE_FLOOR = 85;
const GOAL_SCORE_UPLIFT = 25;

export interface ComparisonScore {
  now: number;
  goal: number;
}

export function calculateAverageMetricScore(
  metrics?: MetricItemDto[],
): number | null {
  if (!metrics || metrics.length === 0) return null;

  const total = metrics.reduce((sum, metric) => sum + metric.value, 0);
  return Math.round(total / metrics.length);
}

export function buildComparisonScore(
  metrics?: MetricItemDto[],
): ComparisonScore | undefined {
  const now = calculateAverageMetricScore(metrics);
  if (now === null) return undefined;

  return {
    now,
    goal: Math.min(100, Math.max(now + GOAL_SCORE_UPLIFT, GOAL_SCORE_FLOOR)),
  };
}
