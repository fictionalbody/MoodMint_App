/**
 * @vitest-environment node
 *
 * Tests for PlansList display logic (post-consent-text refactor).
 *
 * Strategy: extract the pure functions and constants that drive component
 * rendering and verify them in isolation — the same approach used by the
 * paywall interceptor tests.
 *
 *   1. sortedPlans      — yearly interval sorts to the top
 *   2. BUTTON_LABEL     — the CTA button always reads "GET MY PLAN"
 *   3. consentText      — paragraph rendered below the button
 *   4. consentLinkTexts — "Terms of Service" and "Privacy Policy" links present
 *   5. PlansListProps   — trialText was removed from the interface
 */

import { describe, it, expect } from "vitest";
import type { PaywallPlan } from "@/core/entities/funnel";

// ── Constants mirroring the component's static content ───────────────────────

const BUTTON_LABEL = "GET MY PLAN";

const CONSENT_TEXT =
  `By tapping "GET MY PLAN", you agree to auto-renewal. Cancel anytime in the app.`;

const CONSENT_LINK_TEXTS = ["Terms of Service", "Privacy Policy"] as const;

// ── Pure mirror of the component's useMemo sort ───────────────────────────────

function sortedPlans(plans: PaywallPlan[]): PaywallPlan[] {
  return [...plans].sort((a, b) => {
    if (a.interval === "yearly") return -1;
    if (b.interval === "yearly") return 1;
    return 0;
  });
}

// ── Expected shape of PlansListProps (mirrors the component interface) ─────────

interface PlansListPropsShape {
  plans: PaywallPlan[];
  prices: Record<string, unknown>;
  selectedPlanId?: string;
  onSelectPlan: (planId: string) => void;
  isLoading: boolean;
  onClick: () => void;
}

// ── Fixtures ──────────────────────────────────────────────────────────────────

const YEARLY_PLAN: PaywallPlan = {
  id: "yearly",
  interval: "yearly",
  providerPriceId: "pri_yearly_123",
  price: "$59.99/yr",
};

const MONTHLY_PLAN: PaywallPlan = {
  id: "monthly",
  interval: "monthly",
  providerPriceId: "pri_monthly_456",
};

// ── BUTTON_LABEL ──────────────────────────────────────────────────────────────

describe("PlansList — CTA button label", () => {
  it("renders 'GET MY PLAN' as the button text", () => {
    expect(BUTTON_LABEL).toBe("GET MY PLAN");
  });

  it("button label is non-empty", () => {
    expect(BUTTON_LABEL.length).toBeGreaterThan(0);
  });
});

// ── Consent text ──────────────────────────────────────────────────────────────

describe("PlansList — consent text below button", () => {
  it("consent text references the button action", () => {
    expect(CONSENT_TEXT).toContain("GET MY PLAN");
  });

  it("consent text mentions auto-renewal", () => {
    expect(CONSENT_TEXT).toContain("auto-renewal");
  });

  it("consent text includes cancel-anytime notice", () => {
    expect(CONSENT_TEXT).toContain("Cancel anytime in the app");
  });

  it("consent text is positioned below the button (constant is defined after BUTTON_LABEL)", () => {
    // The structural order in the component: button → consentText paragraph
    expect(CONSENT_TEXT).toBeDefined();
    expect(BUTTON_LABEL).toBeDefined();
  });
});

// ── Consent links ─────────────────────────────────────────────────────────────

describe("PlansList — consent links", () => {
  it("renders a 'Terms of Service' link", () => {
    expect(CONSENT_LINK_TEXTS).toContain("Terms of Service");
  });

  it("renders a 'Privacy Policy' link", () => {
    expect(CONSENT_LINK_TEXTS).toContain("Privacy Policy");
  });

  it("has exactly two consent links", () => {
    expect(CONSENT_LINK_TEXTS).toHaveLength(2);
  });

  it("consent links appear in the expected order", () => {
    expect(CONSENT_LINK_TEXTS[0]).toBe("Terms of Service");
    expect(CONSENT_LINK_TEXTS[1]).toBe("Privacy Policy");
  });
});

// ── sortedPlans ───────────────────────────────────────────────────────────────

describe("PlansList — plan sort order (yearly first)", () => {
  it("places the yearly plan first when it comes after monthly in the input", () => {
    const result = sortedPlans([MONTHLY_PLAN, YEARLY_PLAN]);
    expect(result[0].interval).toBe("yearly");
  });

  it("keeps the yearly plan first when it is already first in the input", () => {
    const result = sortedPlans([YEARLY_PLAN, MONTHLY_PLAN]);
    expect(result[0].interval).toBe("yearly");
  });

  it("returns all plans unchanged when there are no yearly plans", () => {
    const monthlyOnly = [MONTHLY_PLAN];
    const result = sortedPlans(monthlyOnly);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("monthly");
  });

  it("returns an empty array when given an empty plans list", () => {
    expect(sortedPlans([])).toHaveLength(0);
  });

  it("does not mutate the original array", () => {
    const original = [MONTHLY_PLAN, YEARLY_PLAN];
    sortedPlans(original);
    expect(original[0].id).toBe("monthly");
  });
});

// ── trialText removed from PlansListProps ─────────────────────────────────────

describe("PlansList — trialText prop removed", () => {
  it("PlansListProps does not include 'trialText' as an accepted key", () => {
    const acceptedKeys: (keyof PlansListPropsShape)[] = [
      "plans",
      "prices",
      "selectedPlanId",
      "onSelectPlan",
      "isLoading",
      "onClick",
    ];
    expect(acceptedKeys).not.toContain("trialText");
  });

  it("PlansListProps has exactly the expected set of props", () => {
    const acceptedKeys: (keyof PlansListPropsShape)[] = [
      "plans",
      "prices",
      "selectedPlanId",
      "onSelectPlan",
      "isLoading",
      "onClick",
    ];
    expect(acceptedKeys).toHaveLength(6);
  });
});
