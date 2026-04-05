/**
 * @vitest-environment node
 *
 * Tests for the formData → answers transformation logic inside OnboardingAiFeedback.
 * Since @testing-library/react is not installed we test the pure logic in isolation.
 *
 * The component fires mutate({ answers }) on mount where `answers` is derived from
 * FunnelFormData: each step's selected entries become either a single string (when
 * exactly one option chosen) or a string array (multiple options chosen). Steps where
 * nothing is selected are omitted entirely.
 */
import { describe, it, expect } from "vitest";
import type { FunnelFormData } from "@/core/entities/funnel";

/**
 * Mirrors the transformation in OnboardingAiFeedback's useEffect exactly.
 */
function buildAnswers(
  formData: FunnelFormData,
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
    {},
  );
}

describe("OnboardingAiFeedback — formData to answers transformation", () => {
  it("maps a single selected option to a plain string", () => {
    const formData: FunnelFormData = {
      mood: { stressed: true, happy: false },
    };

    const answers = buildAnswers(formData);

    expect(answers).toEqual({ mood: "stressed" });
  });

  it("maps multiple selected options to an array", () => {
    const formData: FunnelFormData = {
      reasons: { work: true, sleep: true, family: false },
    };

    const answers = buildAnswers(formData);

    expect(answers).toEqual({ reasons: ["work", "sleep"] });
  });

  it("omits steps where no options are selected", () => {
    const formData: FunnelFormData = {
      mood: { stressed: false, happy: false },
      goal: { sleep: true },
    };

    const answers = buildAnswers(formData);

    expect(answers).not.toHaveProperty("mood");
    expect(answers).toEqual({ goal: "sleep" });
  });

  it("handles multiple steps with mixed selection counts", () => {
    const formData: FunnelFormData = {
      mood: { anxious: true, tired: false },
      goals: { sleep: true, focus: true, calm: false },
      empty: { a: false, b: false },
    };

    const answers = buildAnswers(formData);

    expect(answers).toEqual({
      mood: "anxious",
      goals: ["sleep", "focus"],
    });
    expect(answers).not.toHaveProperty("empty");
  });

  it("returns an empty object when all steps have nothing selected", () => {
    const formData: FunnelFormData = {
      step1: { a: false },
      step2: { b: false, c: false },
    };

    const answers = buildAnswers(formData);

    expect(answers).toEqual({});
  });

  it("returns an empty object for an empty formData", () => {
    const answers = buildAnswers({} as FunnelFormData);

    expect(answers).toEqual({});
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
