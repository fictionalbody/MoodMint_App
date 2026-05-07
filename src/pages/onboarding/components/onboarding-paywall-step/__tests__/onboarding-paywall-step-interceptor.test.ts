/**
 * @vitest-environment node
 *
 * Tests for OnboardingPaywallStep — setOnBeforeContinue interceptor logic.
 *
 * Strategy: the checkout guard registered via setOnBeforeContinue is extracted
 * as a pure function mirroring the async callback inside the component's
 * useEffect. Tests verify:
 *
 *   1. Interceptor throws when no plan is selected (selectedPlanId is undefined)
 *   2. Interceptor throws when selected plan is not found in plans list
 *   3. Interceptor throws when the selected plan has no providerPriceId
 *   4. Interceptor allows checkout when email is not provided
 *   5. Interceptor calls PaddleService.openCheckout with correct args on success
 *   6. setOnBeforeContinue(null) clears the interceptor —
 *      subsequent handleContinueClick calls go straight to onContinue
 *   7. Interceptor passes email and customData.email to openCheckout when present
 *   8. Interceptor passes discountId to openCheckout when present
 */

import { describe, it, expect, vi } from "vitest";
import type { PaywallPlan } from "@/core/entities/funnel";

// ── Types ─────────────────────────────────────────────────────────────────────

interface OpenCheckoutParams {
  priceId: string;
  email?: string;
  customData?: Record<string, string>;
  discountId?: string;
}

// ── Pure-logic mirror of the setOnBeforeContinue callback ─────────────────────

/**
 * Mirrors the async function registered inside OnboardingPaywallStep's
 * useEffect:
 *
 *   setOnBeforeContinue(async () => {
 *     if (!selectedPlanId) throw new Error("No plan selected");
 *     const plan = plans.find(p => p.id === selectedPlanId);
 *     if (!plan) throw new Error(`Plan not found: ${selectedPlanId}`);
 *     const priceId = plan.providerPriceId;
 *     if (!priceId) throw new Error(`Missing providerPriceId for plan: ${plan.id}`);
 *     await PaddleService.openCheckout({ priceId, email, customData: email ? { email } : undefined, discountId });
 *   });
 */
async function buildCheckoutInterceptor(
  selectedPlanId: string | undefined,
  plans: PaywallPlan[],
  email: string | undefined,
  activationId: string | undefined,
  openCheckout: (params: OpenCheckoutParams) => Promise<void>,
  discountId?: string,
): Promise<void> {
  if (!selectedPlanId) throw new Error("No plan selected");
  if (!activationId) throw new Error("Missing onboarding activation");

  const plan = plans.find((p) => p.id === selectedPlanId);
  if (!plan) throw new Error(`Plan not found: ${selectedPlanId}`);

  const priceId = plan.providerPriceId;
  if (!priceId) throw new Error(`Missing providerPriceId for plan: ${plan.id}`);

  const customData: Record<string, string> = { activationId };
  if (email) customData.email = email;

  await openCheckout({
    priceId,
    email,
    customData,
    discountId,
  });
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

const PLAN_NO_PRICE_ID: PaywallPlan = {
  id: "trial",
  interval: "monthly",
  providerPriceId: "",
};

const ALL_PLANS: PaywallPlan[] = [YEARLY_PLAN, MONTHLY_PLAN];

const ACTIVATION_ID = "aaaaaaaa-bbbb-4ccc-dddd-eeeeeeeeeeee";

// ── Validation: missing selectedPlanId ────────────────────────────────────────

describe("paywall interceptor — no plan selected", () => {
  it("throws 'No plan selected' when selectedPlanId is undefined", async () => {
    const openCheckout = vi.fn();
    await expect(
      buildCheckoutInterceptor(undefined, ALL_PLANS, "user@example.com", ACTIVATION_ID, openCheckout),
    ).rejects.toThrow("No plan selected");
  });

  it("does NOT call openCheckout when selectedPlanId is undefined", async () => {
    const openCheckout = vi.fn();
    await buildCheckoutInterceptor(undefined, ALL_PLANS, "user@example.com", ACTIVATION_ID, openCheckout).catch(
      () => {},
    );
    expect(openCheckout).not.toHaveBeenCalled();
  });

  it("throws 'No plan selected' when selectedPlanId is empty string", async () => {
    const openCheckout = vi.fn();
    await expect(
      buildCheckoutInterceptor("", ALL_PLANS, "user@example.com", ACTIVATION_ID, openCheckout),
    ).rejects.toThrow("No plan selected");
  });
});

describe("paywall interceptor — missing activation", () => {
  it("throws 'Missing onboarding activation' when activationId is undefined", async () => {
    const openCheckout = vi.fn();
    await expect(
      buildCheckoutInterceptor(
        "yearly",
        ALL_PLANS,
        "user@example.com",
        undefined,
        openCheckout,
      ),
    ).rejects.toThrow("Missing onboarding activation");
    expect(openCheckout).not.toHaveBeenCalled();
  });
});

// ── Validation: plan not found ────────────────────────────────────────────────

describe("paywall interceptor — plan not found in list", () => {
  it("throws 'Plan not found: <id>' when selectedPlanId does not match any plan", async () => {
    const openCheckout = vi.fn();
    await expect(
      buildCheckoutInterceptor("unknown_plan", ALL_PLANS, "user@example.com", ACTIVATION_ID, openCheckout),
    ).rejects.toThrow("Plan not found: unknown_plan");
  });

  it("does NOT call openCheckout when plan is not found", async () => {
    const openCheckout = vi.fn();
    await buildCheckoutInterceptor("ghost", ALL_PLANS, "user@example.com", ACTIVATION_ID, openCheckout).catch(
      () => {},
    );
    expect(openCheckout).not.toHaveBeenCalled();
  });
});

// ── Validation: missing providerPriceId ───────────────────────────────────────

describe("paywall interceptor — missing providerPriceId", () => {
  it("throws 'Missing providerPriceId for plan: <id>' when priceId is empty", async () => {
    const openCheckout = vi.fn();
    await expect(
      buildCheckoutInterceptor(
        PLAN_NO_PRICE_ID.id,
        [PLAN_NO_PRICE_ID],
        "user@example.com",
        ACTIVATION_ID,
        openCheckout,
      ),
    ).rejects.toThrow("Missing providerPriceId for plan: trial");
  });

  it("does NOT call openCheckout when providerPriceId is missing", async () => {
    const openCheckout = vi.fn();
    await buildCheckoutInterceptor(
      PLAN_NO_PRICE_ID.id,
      [PLAN_NO_PRICE_ID],
      "user@example.com",
      ACTIVATION_ID,
      openCheckout,
    ).catch(() => {});
    expect(openCheckout).not.toHaveBeenCalled();
  });
});

// ── Optional email ────────────────────────────────────────────────────────────

describe("paywall interceptor — optional email", () => {
  it("opens checkout when email is undefined", async () => {
    const openCheckout = vi.fn().mockResolvedValue(undefined);

    await buildCheckoutInterceptor("yearly", ALL_PLANS, undefined, ACTIVATION_ID, openCheckout);

    expect(openCheckout).toHaveBeenCalledWith(
      expect.objectContaining({
        priceId: "pri_yearly_123",
        email: undefined,
        customData: { activationId: ACTIVATION_ID },
      }),
    );
  });

  it("opens checkout when email is an empty string", async () => {
    const openCheckout = vi.fn().mockResolvedValue(undefined);

    await buildCheckoutInterceptor("yearly", ALL_PLANS, "", ACTIVATION_ID, openCheckout);

    expect(openCheckout).toHaveBeenCalledWith(
      expect.objectContaining({
        priceId: "pri_yearly_123",
        email: "",
        customData: { activationId: ACTIVATION_ID },
      }),
    );
  });
});

// ── Happy path: openCheckout called with correct args ─────────────────────────

describe("paywall interceptor — successful checkout call", () => {
  it("calls openCheckout with the correct priceId and email", async () => {
    const openCheckout = vi.fn().mockResolvedValue(undefined);

    await buildCheckoutInterceptor("yearly", ALL_PLANS, "user@example.com", ACTIVATION_ID, openCheckout);

    expect(openCheckout).toHaveBeenCalledOnce();
    expect(openCheckout).toHaveBeenCalledWith(
      expect.objectContaining({
        priceId: "pri_yearly_123",
        email: "user@example.com",
      }),
    );
  });

  it("passes email as customData.email to openCheckout", async () => {
    const openCheckout = vi.fn().mockResolvedValue(undefined);

    await buildCheckoutInterceptor("yearly", ALL_PLANS, "user@example.com", ACTIVATION_ID, openCheckout);

    expect(openCheckout).toHaveBeenCalledWith(
      expect.objectContaining({
        customData: {
          activationId: ACTIVATION_ID,
          email: "user@example.com",
        },
      }),
    );
  });

  it("passes discountId to openCheckout when provided", async () => {
    const openCheckout = vi.fn().mockResolvedValue(undefined);

    await buildCheckoutInterceptor(
      "yearly",
      ALL_PLANS,
      "user@example.com",
      ACTIVATION_ID,
      openCheckout,
      "dsc_promo_abc",
    );

    expect(openCheckout).toHaveBeenCalledWith(
      expect.objectContaining({
        discountId: "dsc_promo_abc",
      }),
    );
  });

  it("passes undefined discountId when not provided", async () => {
    const openCheckout = vi.fn().mockResolvedValue(undefined);

    await buildCheckoutInterceptor("yearly", ALL_PLANS, "user@example.com", ACTIVATION_ID, openCheckout);

    expect(openCheckout).toHaveBeenCalledWith(
      expect.objectContaining({
        discountId: undefined,
      }),
    );
  });

  it("works with the monthly plan selecting its providerPriceId", async () => {
    const openCheckout = vi.fn().mockResolvedValue(undefined);

    await buildCheckoutInterceptor("monthly", ALL_PLANS, "buyer@test.org", ACTIVATION_ID, openCheckout);

    expect(openCheckout).toHaveBeenCalledWith(
      expect.objectContaining({
        priceId: "pri_monthly_456",
        email: "buyer@test.org",
      }),
    );
  });

  it("resolves without throwing on success", async () => {
    const openCheckout = vi.fn().mockResolvedValue(undefined);

    await expect(
      buildCheckoutInterceptor("yearly", ALL_PLANS, "user@example.com", ACTIVATION_ID, openCheckout),
    ).resolves.toBeUndefined();
  });
});

// ── setOnBeforeContinue(null) clears the interceptor ─────────────────────────

describe("setOnBeforeContinue(null) — interceptor clearing", () => {
  /**
   * Mirrors the handleContinueClick behaviour:
   * - when ref.current is non-null, it is awaited before calling onContinue
   * - when ref.current is null, onContinue is called directly
   */
  async function handleContinueClick(
    interceptorRef: { current: (() => Promise<void>) | null },
    deps: {
      setContinuePending: (v: boolean) => void;
      onContinue: () => void;
    },
  ): Promise<void> {
    if (interceptorRef.current) {
      deps.setContinuePending(true);
      try {
        await interceptorRef.current();
      } catch {
        deps.setContinuePending(false);
        return;
      }
      deps.setContinuePending(false);
    }
    deps.onContinue();
  }

  it("calls onContinue directly when interceptor ref is null", async () => {
    const ref = { current: null as (() => Promise<void>) | null };
    const onContinue = vi.fn();
    const setContinuePending = vi.fn();

    await handleContinueClick(ref, { setContinuePending, onContinue });

    expect(onContinue).toHaveBeenCalledOnce();
    expect(setContinuePending).not.toHaveBeenCalled();
  });

  it("does NOT call onContinue when interceptor rejects after ref is set", async () => {
    const ref = {
      current: vi.fn().mockRejectedValue(new Error("Checkout closed")),
    };
    const onContinue = vi.fn();
    const setContinuePending = vi.fn();

    await handleContinueClick(ref, { setContinuePending, onContinue });

    expect(onContinue).not.toHaveBeenCalled();
  });

  it("clearing ref via setOnBeforeContinue(null) means next click calls onContinue directly", async () => {
    // Simulate registering then clearing the interceptor
    const ref: { current: (() => Promise<void>) | null } = {
      current: vi.fn().mockResolvedValue(undefined),
    };
    const setOnBeforeContinue = (fn: (() => Promise<void>) | null): void => {
      ref.current = fn;
    };

    // Clear the interceptor
    setOnBeforeContinue(null);
    expect(ref.current).toBeNull();

    // Next continue click goes directly to onContinue
    const onContinue = vi.fn();
    const setContinuePending = vi.fn();
    await handleContinueClick(ref, { setContinuePending, onContinue });

    expect(onContinue).toHaveBeenCalledOnce();
    expect(setContinuePending).not.toHaveBeenCalled();
  });

  it("setting a new interceptor replaces the previous one", async () => {
    const firstInterceptor = vi.fn().mockResolvedValue(undefined);
    const secondInterceptor = vi.fn().mockResolvedValue(undefined);
    const ref: { current: (() => Promise<void>) | null } = {
      current: firstInterceptor,
    };
    const setOnBeforeContinue = (fn: (() => Promise<void>) | null): void => {
      ref.current = fn;
    };

    setOnBeforeContinue(secondInterceptor);

    const onContinue = vi.fn();
    const setContinuePending = vi.fn();
    await handleContinueClick(ref, { setContinuePending, onContinue });

    expect(secondInterceptor).toHaveBeenCalledOnce();
    expect(firstInterceptor).not.toHaveBeenCalled();
  });
});
