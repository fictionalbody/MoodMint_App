/**
 * @vitest-environment node
 *
 * Tests for the formData → answers transformation logic used by OnboardingAiFeedback.
 * Since @testing-library/react is not installed we test the pure logic in isolation.
 *
 * The component fires mutate({ answers }) on mount where `answers` is derived from
 * FunnelFormData via formDataToAnswers: keys become human-readable step titles and
 * values become human-readable option labels. Steps where nothing is selected are
 * omitted entirely.
 */
import { describe, it, expect, vi } from "vitest";
import { formDataToAnswers } from "@/core/entities/funnel";
import type { AnyFunnelStep, FunnelFormData } from "@/core/entities/funnel";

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

const MOOD_STEP = makeOptionStep("mood", "How do you feel?", [
  { value: "stressed", label: "Stressed" },
  { value: "happy", label: "Happy" },
]);

const GOALS_STEP = makeOptionStep("goals", "What do you want to achieve?", [
  { value: "sleep", label: "Sleep better" },
  { value: "focus", label: "Improve focus" },
  { value: "calm", label: "Feel calmer" },
]);

const ALL_STEPS: AnyFunnelStep[] = [MOOD_STEP, GOALS_STEP];

// ── formDataToAnswers transformation ─────────────────────────────────────────

describe("OnboardingAiFeedback — formData to answers transformation", () => {
  it("maps a single selected option to a plain string using its label", () => {
    const formData: FunnelFormData = {
      mood: { stressed: true, happy: false },
    };

    const answers = formDataToAnswers(formData, ALL_STEPS);

    expect(answers).toEqual({ "How do you feel?": "Stressed" });
  });

  it("maps multiple selected options to an array of labels", () => {
    const formData: FunnelFormData = {
      goals: { sleep: true, focus: true, calm: false },
    };

    const answers = formDataToAnswers(formData, ALL_STEPS);

    expect(answers).toEqual({
      "What do you want to achieve?": ["Sleep better", "Improve focus"],
    });
  });

  it("omits steps where no options are selected", () => {
    const formData: FunnelFormData = {
      mood: { stressed: false, happy: false },
      goals: { sleep: true, focus: false, calm: false },
    };

    const answers = formDataToAnswers(formData, ALL_STEPS);

    expect(answers).not.toHaveProperty("How do you feel?");
    expect(answers).toEqual({ "What do you want to achieve?": "Sleep better" });
  });

  it("handles multiple steps with mixed selection counts", () => {
    const formData: FunnelFormData = {
      mood: { stressed: true, happy: false },
      goals: { sleep: true, focus: true, calm: false },
    };

    const answers = formDataToAnswers(formData, ALL_STEPS);

    expect(answers).toEqual({
      "How do you feel?": "Stressed",
      "What do you want to achieve?": ["Sleep better", "Improve focus"],
    });
  });

  it("returns an empty object when all steps have nothing selected", () => {
    const formData: FunnelFormData = {
      mood: { stressed: false, happy: false },
      goals: { sleep: false, focus: false, calm: false },
    };

    const answers = formDataToAnswers(formData, ALL_STEPS);

    expect(answers).toEqual({});
  });

  it("returns an empty object for an empty formData", () => {
    const answers = formDataToAnswers({}, ALL_STEPS);

    expect(answers).toEqual({});
  });

  it("falls back to raw stepId as key when step is not in the steps array", () => {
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

  it("falls back to raw option value when label is missing from the step", () => {
    const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const stepWithFewOptions = makeOptionStep("mood", "How do you feel?", [
      { value: "stressed", label: "Stressed" },
    ]);

    const formData: FunnelFormData = {
      mood: { stressed: true, unknown_value: true },
    };

    const answers = formDataToAnswers(formData, [stepWithFewOptions]);

    // unknown_value has no label — raw value preserved
    expect(answers).toEqual({
      "How do you feel?": ["Stressed", "unknown_value"],
    });
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining('value="unknown_value"')
    );

    consoleSpy.mockRestore();
  });
});

describe("OnboardingAiFeedback — title/description resolution", () => {
  /**
   * Mirrors: const title = data?.title || staticTitle
   *          const description = data?.description || staticDescription
   */
  function resolveContent(
    data: { title: string; description: string } | undefined,
    staticTitle: string,
    staticDescription: string,
  ) {
    return {
      title: data?.title || staticTitle,
      description: data?.description || staticDescription,
    };
  }

  it("shows AI content when data has non-empty title and description", () => {
    const data = { title: "AI Title", description: "AI Description" };

    const result = resolveContent(data, "Static Title", "Static Description");

    expect(result).toEqual({ title: "AI Title", description: "AI Description" });
  });

  it("falls back to static title when data.title is empty string", () => {
    const data = { title: "", description: "" };

    const result = resolveContent(data, "Static Title", "Static Description");

    expect(result).toEqual({
      title: "Static Title",
      description: "Static Description",
    });
  });

  it("falls back to static content when data is undefined (isPending)", () => {
    const result = resolveContent(undefined, "Static Title", "Static Description");

    expect(result).toEqual({
      title: "Static Title",
      description: "Static Description",
    });
  });

  it("uses static description when only description is empty", () => {
    const data = { title: "AI Title", description: "" };

    const result = resolveContent(data, "Static Title", "Static Description");

    expect(result).toEqual({
      title: "AI Title",
      description: "Static Description",
    });
  });
});
