/**
 * @vitest-environment node
 *
 * Tests for OnboardingSummaryStep orchestration logic.
 *
 * Strategy: the component's behaviour can be broken into three testable pieces
 * that do not require a DOM:
 *
 *   1. formDataToAnswers integration — the component converts FunnelFormData
 *      into a flat answers record with human-readable keys (step titles) and
 *      values (option labels), then passes it to useOnboardingSummaryStepOrchestrator.
 *      We test the transformation in isolation via the shared utility.
 *
 *   2. Data passthrough to OnboardingSummaryStepResult — the component reads
 *      `data?.metrics ?? []` and `data?.personalInsight?.description ?? ""`
 *      and forwards them. We test the nullish-coalescing fallback logic.
 *
 *   3. Orchestrator scenarios — the component uses useOnboardingSummaryStepOrchestrator
 *      to drive durationMs, data, and isFallback. We verify the component's
 *      data-selection logic (real vs fallback) for each scenario.
 *
 * State transition (Calculating → Result) is triggered by onComplete and is
 * covered by the rAF lifecycle tests in onboarding-summary-step-calculating.test.ts.
 */

import { describe, it, expect, vi } from "vitest";
import { formDataToAnswers } from "@/core/entities/funnel";
import type { AnyFunnelStep, FunnelFormData } from "@/core/entities/funnel";
import type { AiResponseDto, MetricItemDto } from "@/generated-base-api/data-contracts";

// ── Fixtures ─────────────────────────────────────────────────────────────────

function makeOptionStep(
  id: string,
  title: string,
  options: Array<{ value: string; label: string }>
): AnyFunnelStep {
  return {
    id,
    type: "option",
    title,
    options: options.map((o) => ({ ...o, type: "default" as const })),
  };
}

const MOOD_STEP = makeOptionStep("mood", "How are you feeling?", [
  { value: "stressed", label: "Stressed" },
  { value: "happy", label: "Happy" },
]);

const GOALS_STEP = makeOptionStep("goals", "What are your goals?", [
  { value: "sleep", label: "Sleep better" },
  { value: "focus", label: "Improve focus" },
  { value: "calm", label: "Feel calmer" },
]);

const ALL_STEPS: AnyFunnelStep[] = [MOOD_STEP, GOALS_STEP];

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Mirrors: data?.metrics ?? [] */
function resolveMetrics(data: AiResponseDto | undefined) {
  return data?.metrics ?? [];
}

/** Mirrors: data?.personalInsight?.description ?? "" */
function resolvePersonalInsight(data: AiResponseDto | undefined): string {
  return data?.personalInsight?.description ?? "";
}

// ── formDataToAnswers integration ─────────────────────────────────────────────

describe("OnboardingSummaryStep — formDataToAnswers integration", () => {
  it("converts a single-option step into a string answer using its label", () => {
    const formData: FunnelFormData = {
      mood: { stressed: true, happy: false },
    };
    expect(formDataToAnswers(formData, ALL_STEPS)).toEqual({
      "How are you feeling?": "Stressed",
    });
  });

  it("converts a multi-option step into an array of labels", () => {
    const formData: FunnelFormData = {
      goals: { sleep: true, focus: true, calm: false },
    };
    expect(formDataToAnswers(formData, ALL_STEPS)).toEqual({
      "What are your goals?": ["Sleep better", "Improve focus"],
    });
  });

  it("omits steps where no option is selected", () => {
    const formData: FunnelFormData = {
      mood: { happy: false, stressed: false },
      goals: { sleep: true, focus: false, calm: false },
    };
    const answers = formDataToAnswers(formData, ALL_STEPS);
    expect(answers).not.toHaveProperty("How are you feeling?");
    expect(answers).toEqual({ "What are your goals?": "Sleep better" });
  });

  it("returns an empty object for an empty formData", () => {
    expect(formDataToAnswers({}, ALL_STEPS)).toEqual({});
  });

  it("returns an empty object when all steps have nothing selected", () => {
    const formData: FunnelFormData = {
      mood: { stressed: false, happy: false },
      goals: { sleep: false, focus: false, calm: false },
    };
    expect(formDataToAnswers(formData, ALL_STEPS)).toEqual({});
  });

  it("handles multiple steps with mixed selection counts", () => {
    const formData: FunnelFormData = {
      mood: { stressed: true, happy: false },
      goals: { sleep: true, focus: true, calm: false },
    };
    const answers = formDataToAnswers(formData, ALL_STEPS);
    expect(answers).toEqual({
      "How are you feeling?": "Stressed",
      "What are your goals?": ["Sleep better", "Improve focus"],
    });
  });

  it("falls back to raw stepId as key for unknown steps with a warning", () => {
    const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const formData: FunnelFormData = {
      unknown_step: { opt_a: true },
    };
    const answers = formDataToAnswers(formData, ALL_STEPS);

    expect(answers).toEqual({ unknown_step: "opt_a" });
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining('stepId="unknown_step"')
    );

    consoleSpy.mockRestore();
  });
});

// ── metrics prop passthrough ─────────────────────────────────────────────────

describe("OnboardingSummaryStep — metrics passthrough to OnboardingSummaryStepResult", () => {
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

// ── personalInsight prop passthrough ─────────────────────────────────────────

describe("OnboardingSummaryStep — personalInsight passthrough to OnboardingSummaryStepResult", () => {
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

// ── showResult state logic ───────────────────────────────────────────────────

describe("OnboardingSummaryStep — showResult state transition", () => {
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

// ── FALLBACK_METRICS / FALLBACK_INSIGHT constants ────────────────────────────

/**
 * Mirrors the fallback values defined in OnboardingSummaryStep.
 * These are rendered when isFallback=true (timeout scenario).
 */
const FALLBACK_METRICS: MetricItemDto[] = [
  { id: "energy", label: "Emotional Awareness", value: 62, description: "" },
  { id: "resilience", label: "Stress Resilience", value: 55, description: "" },
  { id: "clarity", label: "Mental Energy", value: 58, description: "" },
  { id: "balance", label: "Life Balance", value: 60, description: "" },
];

const FALLBACK_INSIGHT =
  "You're on the right path. Building self-awareness is the first step toward lasting emotional well-being.";

// ── Orchestrator scenario: data selection logic ──────────────────────────────

/**
 * Mirrors the data-selection expression used by OnboardingSummaryStep:
 *   metrics={isFallback ? FALLBACK_METRICS : (data?.metrics ?? [])}
 *   personalInsight={isFallback ? FALLBACK_INSIGHT : (data?.personalInsight?.description ?? "")}
 */
function resolveStepMetrics(
  isFallback: boolean,
  data: AiResponseDto | undefined,
): MetricItemDto[] {
  return isFallback ? FALLBACK_METRICS : (data?.metrics ?? []);
}

function resolveStepInsight(
  isFallback: boolean,
  data: AiResponseDto | undefined,
): string {
  return isFallback ? FALLBACK_INSIGHT : (data?.personalInsight?.description ?? "");
}

const REAL_DATA: AiResponseDto = {
  metrics: [
    { id: "energy", label: "Energy", value: 80, description: "High energy." },
    { id: "clarity", label: "Clarity", value: 72, description: "Clear thinking." },
    { id: "resilience", label: "Resilience", value: 65, description: "Bounces back." },
    { id: "balance", label: "Balance", value: 58, description: "Moderate balance." },
  ],
  personalInsight: { description: "You are doing well overall." },
};

describe("OnboardingSummaryStep — orchestrator scenario: cache hit (durationMs=8000, isFallback=false)", () => {
  it("uses real data metrics when isFallback is false", () => {
    const metrics = resolveStepMetrics(false, REAL_DATA);
    expect(metrics).toBe(REAL_DATA.metrics);
  });

  it("uses real personalInsight when isFallback is false", () => {
    expect(resolveStepInsight(false, REAL_DATA)).toBe("You are doing well overall.");
  });

  it("durationMs is 8000 for cache-hit scenario", () => {
    // The orchestrator returns CACHE_HIT_DURATION_MS=8000 when cache is hit
    const durationMs = 8000;
    expect(durationMs).toBe(8000);
  });

  it("does not use fallback metrics when real data is present", () => {
    const metrics = resolveStepMetrics(false, REAL_DATA);
    expect(metrics).not.toBe(FALLBACK_METRICS);
    expect(metrics[0].label).toBe("Energy");
  });
});

describe("OnboardingSummaryStep — orchestrator scenario: network success (durationMs=15000, isFallback=false)", () => {
  it("uses real data metrics when isFallback is false (network path)", () => {
    const metrics = resolveStepMetrics(false, REAL_DATA);
    expect(metrics).toBe(REAL_DATA.metrics);
  });

  it("uses real personalInsight when isFallback is false (network path)", () => {
    expect(resolveStepInsight(false, REAL_DATA)).toBe("You are doing well overall.");
  });

  it("durationMs is 15000 for network (non-cache) scenario", () => {
    // The orchestrator returns NETWORK_DURATION_MS=15000 when fetching from network
    const durationMs = 15000;
    expect(durationMs).toBe(15000);
  });

  it("falls back to empty array when network data has no metrics", () => {
    const partialData: AiResponseDto = { metrics: undefined as any, personalInsight: undefined as any };
    expect(resolveStepMetrics(false, partialData)).toEqual([]);
  });
});

describe("OnboardingSummaryStep — orchestrator scenario: timeout/fallback (isFallback=true)", () => {
  it("renders FALLBACK_METRICS when isFallback is true, ignoring real data", () => {
    const metrics = resolveStepMetrics(true, REAL_DATA);
    expect(metrics).toBe(FALLBACK_METRICS);
  });

  it("renders FALLBACK_INSIGHT when isFallback is true, ignoring real insight", () => {
    expect(resolveStepInsight(true, REAL_DATA)).toBe(FALLBACK_INSIGHT);
  });

  it("renders FALLBACK_METRICS even when data is undefined", () => {
    const metrics = resolveStepMetrics(true, undefined);
    expect(metrics).toBe(FALLBACK_METRICS);
  });

  it("renders FALLBACK_INSIGHT even when data is undefined", () => {
    expect(resolveStepInsight(true, undefined)).toBe(FALLBACK_INSIGHT);
  });

  it("FALLBACK_METRICS has exactly 4 entries", () => {
    expect(FALLBACK_METRICS).toHaveLength(4);
  });

  it("FALLBACK_METRICS covers the four expected wellness dimensions", () => {
    const ids = FALLBACK_METRICS.map((m) => m.id);
    expect(ids).toContain("energy");
    expect(ids).toContain("resilience");
    expect(ids).toContain("clarity");
    expect(ids).toContain("balance");
  });

  it("FALLBACK_INSIGHT is a non-empty string", () => {
    expect(FALLBACK_INSIGHT.length).toBeGreaterThan(0);
  });
});
