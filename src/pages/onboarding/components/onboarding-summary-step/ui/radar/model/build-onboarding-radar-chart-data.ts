import type { MetricItemDto } from "@/generated-base-api/data-contracts";
import type { OnboardingRadarChartRow } from "./onboarding-radar-chart-data.types";

export function buildOnboardingRadarChartData(
  metrics: MetricItemDto[],
): OnboardingRadarChartRow[] {
  return metrics.map((m) => ({
    subject: m.label,
    value: m.value,
    ring100: 100,
    ring75: 75,
    ring50: 50,
    ring20: 20,
  }));
}
