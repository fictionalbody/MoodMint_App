import type { MetricItemDto } from "@/generated-base-api/data-contracts";

/**
 * Verbose label for the radar as a single graphic (Web Interface Guidelines / SR).
 */
export function buildOnboardingRadarAriaLabel(metrics: MetricItemDto[]): string {
  if (metrics.length === 0) {
    return "";
  }
  const parts = metrics.map((m) => `${m.label}: ${m.value} of 100`);
  return `Mental profile radar. ${parts.join(". ")}.`;
}
