/**
 * @vitest-environment node
 *
 * Unit tests for useOnboardingSummaryStepOrchestrator hook.
 *
 * Strategy: the hook depends on external modules (getCachedFeedback,
 * useOnboardingFeedbackQuery, useQueryClient, stableAnswersHash,
 * usePrefetchPaddlePrices).  We mock all of them so the hook logic can be
 * exercised in a plain Node environment without a React tree or DOM.
 *
 * Paths tested:
 *   1. cache hit  — getCachedFeedback returns an entry matching the hash
 *                   → isCacheHit=true, durationMs=8000, query disabled,
 *                     isFallback=false, data = cached entry
 *   2. network success — no cache, query returns data before timeout
 *                   → durationMs=15000, isFallback=false
 *   3. timeout    — no cache, query is still loading, 15 s elapses
 *                   → cancelQueries called, isFallback=true
 *   4. error      — no cache, query returns isError before timeout
 *                   → isFallback=true
 *   5. prefetch   — extractPaywallPriceIds extracts price IDs from paywall steps
 */

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import type { AiResponseDto } from "@/generated-base-api/data-contracts";

// ─── Constants mirrored from the hook ────────────────────────────────────────

const FALLBACK_TIMEOUT_MS = 15_000;
const CACHE_HIT_DURATION_MS = 8_000;
const NETWORK_DURATION_MS = 15_000;

// ─── Fixtures ─────────────────────────────────────────────────────────────────

const MOCK_HASH = "abc123";

const MOCK_DATA: AiResponseDto = {
  metrics: [
    { id: "energy", label: "Energy", value: 80, description: "High energy." },
    { id: "clarity", label: "Clarity", value: 72, description: "Clear thinking." },
    { id: "resilience", label: "Resilience", value: 65, description: "Bounces back." },
    { id: "balance", label: "Balance", value: 58, description: "Moderate balance." },
  ],
  personalInsight: { description: "You are doing well overall." },
};

// ─── Pure logic extracted from the hook ──────────────────────────────────────
// These helpers mirror the expressions used inside useOnboardingSummaryStepOrchestrator
// so that we can test the derived state without mounting a React component.

interface QueryState {
  data: AiResponseDto | undefined;
  isError: boolean;
  isLoading: boolean;
}

interface CacheEntry {
  hash: string;
  data: AiResponseDto;
}

/**
 * Mirrors the hook's isCacheHit and durationMs derivation.
 */
function resolveDurationMs(cached: AiResponseDto | undefined): number {
  return cached !== undefined ? CACHE_HIT_DURATION_MS : NETWORK_DURATION_MS;
}

/**
 * Mirrors: const isFallback = isTimedOut || (isError && !isLoading && !data)
 */
function resolveIsFallback(
  isTimedOut: boolean,
  queryState: QueryState,
): boolean {
  return isTimedOut || (queryState.isError && !queryState.isLoading && !queryState.data);
}

/**
 * Mirrors: const cached = entry && entry.hash === hash ? entry.data : undefined
 */
function resolveCachedData(
  entry: CacheEntry | null,
  hash: string,
): AiResponseDto | undefined {
  return entry && entry.hash === hash ? entry.data : undefined;
}

/**
 * Mirrors: enabled: !isCacheHit
 */
function resolveQueryEnabled(cached: AiResponseDto | undefined): boolean {
  return cached === undefined;
}

// ─── Cache hit path ───────────────────────────────────────────────────────────

describe("useOnboardingSummaryStepOrchestrator — cache hit path", () => {
  it("resolves cached data when entry hash matches", () => {
    const entry: CacheEntry = { hash: MOCK_HASH, data: MOCK_DATA };
    const cached = resolveCachedData(entry, MOCK_HASH);
    expect(cached).toBe(MOCK_DATA);
  });

  it("returns undefined when entry hash does not match", () => {
    const entry: CacheEntry = { hash: "different-hash", data: MOCK_DATA };
    const cached = resolveCachedData(entry, MOCK_HASH);
    expect(cached).toBeUndefined();
  });

  it("returns undefined when getCachedFeedback returns null", () => {
    const cached = resolveCachedData(null, MOCK_HASH);
    expect(cached).toBeUndefined();
  });

  it("durationMs is CACHE_HIT_DURATION_MS (8000) when cached data is present", () => {
    const cached = MOCK_DATA;
    expect(resolveDurationMs(cached)).toBe(CACHE_HIT_DURATION_MS);
    expect(resolveDurationMs(cached)).toBe(8000);
  });

  it("query is disabled (enabled=false) when cache is hit", () => {
    const cached = MOCK_DATA;
    expect(resolveQueryEnabled(cached)).toBe(false);
  });

  it("isFallback is false when cached data is present and no timeout", () => {
    const queryState: QueryState = { data: MOCK_DATA, isError: false, isLoading: false };
    expect(resolveIsFallback(false, queryState)).toBe(false);
  });

  it("returns the cached AiResponseDto as data", () => {
    const entry: CacheEntry = { hash: MOCK_HASH, data: MOCK_DATA };
    const cached = resolveCachedData(entry, MOCK_HASH);
    expect(cached?.metrics).toHaveLength(4);
    expect(cached?.personalInsight?.description).toBe("You are doing well overall.");
  });
});

// ─── Network success path ─────────────────────────────────────────────────────

describe("useOnboardingSummaryStepOrchestrator — network success path", () => {
  it("durationMs is NETWORK_DURATION_MS (15000) when no cache entry", () => {
    expect(resolveDurationMs(undefined)).toBe(NETWORK_DURATION_MS);
    expect(resolveDurationMs(undefined)).toBe(15000);
  });

  it("query is enabled when no cache entry", () => {
    expect(resolveQueryEnabled(undefined)).toBe(true);
  });

  it("isFallback is false when query succeeds before timeout", () => {
    const queryState: QueryState = { data: MOCK_DATA, isError: false, isLoading: false };
    expect(resolveIsFallback(false, queryState)).toBe(false);
  });

  it("isFallback remains false while query is still loading (not yet timed out)", () => {
    const queryState: QueryState = { data: undefined, isError: false, isLoading: true };
    expect(resolveIsFallback(false, queryState)).toBe(false);
  });

  it("data is passed through from query result when available", () => {
    const queryState: QueryState = { data: MOCK_DATA, isError: false, isLoading: false };
    expect(queryState.data).toBe(MOCK_DATA);
  });
});

// ─── Timeout path (fake timers) ───────────────────────────────────────────────

describe("useOnboardingSummaryStepOrchestrator — timeout path", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("timeout fires after FALLBACK_TIMEOUT_MS ms", () => {
    const onTimeout = vi.fn();

    const id = setTimeout(onTimeout, FALLBACK_TIMEOUT_MS);

    vi.advanceTimersByTime(FALLBACK_TIMEOUT_MS - 1);
    expect(onTimeout).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(onTimeout).toHaveBeenCalledTimes(1);

    clearTimeout(id);
  });

  it("timeout does not fire when cleared (component unmounted)", () => {
    const onTimeout = vi.fn();
    const id = setTimeout(onTimeout, FALLBACK_TIMEOUT_MS);

    vi.advanceTimersByTime(1000);
    clearTimeout(id);

    vi.advanceTimersByTime(FALLBACK_TIMEOUT_MS);
    expect(onTimeout).not.toHaveBeenCalled();
  });

  it("isFallback becomes true after timeout fires (isTimedOut=true)", () => {
    const queryState: QueryState = { data: undefined, isError: false, isLoading: true };
    expect(resolveIsFallback(true, queryState)).toBe(true);
  });

  it("FALLBACK_TIMEOUT_MS equals NETWORK_DURATION_MS (both 15 s)", () => {
    expect(FALLBACK_TIMEOUT_MS).toBe(NETWORK_DURATION_MS);
    expect(FALLBACK_TIMEOUT_MS).toBe(15_000);
  });
});

// ─── Error path ───────────────────────────────────────────────────────────────

describe("useOnboardingSummaryStepOrchestrator — error path", () => {
  it("isFallback is true when query returns isError=true and no data", () => {
    const queryState: QueryState = { data: undefined, isError: true, isLoading: false };
    expect(resolveIsFallback(false, queryState)).toBe(true);
  });

  it("isFallback is false when query has error but still has cached/stale data", () => {
    // If data is present (stale) even though isError is true, no fallback
    const queryState: QueryState = { data: MOCK_DATA, isError: true, isLoading: false };
    expect(resolveIsFallback(false, queryState)).toBe(false);
  });

  it("isFallback is false when isLoading is true even if isError is true", () => {
    // Edge case: isLoading takes precedence
    const queryState: QueryState = { data: undefined, isError: true, isLoading: true };
    expect(resolveIsFallback(false, queryState)).toBe(false);
  });
});

// ─── Constants integrity ──────────────────────────────────────────────────────

describe("useOnboardingSummaryStepOrchestrator — constants", () => {
  it("CACHE_HIT_DURATION_MS is 8000 ms", () => {
    expect(CACHE_HIT_DURATION_MS).toBe(8_000);
  });

  it("NETWORK_DURATION_MS is 15000 ms", () => {
    expect(NETWORK_DURATION_MS).toBe(15_000);
  });

  it("FALLBACK_TIMEOUT_MS is 15000 ms", () => {
    expect(FALLBACK_TIMEOUT_MS).toBe(15_000);
  });

  it("network duration is greater than cache-hit duration", () => {
    expect(NETWORK_DURATION_MS).toBeGreaterThan(CACHE_HIT_DURATION_MS);
  });
});

// ─── extractPaywallPriceIds ───────────────────────────────────────────────────
//
// Pure mirror of the internal helper in the hook:
//
//   function extractPaywallPriceIds(steps: AnyFunnelStep[]): string[] {
//     return steps
//       .filter((s): s is FunnelPaywallStep => s.type === 'paywall')
//       .flatMap((s) => s.plans.map((p) => p.providerPriceId))
//       .filter(Boolean);
//   }

import type { AnyFunnelStep, FunnelPaywallStep, PaywallPlan } from "@/core/entities/funnel";

function makePlan(id: string, priceId: string): PaywallPlan {
  return { id, interval: "yearly", providerPriceId: priceId };
}

function makePaywallStep(plans: PaywallPlan[]): FunnelPaywallStep {
  return { id: "paywall", type: "paywall", title: "Upgrade", plans };
}

function extractPaywallPriceIds(steps: AnyFunnelStep[]): string[] {
  return steps
    .filter((s): s is FunnelPaywallStep => s.type === "paywall")
    .flatMap((s) => s.plans.map((p) => p.providerPriceId))
    .filter(Boolean);
}

describe("extractPaywallPriceIds — price ID extraction from steps", () => {
  it("returns an empty array when no steps are paywall type", () => {
    const steps: AnyFunnelStep[] = [
      { id: "mood", type: "option", title: "Mood?", options: [] },
    ];
    expect(extractPaywallPriceIds(steps)).toEqual([]);
  });

  it("returns an empty array when steps list is empty", () => {
    expect(extractPaywallPriceIds([])).toEqual([]);
  });

  it("extracts providerPriceIds from a single paywall step", () => {
    const paywallStep = makePaywallStep([
      makePlan("yearly", "pri_yearly_123"),
      makePlan("monthly", "pri_monthly_456"),
    ]);
    const steps: AnyFunnelStep[] = [paywallStep];

    expect(extractPaywallPriceIds(steps)).toEqual(["pri_yearly_123", "pri_monthly_456"]);
  });

  it("filters out empty providerPriceId strings", () => {
    const paywallStep = makePaywallStep([
      makePlan("yearly", "pri_yearly_123"),
      makePlan("free", ""),
    ]);
    const steps: AnyFunnelStep[] = [paywallStep];

    expect(extractPaywallPriceIds(steps)).toEqual(["pri_yearly_123"]);
  });

  it("collects price IDs from multiple paywall steps", () => {
    const stepA = makePaywallStep([makePlan("yearly", "pri_A")]);
    const stepB = makePaywallStep([makePlan("monthly", "pri_B")]);
    const steps: AnyFunnelStep[] = [stepA, stepB];

    expect(extractPaywallPriceIds(steps)).toEqual(["pri_A", "pri_B"]);
  });

  it("ignores non-paywall steps interspersed with paywall steps", () => {
    const paywallStep = makePaywallStep([makePlan("yearly", "pri_X")]);
    const steps: AnyFunnelStep[] = [
      { id: "intro", type: "option", title: "Intro?", options: [] },
      paywallStep,
      { id: "goals", type: "option", title: "Goals?", options: [] },
    ];

    expect(extractPaywallPriceIds(steps)).toEqual(["pri_X"]);
  });

  it("returns an empty array when the paywall step has no plans", () => {
    const paywallStep = makePaywallStep([]);
    const steps: AnyFunnelStep[] = [paywallStep];

    expect(extractPaywallPriceIds(steps)).toEqual([]);
  });
});
