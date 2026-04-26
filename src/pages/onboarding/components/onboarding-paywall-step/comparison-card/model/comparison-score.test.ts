import { describe, expect, it } from "vitest";
import type { MetricItemDto } from "@/generated-base-api/data-contracts";
import {
  buildComparisonScore,
  calculateAverageMetricScore,
} from "./comparison-score";

const METRICS: MetricItemDto[] = [
  { id: "energy", label: "Energy", value: 70, description: "Good energy." },
  { id: "clarity", label: "Clarity", value: 65, description: "Clear mind." },
  { id: "resilience", label: "Resilience", value: 60, description: "Resilient." },
  { id: "balance", label: "Balance", value: 55, description: "Balanced." },
];

describe("comparison score", () => {
  it("calculates the rounded average metric score", () => {
    expect(calculateAverageMetricScore(METRICS)).toBe(63);
  });

  it("returns null when metrics are missing", () => {
    expect(calculateAverageMetricScore()).toBeNull();
    expect(calculateAverageMetricScore([])).toBeNull();
  });

  it("builds now and goal scores from summary metrics", () => {
    expect(buildComparisonScore(METRICS)).toEqual({ now: 63, goal: 88 });
  });

  it("keeps the goal score within 100", () => {
    const highMetrics = METRICS.map((metric) => ({ ...metric, value: 90 }));

    expect(buildComparisonScore(highMetrics)).toEqual({ now: 90, goal: 100 });
  });

  it("uses an aspirational floor for low current scores", () => {
    const lowMetrics = METRICS.map((metric) => ({ ...metric, value: 35 }));

    expect(buildComparisonScore(lowMetrics)).toEqual({ now: 35, goal: 85 });
  });
});
