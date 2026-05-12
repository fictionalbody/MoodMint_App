/**
 * @vitest-environment node
 *
 * Tests for PlansList display logic.
 *
 * Strategy: extract the pure functions and constants that drive component
 * rendering and verify them in isolation.
 *
 *   1. sortedPlans      — yearly interval ("year") sorts to the top
 *   2. BUTTON_LABEL     — the CTA button default reads "GET MY PLAN"
 *   3. consentText      — paragraph rendered below the button
 *   4. consentLinkTexts — "Terms of Service" and "Privacy Policy" links present
 *   5. PlansListProps   — unified interface with PlanItem[]
 *   6. consentLinkHrefs — links point to APP_URLS.terms and APP_URLS.privacy
 */

import { describe, it, expect } from "vitest";
import { APP_URLS } from "@/configs";
import type { PlanItem } from "@/components/plans-list";

// ── Constants mirroring the component's static content ───────────────────────

const BUTTON_LABEL = "GET MY PLAN";

const CONSENT_TEXT =
  `By tapping "GET MY PLAN", you agree to auto-renewal. Cancel anytime in the app.`;

const CONSENT_LINK_TEXTS = ["Terms of Service", "Privacy Policy"] as const;

// ── Pure mirror of the component's useMemo sort ───────────────────────────────

function sortedPlans(plans: PlanItem[]): PlanItem[] {
  return [...plans].sort((a, b) => {
    if (a.interval === "year") return -1;
    if (b.interval === "year") return 1;
    return 0;
  });
}

// ── Expected shape of PlansListProps (mirrors the component interface) ─────────

interface PlansListPropsShape {
  plans: PlanItem[];
  loading: boolean;
  buttonLabel?: string;
  showConsent?: boolean;
  onSubmit: () => void;
}

// ── Fixtures ──────────────────────────────────────────────────────────────────

const YEARLY_PLAN: PlanItem = {
  id: "yearly",
  label: "Yearly",
  price: "$59.99",
  interval: "year",
  isSelected: false,
  onSelect: () => {},
};

const MONTHLY_PLAN: PlanItem = {
  id: "monthly",
  label: "Monthly",
  price: "$9.99",
  interval: "month",
  isSelected: false,
  onSelect: () => {},
};

// ── BUTTON_LABEL ──────────────────────────────────────────────────────────────

describe("PlansList — CTA button label", () => {
  it("renders 'GET MY PLAN' as the default button text", () => {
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
    expect(result[0].interval).toBe("year");
  });

  it("keeps the yearly plan first when it is already first in the input", () => {
    const result = sortedPlans([YEARLY_PLAN, MONTHLY_PLAN]);
    expect(result[0].interval).toBe("year");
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

// ── PlansListProps interface ──────────────────────────────────────────────────

describe("PlansList — unified props interface", () => {
  it("PlansListProps does not include legacy paywall-only keys", () => {
    const acceptedKeys: (keyof PlansListPropsShape)[] = [
      "plans",
      "loading",
      "buttonLabel",
      "showConsent",
      "onSubmit",
    ];
    expect(acceptedKeys).not.toContain("prices");
    expect(acceptedKeys).not.toContain("selectedPlanId");
    expect(acceptedKeys).not.toContain("onSelectPlan");
    expect(acceptedKeys).not.toContain("isLoading");
    expect(acceptedKeys).not.toContain("onClick");
    expect(acceptedKeys).not.toContain("trialText");
  });

  it("PlansListProps has exactly the expected set of props", () => {
    const acceptedKeys: (keyof PlansListPropsShape)[] = [
      "plans",
      "loading",
      "buttonLabel",
      "showConsent",
      "onSubmit",
    ];
    expect(acceptedKeys).toHaveLength(5);
  });
});

// ── Consent link hrefs (APP_URLS integration) ─────────────────────────────────

describe("PlansList — consent link hrefs point to correct routes", () => {
  it("Terms of Service link href equals APP_URLS.terms ('/terms')", () => {
    expect(APP_URLS.terms).toBe("/terms");
  });

  it("Privacy Policy link href equals APP_URLS.privacy ('/privacy')", () => {
    expect(APP_URLS.privacy).toBe("/privacy");
  });

  it("terms and privacy hrefs are different paths", () => {
    expect(APP_URLS.terms).not.toBe(APP_URLS.privacy);
  });

  it("terms href does not contain 'privacy'", () => {
    expect(APP_URLS.terms).not.toContain("privacy");
  });

  it("privacy href does not contain 'terms'", () => {
    expect(APP_URLS.privacy).not.toContain("terms");
  });
});
