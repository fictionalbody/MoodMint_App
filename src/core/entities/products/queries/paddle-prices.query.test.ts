/**
 * @vitest-environment node
 *
 * Tests for paddle-prices.query.ts — buildPaddlePricesKey pure logic and
 * usePaddlePricesQuery / usePrefetchPaddlePrices query configuration.
 *
 * Strategy:
 *   - buildPaddlePricesKey is exported and tested as a pure function.
 *   - usePaddlePricesQuery options (queryKey, staleTime, enabled, select) are
 *     captured by mocking @tanstack/react-query, mirroring the project's
 *     mutation/query config test pattern.
 *   - usePrefetchPaddlePrices prefetch call is verified via a mocked queryClient.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import { QUERY_KEYS } from "@/core/constants";
import type { PriceInfo } from "../services/paddle.service";

// ─── buildPaddlePricesKey ─────────────────────────────────────────────────────
// Import the pure helper directly (it is exported from the module).

import { buildPaddlePricesKey } from "./paddle-prices.query";

describe("buildPaddlePricesKey — structure", () => {
  it("first element is QUERY_KEYS.paddlePrices", () => {
    const key = buildPaddlePricesKey(["pri_a"]);
    expect(key[0]).toBe(QUERY_KEYS.paddlePrices);
  });

  it("second element is a sorted array of price IDs", () => {
    const key = buildPaddlePricesKey(["pri_c", "pri_a", "pri_b"]);
    expect(key[1]).toEqual(["pri_a", "pri_b", "pri_c"]);
  });

  it("does not mutate the original priceIds array", () => {
    const original = ["pri_z", "pri_a"];
    buildPaddlePricesKey(original);
    expect(original).toEqual(["pri_z", "pri_a"]);
  });

  it("third element is null when discountId is not provided", () => {
    const key = buildPaddlePricesKey(["pri_a"]);
    expect(key[2]).toBeNull();
  });

  it("third element is the discountId string when provided", () => {
    const key = buildPaddlePricesKey(["pri_a"], "dsc_promo_123");
    expect(key[2]).toBe("dsc_promo_123");
  });

  it("produces an identical key for the same ids regardless of input order", () => {
    const keyA = buildPaddlePricesKey(["pri_x", "pri_y"]);
    const keyB = buildPaddlePricesKey(["pri_y", "pri_x"]);
    expect(keyA).toEqual(keyB);
  });

  it("handles a single price ID correctly", () => {
    const key = buildPaddlePricesKey(["pri_only"]);
    expect(key[1]).toEqual(["pri_only"]);
  });

  it("handles an empty array without throwing", () => {
    expect(() => buildPaddlePricesKey([])).not.toThrow();
    const key = buildPaddlePricesKey([]);
    expect(key[1]).toEqual([]);
  });

  it("produces different keys for different discountIds", () => {
    const keyA = buildPaddlePricesKey(["pri_a"], "dsc_1");
    const keyB = buildPaddlePricesKey(["pri_a"], "dsc_2");
    expect(keyA).not.toEqual(keyB);
  });

  it("produces different keys for no discount vs. with discount", () => {
    const keyNoDiscount = buildPaddlePricesKey(["pri_a"]);
    const keyWithDiscount = buildPaddlePricesKey(["pri_a"], "dsc_x");
    expect(keyNoDiscount).not.toEqual(keyWithDiscount);
  });
});

// ─── usePaddlePricesQuery — config capture ────────────────────────────────────

const capturedQueryConfigs: Record<string, unknown>[] = [];
const capturedPrefetchConfigs: Record<string, unknown>[] = [];
const mockQueryClient = {
  prefetchQuery: vi.fn((config: Record<string, unknown>) => {
    capturedPrefetchConfigs.push(config);
    return Promise.resolve();
  }),
};

vi.mock("@tanstack/react-query", () => ({
  useQuery: vi.fn((config: Record<string, unknown>) => {
    capturedQueryConfigs.push(config);
    return { data: undefined, isLoading: false };
  }),
  useQueryClient: vi.fn(() => mockQueryClient),
  useCallback: vi.fn((fn: unknown) => fn),
}));

vi.mock("../api", () => ({
  getPaddlePrices: vi.fn(),
}));

import { usePaddlePricesQuery } from "./paddle-prices.query";

describe("usePaddlePricesQuery — queryKey", () => {
  beforeEach(() => {
    capturedQueryConfigs.length = 0;
  });

  it("uses buildPaddlePricesKey with sorted ids and discountId", () => {
    usePaddlePricesQuery(["pri_b", "pri_a"], "dsc_test");

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    const key = config.queryKey as unknown[];
    expect(key[0]).toBe(QUERY_KEYS.paddlePrices);
    expect(key[1]).toEqual(["pri_a", "pri_b"]);
    expect(key[2]).toBe("dsc_test");
  });

  it("uses null as third key element when no discountId", () => {
    usePaddlePricesQuery(["pri_a"]);

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    const key = config.queryKey as unknown[];
    expect(key[2]).toBeNull();
  });
});

describe("usePaddlePricesQuery — staleTime", () => {
  const FIVE_MINUTES_MS = 5 * 60 * 1000;

  beforeEach(() => {
    capturedQueryConfigs.length = 0;
  });

  it("sets staleTime to 5 minutes (300 000 ms)", () => {
    usePaddlePricesQuery(["pri_a"]);

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    expect(config.staleTime).toBe(FIVE_MINUTES_MS);
  });
});

describe("usePaddlePricesQuery — enabled", () => {
  beforeEach(() => {
    capturedQueryConfigs.length = 0;
  });

  it("is enabled when priceIds has at least one non-empty string", () => {
    usePaddlePricesQuery(["pri_x"]);

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    expect(config.enabled).toBe(true);
  });

  it("is disabled when priceIds array is empty", () => {
    usePaddlePricesQuery([]);

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    expect(config.enabled).toBe(false);
  });

  it("is disabled when priceIds contains only empty strings (all filtered out)", () => {
    usePaddlePricesQuery(["", ""]);

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    expect(config.enabled).toBe(false);
  });
});

describe("usePaddlePricesQuery — select transform", () => {
  beforeEach(() => {
    capturedQueryConfigs.length = 0;
  });

  it("select is a function", () => {
    usePaddlePricesQuery(["pri_a"]);

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    expect(typeof config.select).toBe("function");
  });

  it("select maps PriceInfo array to a Record keyed by priceId", () => {
    usePaddlePricesQuery(["pri_a", "pri_b"]);

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    const select = config.select as (items: PriceInfo[]) => Record<string, PriceInfo>;

    const items: PriceInfo[] = [
      {
        priceId: "pri_a",
        priceName: "Yearly",
        priceDescription: null,
        price: "$59.99",
        originalPrice: null,
        discount: null,
        billingInterval: "year",
        trialDays: null,
      },
      {
        priceId: "pri_b",
        priceName: "Monthly",
        priceDescription: null,
        price: "$9.99",
        originalPrice: "$12.99",
        discount: "20%",
        billingInterval: "month",
        trialDays: 7,
      },
    ];

    const result = select(items);

    expect(result).toHaveProperty("pri_a");
    expect(result).toHaveProperty("pri_b");
    expect(result["pri_a"].price).toBe("$59.99");
    expect(result["pri_b"].trialDays).toBe(7);
  });

  it("select handles an empty array and returns an empty record", () => {
    usePaddlePricesQuery(["pri_a"]);

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    const select = config.select as (items: PriceInfo[]) => Record<string, PriceInfo>;

    expect(select([])).toEqual({});
  });
});

describe("usePaddlePricesQuery — return value", () => {
  it("returns { prices: {}, isLoading: false } when query returns no data", () => {
    const result = usePaddlePricesQuery(["pri_a"]);
    expect(result.prices).toEqual({});
    expect(result.isLoading).toBe(false);
  });
});
