/**
 * @vitest-environment node
 */
import { describe, expect, it } from "vitest";

import {
  EMAIL_FORMAT_REGEX,
  isValidEmailFormat,
  resolveCheckoutEmailFromInputs,
} from "@/utils/email-format";

describe("email-format", () => {
  it("EMAIL_FORMAT_REGEX.source matches funnel validation usage", () => {
    expect(EMAIL_FORMAT_REGEX.source).toBe("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");
  });

  it("isValidEmailFormat trims before checking", () => {
    expect(isValidEmailFormat("  user@example.com  ")).toBe(true);
    expect(isValidEmailFormat("bad")).toBe(false);
  });

  it("resolveCheckoutEmailFromInputs prefers primary step key when valid", () => {
    expect(
      resolveCheckoutEmailFromInputs(
        { email: "a@b.co", other: "noise" },
        "email",
      ),
    ).toBe("a@b.co");
  });

  it("resolveCheckoutEmailFromInputs falls back to first valid value", () => {
    expect(
      resolveCheckoutEmailFromInputs({ paywall: "x", extra: "z@y.com" }, "email"),
    ).toBe("z@y.com");
  });

  it("resolveCheckoutEmailFromInputs returns undefined when nothing matches", () => {
    expect(resolveCheckoutEmailFromInputs({}, "email")).toBeUndefined();
  });
});
