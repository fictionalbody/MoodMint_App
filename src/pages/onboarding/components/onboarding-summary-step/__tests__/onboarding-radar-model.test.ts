/**
 * @vitest-environment node
 */
import { describe, it, expect } from "vitest";
import type { GlobalToken } from "antd";
import type { MetricItemDto } from "@/generated-base-api/data-contracts";
import { buildOnboardingRadarAriaLabel } from "../ui/radar/model/build-onboarding-radar-aria-label";
import { buildOnboardingRadarChartData } from "../ui/radar/model/build-onboarding-radar-chart-data";
import { pickOnboardingRadarAccent } from "../ui/radar/pick-onboarding-radar-accent.util";

const tokenStub = { colorPrimary: "#1677ff" } as GlobalToken;

const SAMPLE: MetricItemDto[] = [
  { id: "a", label: "Energy", value: 50, description: "d" },
  { id: "b", label: "Calm", value: 40, description: "d" },
];

describe("buildOnboardingRadarChartData", () => {
  it("maps metrics to recharts row shape with ring series", () => {
    const rows = buildOnboardingRadarChartData(SAMPLE);
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({
      subject: "Energy",
      value: 50,
      ring100: 100,
      ring75: 75,
      ring50: 50,
      ring20: 20,
    });
  });

  it("returns empty for empty input", () => {
    expect(buildOnboardingRadarChartData([])).toEqual([]);
  });
});

describe("buildOnboardingRadarAriaLabel", () => {
  it("builds a sentence with labels and values", () => {
    const label = buildOnboardingRadarAriaLabel(SAMPLE);
    expect(label).toContain("Mental profile radar");
    expect(label).toContain("Energy: 50 of 100");
    expect(label).toContain("Calm: 40 of 100");
  });

  it("returns empty string for no metrics", () => {
    expect(buildOnboardingRadarAriaLabel([])).toBe("");
  });
});

describe("pickOnboardingRadarAccent", () => {
  it("uses token when accent list is empty", () => {
    expect(pickOnboardingRadarAccent([], 0, tokenStub)).toBe(
      tokenStub.colorPrimary,
    );
  });

  it("cycles through accent list", () => {
    const colors = ["#a", "#b"];
    expect(pickOnboardingRadarAccent(colors, 0, tokenStub)).toBe("#a");
    expect(pickOnboardingRadarAccent(colors, 1, tokenStub)).toBe("#b");
    expect(pickOnboardingRadarAccent(colors, 2, tokenStub)).toBe("#a");
  });
});
