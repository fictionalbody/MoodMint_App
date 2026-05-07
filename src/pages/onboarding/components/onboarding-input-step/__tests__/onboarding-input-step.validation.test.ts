/**
 * @vitest-environment node
 */
import { describe, expect, it } from "vitest";

import {
  funnelInputStepHasValidationRules,
  getFunnelInputValidationError,
} from "../onboarding-input-step.validation";

describe("getFunnelInputValidationError", () => {
  it("returns message when required and empty or whitespace", () => {
    expect(
      getFunnelInputValidationError("", {
        required: true,
        message: "Enter your email",
      }),
    ).toBe("Enter your email");
    expect(
      getFunnelInputValidationError("   ", {
        required: true,
        message: "Enter your email",
      }),
    ).toBe("Enter your email");
  });

  it("uses default message when required and empty", () => {
    expect(
      getFunnelInputValidationError("", { required: true }),
    ).toBe("Please fill in this field.");
  });

  it("returns null when optional field is empty", () => {
    expect(getFunnelInputValidationError("", {})).toBe(null);
    expect(getFunnelInputValidationError("", undefined)).toBe(null);
  });

  it("validates pattern when non-empty", () => {
    expect(
      getFunnelInputValidationError("bad", {
        pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
        message: "Bad email",
      }),
    ).toBe("Bad email");
    expect(
      getFunnelInputValidationError("ok@test.com", {
        pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
        message: "Bad email",
      }),
    ).toBe(null);
  });
});

describe("funnelInputStepHasValidationRules", () => {
  it("detects required or pattern", () => {
    expect(funnelInputStepHasValidationRules(undefined)).toBe(false);
    expect(funnelInputStepHasValidationRules({})).toBe(false);
    expect(funnelInputStepHasValidationRules({ required: true })).toBe(true);
    expect(
      funnelInputStepHasValidationRules({ pattern: "^a+$" }),
    ).toBe(true);
  });
});
