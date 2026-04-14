/**
 * @vitest-environment node
 *
 * Unit tests for formDataToAnswers.
 *
 * Verifies that the utility converts FunnelFormData into a flat answers record
 * using human-readable step titles as keys and option labels as values.
 * Falls back to raw stepId / option value when the corresponding step or option
 * cannot be found, and emits a console.warn in each case.
 */
import { describe, it, expect, vi } from "vitest";
import { formDataToAnswers } from "./formDataToAnswers";
import type { AnyFunnelStep, FunnelFormData } from "../types/funnel.types";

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

const ACHIEVE_STEP = makeOptionStep(
  "achieve",
  "What do you want to achieve?",
  [
    { value: "stop_procrastinating", label: "Stop procrastinating" },
    { value: "less_overwhelmed", label: "Feel less overwhelmed" },
    { value: "better_sleep", label: "Sleep better" },
  ]
);

const MOOD_STEP = makeOptionStep("mood", "How do you feel?", [
  { value: "stressed", label: "Stressed" },
  { value: "happy", label: "Happy" },
]);

const ALL_STEPS: AnyFunnelStep[] = [ACHIEVE_STEP, MOOD_STEP];

// ── Core transformation ────────────────────────────────────────────────────────

describe("formDataToAnswers — core transformation", () => {
  it("uses step title as key and option label as value for a single selection", () => {
    const formData: FunnelFormData = {
      achieve: { stop_procrastinating: true, less_overwhelmed: false },
    };

    expect(formDataToAnswers(formData, ALL_STEPS)).toEqual({
      "What do you want to achieve?": "Stop procrastinating",
    });
  });

  it("uses step title as key and array of labels for multiple selections", () => {
    const formData: FunnelFormData = {
      achieve: { stop_procrastinating: true, less_overwhelmed: true, better_sleep: false },
    };

    expect(formDataToAnswers(formData, ALL_STEPS)).toEqual({
      "What do you want to achieve?": ["Stop procrastinating", "Feel less overwhelmed"],
    });
  });

  it("handles multiple steps simultaneously", () => {
    const formData: FunnelFormData = {
      achieve: { stop_procrastinating: true, less_overwhelmed: true },
      mood: { stressed: true, happy: false },
    };

    expect(formDataToAnswers(formData, ALL_STEPS)).toEqual({
      "What do you want to achieve?": ["Stop procrastinating", "Feel less overwhelmed"],
      "How do you feel?": "Stressed",
    });
  });

  it("omits steps where no options are selected", () => {
    const formData: FunnelFormData = {
      achieve: { stop_procrastinating: false, less_overwhelmed: false },
      mood: { stressed: true },
    };

    const answers = formDataToAnswers(formData, ALL_STEPS);

    expect(answers).not.toHaveProperty("What do you want to achieve?");
    expect(answers).toEqual({ "How do you feel?": "Stressed" });
  });

  it("returns an empty object for an empty formData", () => {
    expect(formDataToAnswers({}, ALL_STEPS)).toEqual({});
  });

  it("returns an empty object when all steps have nothing selected", () => {
    const formData: FunnelFormData = {
      achieve: { stop_procrastinating: false },
      mood: { stressed: false, happy: false },
    };
    expect(formDataToAnswers(formData, ALL_STEPS)).toEqual({});
  });

  it("ignores non-option steps (e.g. screen, feedback) in the lookup", () => {
    const screenStep: AnyFunnelStep = { id: "intro", type: "screen" };
    const steps: AnyFunnelStep[] = [screenStep, MOOD_STEP];
    const formData: FunnelFormData = { mood: { stressed: true } };

    expect(formDataToAnswers(formData, steps)).toEqual({
      "How do you feel?": "Stressed",
    });
  });
});

// ── Fallback behaviour ────────────────────────────────────────────────────────

describe("formDataToAnswers — fallback behaviour", () => {
  it("falls back to raw stepId as key when step is not found and warns", () => {
    const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const formData: FunnelFormData = { unknown_step: { opt_a: true } };
    const answers = formDataToAnswers(formData, ALL_STEPS);

    expect(answers).toEqual({ unknown_step: "opt_a" });
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining('stepId="unknown_step"')
    );

    consoleSpy.mockRestore();
  });

  it("falls back to raw option value when label is not found and warns", () => {
    const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const formData: FunnelFormData = {
      mood: { stressed: true, ghost_option: true },
    };
    const answers = formDataToAnswers(formData, ALL_STEPS);

    // "stressed" resolves to its label; "ghost_option" falls back to raw value
    expect(answers).toEqual({
      "How do you feel?": ["Stressed", "ghost_option"],
    });
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining('value="ghost_option"')
    );

    consoleSpy.mockRestore();
  });

  it("does not warn when all steps and options resolve correctly", () => {
    const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const formData: FunnelFormData = {
      mood: { stressed: true },
    };
    formDataToAnswers(formData, ALL_STEPS);

    expect(consoleSpy).not.toHaveBeenCalled();

    consoleSpy.mockRestore();
  });
});

// ── Edge cases ────────────────────────────────────────────────────────────────

describe("formDataToAnswers — edge cases", () => {
  it("returns an empty object when steps array is empty (all fall back)", () => {
    const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const formData: FunnelFormData = { mood: { stressed: true } };
    const answers = formDataToAnswers(formData, []);

    expect(answers).toEqual({ mood: "stressed" });

    consoleSpy.mockRestore();
  });

  it("a step with no selected options contributes no key to the result", () => {
    const formData: FunnelFormData = {
      achieve: {},
    };
    expect(formDataToAnswers(formData, ALL_STEPS)).toEqual({});
  });
});
