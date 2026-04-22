import type { MetricItemDto } from "@/generated-base-api/data-contracts";

export interface OnboardingSummaryStepRadarProps {
  metrics: MetricItemDto[];
  accentColors: string[];
}
