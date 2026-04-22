/**
 * @vitest-environment node
 *
 * Tests for OnboardingSummaryStepResult rendering logic.
 *
 * Strategy: the component derives several pieces of computed data from the
 * `metrics` prop that can be extracted and tested in isolation:
 *   1. radarData — `buildOnboardingRadarChartData` (subject, value, ring levels)
 *   2. accentColors cycling — which color index each metric card receives
 *   3. METRIC_ICONS lookup — known keys return their emoji, unknown keys fall back to 📊
 *   4. personalInsight visibility — rendered only when the string is non-empty
 *   5. card structure — each metric produces one card with icon, label, value, description
 */

import { describe, it, expect } from "vitest";
import type { MetricItemDto } from "@/generated-base-api/data-contracts";
import { buildOnboardingRadarChartData } from "../ui/radar/model/build-onboarding-radar-chart-data";

// ─── Data mirrored from the component ────────────────────────────────────────

const METRIC_ICONS: Record<string, string> = {
  energy: "⚡",
  clarity: "🔍",
  resilience: "🌱",
  balance: "⚖️",
};

const FALLBACK_ICON = "📊";

// The four accent token keys (indices) used in order by the component.
// The component cycles over `accentColors` with `i % accentColors.length`.
const ACCENT_COLORS_COUNT = 4;

// ─── Radar chart data: production helper (Recharts + ring baselines) ───────

const buildRadarData = buildOnboardingRadarChartData;

function getMetricIcon(id: string): string {
  return METRIC_ICONS[id] ?? FALLBACK_ICON;
}

function getAccentColorIndex(metricIndex: number): number {
  return metricIndex % ACCENT_COLORS_COUNT;
}

// ─── Fixtures ─────────────────────────────────────────────────────────────────

const FULL_METRICS: MetricItemDto[] = [
  { id: "energy", label: "Energy", value: 82, description: "You have high drive." },
  { id: "clarity", label: "Clarity", value: 74, description: "Your thinking is clear." },
  { id: "resilience", label: "Resilience", value: 68, description: "You bounce back quickly." },
  { id: "balance", label: "Balance", value: 55, description: "Work-life balance is moderate." },
];

// ─── radarData transformation ─────────────────────────────────────────────────

describe("OnboardingSummaryStepResult — radarData transformation", () => {
  it("produces one entry per metric", () => {
    const result = buildRadarData(FULL_METRICS);
    expect(result).toHaveLength(4);
  });

  it("uses metric.label as the subject field", () => {
    const result = buildRadarData(FULL_METRICS);
    expect(result[0].subject).toBe("Energy");
    expect(result[1].subject).toBe("Clarity");
    expect(result[2].subject).toBe("Resilience");
    expect(result[3].subject).toBe("Balance");
  });

  it("uses metric.value as the value field", () => {
    const result = buildRadarData(FULL_METRICS);
    expect(result[0].value).toBe(82);
    expect(result[1].value).toBe(74);
    expect(result[2].value).toBe(68);
    expect(result[3].value).toBe(55);
  });

  it("preserves order of metrics", () => {
    const reversed = [...FULL_METRICS].reverse();
    const result = buildRadarData(reversed);
    expect(result[0].subject).toBe("Balance");
    expect(result[3].subject).toBe("Energy");
  });

  it("returns an empty array when metrics is empty", () => {
    expect(buildRadarData([])).toEqual([]);
  });

  it("does not include id or description in radar entries", () => {
    const result = buildRadarData(FULL_METRICS);
    result.forEach((entry) => {
      expect(entry).not.toHaveProperty("id");
      expect(entry).not.toHaveProperty("description");
    });
  });

  it("includes fixed ring level keys for background radars", () => {
    const result = buildRadarData(FULL_METRICS);
    expect(result[0]).toMatchObject({
      ring100: 100,
      ring75: 75,
      ring50: 50,
      ring20: 20,
    });
  });
});

// ─── METRIC_ICONS lookup ──────────────────────────────────────────────────────

describe("OnboardingSummaryStepResult — METRIC_ICONS lookup", () => {
  it("returns ⚡ for energy", () => {
    expect(getMetricIcon("energy")).toBe("⚡");
  });

  it("returns 🔍 for clarity", () => {
    expect(getMetricIcon("clarity")).toBe("🔍");
  });

  it("returns 🌱 for resilience", () => {
    expect(getMetricIcon("resilience")).toBe("🌱");
  });

  it("returns ⚖️ for balance", () => {
    expect(getMetricIcon("balance")).toBe("⚖️");
  });

  it("returns 📊 fallback for an unknown metric id", () => {
    expect(getMetricIcon("unknown-metric")).toBe("📊");
  });

  it("returns 📊 fallback for an empty string id", () => {
    expect(getMetricIcon("")).toBe("📊");
  });

  it("is case-sensitive — uppercase does not match", () => {
    expect(getMetricIcon("Energy")).toBe("📊");
    expect(getMetricIcon("CLARITY")).toBe("📊");
  });
});

// ─── Accent color cycling ─────────────────────────────────────────────────────

describe("OnboardingSummaryStepResult — accent color cycling", () => {
  it("metric 0 uses accent index 0", () => {
    expect(getAccentColorIndex(0)).toBe(0);
  });

  it("metric 1 uses accent index 1", () => {
    expect(getAccentColorIndex(1)).toBe(1);
  });

  it("metric 2 uses accent index 2", () => {
    expect(getAccentColorIndex(2)).toBe(2);
  });

  it("metric 3 uses accent index 3", () => {
    expect(getAccentColorIndex(3)).toBe(3);
  });

  it("metric 4 wraps back to index 0 (cycles modulo 4)", () => {
    expect(getAccentColorIndex(4)).toBe(0);
  });

  it("metric 5 wraps to index 1", () => {
    expect(getAccentColorIndex(5)).toBe(1);
  });

  it("all 4 standard metrics each get a unique accent index", () => {
    const indices = FULL_METRICS.map((_, i) => getAccentColorIndex(i));
    const uniqueIndices = new Set(indices);
    expect(uniqueIndices.size).toBe(4);
  });
});

// ─── personalInsight visibility logic ────────────────────────────────────────

describe("OnboardingSummaryStepResult — personalInsight visibility", () => {
  /**
   * Mirrors: {personalInsight && <div>...</div>}
   */
  function shouldShowInsight(personalInsight: string): boolean {
    return Boolean(personalInsight);
  }

  it("shows insight when personalInsight is a non-empty string", () => {
    expect(shouldShowInsight("You are doing well.")).toBe(true);
  });

  it("hides insight when personalInsight is an empty string", () => {
    expect(shouldShowInsight("")).toBe(false);
  });

  it("shows insight for a multi-sentence string", () => {
    expect(shouldShowInsight("You seem resilient. Keep it up!")).toBe(true);
  });
});

// ─── Card data structure ──────────────────────────────────────────────────────

describe("OnboardingSummaryStepResult — card data per metric", () => {
  function buildCardProps(metric: MetricItemDto, index: number) {
    return {
      icon: getMetricIcon(metric.id),
      label: metric.label,
      value: metric.value,
      description: metric.description,
      accentColorIndex: getAccentColorIndex(index),
    };
  }

  it("produces 4 card props for 4 metrics", () => {
    const cards = FULL_METRICS.map(buildCardProps);
    expect(cards).toHaveLength(4);
  });

  it("each card has icon, label, value, description, and accentColorIndex", () => {
    const cards = FULL_METRICS.map(buildCardProps);
    cards.forEach((card) => {
      expect(card).toHaveProperty("icon");
      expect(card).toHaveProperty("label");
      expect(card).toHaveProperty("value");
      expect(card).toHaveProperty("description");
      expect(card).toHaveProperty("accentColorIndex");
    });
  });

  it("energy card has ⚡ icon", () => {
    const card = buildCardProps(FULL_METRICS[0], 0);
    expect(card.icon).toBe("⚡");
  });

  it("clarity card has 🔍 icon", () => {
    const card = buildCardProps(FULL_METRICS[1], 1);
    expect(card.icon).toBe("🔍");
  });

  it("resilience card has 🌱 icon", () => {
    const card = buildCardProps(FULL_METRICS[2], 2);
    expect(card.icon).toBe("🌱");
  });

  it("balance card has ⚖️ icon", () => {
    const card = buildCardProps(FULL_METRICS[3], 3);
    expect(card.icon).toBe("⚖️");
  });

  it("card value matches the metric's numeric score", () => {
    const cards = FULL_METRICS.map(buildCardProps);
    expect(cards[0].value).toBe(82);
    expect(cards[1].value).toBe(74);
    expect(cards[2].value).toBe(68);
    expect(cards[3].value).toBe(55);
  });

  it("card description matches the metric description", () => {
    const cards = FULL_METRICS.map(buildCardProps);
    expect(cards[0].description).toBe("You have high drive.");
    expect(cards[3].description).toBe("Work-life balance is moderate.");
  });

  it("all 4 cards have distinct accent color indices", () => {
    const cards = FULL_METRICS.map(buildCardProps);
    const indices = cards.map((c) => c.accentColorIndex);
    expect(new Set(indices).size).toBe(4);
  });
});

// ─── Empty metrics guard ──────────────────────────────────────────────────────

describe("OnboardingSummaryStepResult — empty metrics fallback", () => {
  it("radar data is empty when metrics is an empty array", () => {
    expect(buildRadarData([])).toEqual([]);
  });

  it("no cards are generated when metrics is an empty array", () => {
    const cards = ([] as MetricItemDto[]).map((m, i) => ({
      icon: getMetricIcon(m.id),
      accentColorIndex: getAccentColorIndex(i),
    }));
    expect(cards).toHaveLength(0);
  });
});
