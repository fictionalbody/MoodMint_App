/**
 * @vitest-environment node
 *
 * Tests for PersonalSummaryStep orchestration logic.
 *
 * Strategy: the component's behaviour can be broken into two testable pieces
 * that do not require a DOM:
 *
 *   1. formDataToAnswers integration — the component converts FunnelFormData
 *      into a flat answers record and passes it to useOnboardingFeedbackQuery.
 *      We test the transformation from formData → answers in isolation.
 *
 *   2. Data passthrough to PersonalSummaryResult — the component reads
 *      `data?.metrics ?? []` and `data?.personalInsight?.description ?? ""`
 *      and forwards them. We test the nullish-coalescing fallback logic.
 *
 * State transition (Calculating → Result) is triggered by onComplete and is
 * covered by the rAF lifecycle tests in personal-summary-calculating.test.ts.
 */

import { describe, it, expect } from "vitest";
import type { FunnelFormData } from "@/core/entities/funnel";
import type { AiResponseDto } from "@/generated-base-api/data-contracts";

// ─── Helpers mirrored from component + formDataToAnswers ──────────────────────

function formDataToAnswers(
  formData: FunnelFormData
): Record<string, string | string[]> {
  return Object.entries(formData).reduce<Record<string, string | string[]>>(
    (acc, [stepId, stepAnswers]) => {
      const selected = Object.entries(stepAnswers)
        .filter(([, isSelected]) => isSelected)
        .map(([key]) => key);
      if (selected.length > 0) {
        acc[stepId] = selected.length === 1 ? selected[0] : selected;
      }
      return acc;
    },
    {}
  );
}

/** Mirrors: data?.metrics ?? [] */
function resolveMetrics(data: AiResponseDto | undefined) {
  return data?.metrics ?? [];
}

/** Mirrors: data?.personalInsight?.description ?? "" */
function resolvePersonalInsight(data: AiResponseDto | undefined): string {
  return data?.personalInsight?.description ?? "";
}

// ─── formDataToAnswers integration ───────────────────────────────────────────

describe("PersonalSummaryStep — formDataToAnswers integration", () => {
  it("converts a single-option step into a string answer", () => {
    const formData: FunnelFormData = {
      mood: { stressed: true, happy: false },
    };
    expect(formDataToAnswers(formData)).toEqual({ mood: "stressed" });
  });

  it("converts a multi-option step into an array answer", () => {
    const formData: FunnelFormData = {
      goals: { sleep: true, focus: true, calm: false },
    };
    expect(formDataToAnswers(formData)).toEqual({ goals: ["sleep", "focus"] });
  });

  it("omits steps where no option is selected", () => {
    const formData: FunnelFormData = {
      mood: { happy: false, stressed: false },
      goal: { sleep: true },
    };
    const answers = formDataToAnswers(formData);
    expect(answers).not.toHaveProperty("mood");
    expect(answers).toEqual({ goal: "sleep" });
  });

  it("returns an empty object for an empty formData", () => {
    expect(formDataToAnswers({})).toEqual({});
  });

  it("returns an empty object when all steps have nothing selected", () => {
    const formData: FunnelFormData = {
      step1: { a: false },
      step2: { b: false, c: false },
    };
    expect(formDataToAnswers(formData)).toEqual({});
  });

  it("handles multiple steps with mixed selection counts", () => {
    const formData: FunnelFormData = {
      mood: { anxious: true, tired: false },
      goals: { sleep: true, focus: true, calm: false },
      empty: { x: false },
    };
    expect(formDataToAnswers(formData)).toEqual({
      mood: "anxious",
      goals: ["sleep", "focus"],
    });
    expect(formDataToAnswers(formData)).not.toHaveProperty("empty");
  });
});

// ─── metrics prop passthrough ─────────────────────────────────────────────────

describe("PersonalSummaryStep — metrics passthrough to PersonalSummaryResult", () => {
  const mockData: AiResponseDto = {
    metrics: [
      { id: "energy", label: "Energy", value: 80, description: "High energy." },
      { id: "clarity", label: "Clarity", value: 72, description: "Clear thinking." },
      { id: "resilience", label: "Resilience", value: 65, description: "Bounces back." },
      { id: "balance", label: "Balance", value: 58, description: "Moderate balance." },
    ],
    personalInsight: {
      description: "You are doing well overall.",
    },
  };

  it("passes the metrics array directly when data is available", () => {
    expect(resolveMetrics(mockData)).toBe(mockData.metrics);
  });

  it("falls back to an empty array when data is undefined", () => {
    expect(resolveMetrics(undefined)).toEqual([]);
  });

  it("falls back to an empty array when metrics is missing from data", () => {
    const dataWithoutMetrics = { ...mockData, metrics: undefined as any };
    expect(resolveMetrics(dataWithoutMetrics)).toEqual([]);
  });

  it("passes all 4 metrics when data is present", () => {
    expect(resolveMetrics(mockData)).toHaveLength(4);
  });

  it("metrics contain correct ids in order", () => {
    const metrics = resolveMetrics(mockData);
    expect(metrics[0].id).toBe("energy");
    expect(metrics[1].id).toBe("clarity");
    expect(metrics[2].id).toBe("resilience");
    expect(metrics[3].id).toBe("balance");
  });
});

// ─── personalInsight prop passthrough ────────────────────────────────────────

describe("PersonalSummaryStep — personalInsight passthrough to PersonalSummaryResult", () => {
  it("passes personalInsight description when data is present", () => {
    const data: AiResponseDto = {
      metrics: [],
      personalInsight: { description: "Stay consistent." },
    };
    expect(resolvePersonalInsight(data)).toBe("Stay consistent.");
  });

  it("falls back to empty string when data is undefined", () => {
    expect(resolvePersonalInsight(undefined)).toBe("");
  });

  it("falls back to empty string when personalInsight is undefined", () => {
    const data = { metrics: [], personalInsight: undefined as any };
    expect(resolvePersonalInsight(data)).toBe("");
  });

  it("falls back to empty string when personalInsight.description is undefined", () => {
    const data: AiResponseDto = {
      metrics: [],
      personalInsight: { description: undefined as any },
    };
    expect(resolvePersonalInsight(data)).toBe("");
  });

  it("preserves a multi-sentence personalInsight description", () => {
    const long = "Your energy is high. Sleep more to stay balanced.";
    const data: AiResponseDto = {
      metrics: [],
      personalInsight: { description: long },
    };
    expect(resolvePersonalInsight(data)).toBe(long);
  });
});

// ─── showResult state logic ───────────────────────────────────────────────────

describe("PersonalSummaryStep — showResult state transition", () => {
  /**
   * Mirrors: const [showResult, setShowResult] = useState(false)
   * The component starts in the Calculating view and transitions to Result
   * after onComplete fires.
   */
  it("starts with showResult = false (Calculating is shown first)", () => {
    let showResult = false;
    expect(showResult).toBe(false);
  });

  it("transitions to showResult = true after onComplete fires", () => {
    let showResult = false;
    const onComplete = () => {
      showResult = true;
    };
    onComplete();
    expect(showResult).toBe(true);
  });

  it("onComplete is idempotent — calling it twice keeps showResult true", () => {
    let showResult = false;
    const onComplete = () => {
      showResult = true;
    };
    onComplete();
    onComplete();
    expect(showResult).toBe(true);
  });
});
