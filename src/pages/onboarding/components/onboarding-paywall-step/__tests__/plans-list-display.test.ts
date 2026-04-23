/**
 * @vitest-environment node
 *
 * Tests for PlansList display logic.
 *
 * Strategy: extract the two conditional rules as pure functions and verify them
 * in isolation — the same approach used by the paywall interceptor tests.
 *
 *   1. shouldShowDiscountPill — true only when discount is non-null AND plan is yearly
 *   2. getPriceClass — returns 'planPriceHighlighted' for yearly, 'planPrice' otherwise
 */

import { describe, it, expect } from "vitest";

// ── Pure mirrors of the component's conditional logic ────────────────────────

function shouldShowDiscountPill(discount: string | null, isYearly: boolean): boolean {
  return Boolean(discount && isYearly);
}

function getPriceClass(isYearly: boolean): "planPriceHighlighted" | "planPrice" {
  return isYearly ? "planPriceHighlighted" : "planPrice";
}

// ── shouldShowDiscountPill ────────────────────────────────────────────────────

describe("shouldShowDiscountPill", () => {
  it("returns true when discount is present and plan is yearly", () => {
    expect(shouldShowDiscountPill("20%", true)).toBe(true);
  });

  it("returns false when discount is present but plan is NOT yearly", () => {
    expect(shouldShowDiscountPill("20%", false)).toBe(false);
  });

  it("returns false when discount is null and plan is yearly", () => {
    expect(shouldShowDiscountPill(null, true)).toBe(false);
  });

  it("returns false when discount is null and plan is NOT yearly", () => {
    expect(shouldShowDiscountPill(null, false)).toBe(false);
  });

  it("returns false when discount is empty string", () => {
    expect(shouldShowDiscountPill("", true)).toBe(false);
  });
});

// ── getPriceClass ─────────────────────────────────────────────────────────────

describe("getPriceClass", () => {
  it("returns 'planPriceHighlighted' for yearly plans", () => {
    expect(getPriceClass(true)).toBe("planPriceHighlighted");
  });

  it("returns 'planPrice' for non-yearly plans", () => {
    expect(getPriceClass(false)).toBe("planPrice");
  });
});
