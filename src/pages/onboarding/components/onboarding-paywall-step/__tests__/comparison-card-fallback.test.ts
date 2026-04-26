/**
 * @vitest-environment node
 *
 * Unit tests for ComparisonCard fallback logic and paywall cache extraction.
 *
 * Strategy: extract the pure expressions that drive ComparisonCard rendering
 * and the paywall's comparisonItems derivation from the AI cache — test both
 * in isolation without mounting a React component.
 *
 * Sections:
 *   1. FALLBACK_COMPARISON_ITEMS constant — shape and content
 *   2. Row selection logic — fallback vs. provided items
 *   3. Paywall cache extraction — comparisonItems from getCachedFeedback result
 */

import { describe, it, expect } from "vitest";
import type { ComparisonItemDto, AiResponseDto } from "@/generated-base-api/data-contracts";

// ── Constants mirrored from the component ─────────────────────────────────────

const FALLBACK_COMPARISON_ITEMS: ComparisonItemDto[] = [
  { label: "Mood clarity", now: "Foggy", goal: "Crystal clear" },
  { label: "Emotional balance", now: "Up & down", goal: "Steady" },
  { label: "Self-awareness", now: "Guessing", goal: "Finally clicking" },
];

// ── Pure mirror of the component's row selection expression ───────────────────
// Mirrors: items && items.length > 0 ? items : FALLBACK_COMPARISON_ITEMS

function resolveRows(items?: ComparisonItemDto[]): ComparisonItemDto[] {
  return items && items.length > 0 ? items : FALLBACK_COMPARISON_ITEMS;
}

// ── Pure mirror of the paywall useMemo ────────────────────────────────────────
// Mirrors:
//   const cached = getCachedFeedback();
//   return cached?.data?.comparisonItems;

type CacheEntry = { hash: string; data: AiResponseDto } | null;

function extractComparisonItems(cacheEntry: CacheEntry): ComparisonItemDto[] | undefined {
  return cacheEntry?.data?.comparisonItems;
}

// ── Fixtures ──────────────────────────────────────────────────────────────────

const CUSTOM_ITEMS: ComparisonItemDto[] = [
  { label: "Daily energy", now: "Running on empty", goal: "Steady and rested" },
  { label: "Sleep quality", now: "Restless", goal: "Deep and consistent" },
  { label: "Focus level", now: "Scattered", goal: "Locked in" },
];

const MOCK_AI_RESPONSE: AiResponseDto = {
  metrics: [
    { id: "energy", label: "Energy Level", value: 70, description: "Your energy is high." },
    { id: "clarity", label: "Mental Clarity", value: 65, description: "Your clarity is solid." },
    { id: "resilience", label: "Resilience", value: 60, description: "Resilience is strong." },
    { id: "balance", label: "Life Balance", value: 55, description: "Balance is good." },
  ],
  personalInsight: { description: "You are on the right path." },
  comparisonItems: CUSTOM_ITEMS,
};

// ── FALLBACK_COMPARISON_ITEMS — constant integrity ────────────────────────────

describe("ComparisonCard — FALLBACK_COMPARISON_ITEMS constant", () => {
  it("contains exactly 3 fallback items", () => {
    expect(FALLBACK_COMPARISON_ITEMS).toHaveLength(3);
  });

  it("every fallback item has a non-empty label", () => {
    FALLBACK_COMPARISON_ITEMS.forEach((item) => {
      expect(typeof item.label).toBe("string");
      expect(item.label.length).toBeGreaterThan(0);
    });
  });

  it("every fallback item has a non-empty now phrase", () => {
    FALLBACK_COMPARISON_ITEMS.forEach((item) => {
      expect(typeof item.now).toBe("string");
      expect(item.now.length).toBeGreaterThan(0);
    });
  });

  it("every fallback item has a non-empty goal phrase", () => {
    FALLBACK_COMPARISON_ITEMS.forEach((item) => {
      expect(typeof item.goal).toBe("string");
      expect(item.goal.length).toBeGreaterThan(0);
    });
  });

  it("first item is 'Mood clarity'", () => {
    expect(FALLBACK_COMPARISON_ITEMS[0].label).toBe("Mood clarity");
    expect(FALLBACK_COMPARISON_ITEMS[0].now).toBe("Foggy");
    expect(FALLBACK_COMPARISON_ITEMS[0].goal).toBe("Crystal clear");
  });

  it("second item is 'Emotional balance'", () => {
    expect(FALLBACK_COMPARISON_ITEMS[1].label).toBe("Emotional balance");
    expect(FALLBACK_COMPARISON_ITEMS[1].now).toBe("Up & down");
    expect(FALLBACK_COMPARISON_ITEMS[1].goal).toBe("Steady");
  });

  it("third item is 'Self-awareness'", () => {
    expect(FALLBACK_COMPARISON_ITEMS[2].label).toBe("Self-awareness");
    expect(FALLBACK_COMPARISON_ITEMS[2].now).toBe("Guessing");
    expect(FALLBACK_COMPARISON_ITEMS[2].goal).toBe("Finally clicking");
  });

  it("all fallback items have distinct labels", () => {
    const labels = FALLBACK_COMPARISON_ITEMS.map((i) => i.label);
    expect(new Set(labels).size).toBe(3);
  });
});

// ── Row selection logic — fallback vs. provided items ─────────────────────────

describe("ComparisonCard — row selection logic", () => {
  it("uses fallback items when items prop is undefined", () => {
    const rows = resolveRows(undefined);
    expect(rows).toBe(FALLBACK_COMPARISON_ITEMS);
  });

  it("uses fallback items when items prop is an empty array", () => {
    const rows = resolveRows([]);
    expect(rows).toBe(FALLBACK_COMPARISON_ITEMS);
  });

  it("uses provided items when items is a non-empty array", () => {
    const rows = resolveRows(CUSTOM_ITEMS);
    expect(rows).toBe(CUSTOM_ITEMS);
  });

  it("uses provided items even when only 1 item is given", () => {
    const single: ComparisonItemDto[] = [{ label: "Focus", now: "Scattered", goal: "Sharp" }];
    const rows = resolveRows(single);
    expect(rows).toBe(single);
  });

  it("uses provided items and produces the correct row count", () => {
    const rows = resolveRows(CUSTOM_ITEMS);
    expect(rows).toHaveLength(3);
  });

  it("fallback rows have label, now, and goal on every entry", () => {
    const rows = resolveRows(undefined);
    rows.forEach((row) => {
      expect(row).toHaveProperty("label");
      expect(row).toHaveProperty("now");
      expect(row).toHaveProperty("goal");
    });
  });

  it("provided rows preserve their original order", () => {
    const rows = resolveRows(CUSTOM_ITEMS);
    expect(rows[0].label).toBe("Daily energy");
    expect(rows[1].label).toBe("Sleep quality");
    expect(rows[2].label).toBe("Focus level");
  });
});

// ── Paywall cache extraction — comparisonItems from getCachedFeedback ─────────

describe("OnboardingPaywallStep — comparisonItems from AI cache", () => {
  it("returns comparisonItems when cache entry contains them", () => {
    const entry: CacheEntry = { hash: "abc", data: MOCK_AI_RESPONSE };
    expect(extractComparisonItems(entry)).toBe(CUSTOM_ITEMS);
  });

  it("returns undefined when cache entry is null (no cache)", () => {
    expect(extractComparisonItems(null)).toBeUndefined();
  });

  it("returns undefined when cached data has no comparisonItems field", () => {
    const responseWithoutComparison: AiResponseDto = {
      metrics: MOCK_AI_RESPONSE.metrics,
      personalInsight: MOCK_AI_RESPONSE.personalInsight,
    };
    const entry: CacheEntry = { hash: "xyz", data: responseWithoutComparison };
    expect(extractComparisonItems(entry)).toBeUndefined();
  });

  it("returns the exact comparisonItems array from the cached AiResponseDto", () => {
    const entry: CacheEntry = { hash: "abc", data: MOCK_AI_RESPONSE };
    const items = extractComparisonItems(entry);
    expect(items).toHaveLength(3);
    expect(items![0]).toEqual({ label: "Daily energy", now: "Running on empty", goal: "Steady and rested" });
  });

  it("returns undefined comparisonItems when the array is missing (optional field)", () => {
    const minimalResponse: AiResponseDto = {
      metrics: MOCK_AI_RESPONSE.metrics,
      personalInsight: { description: "Minimal." },
      comparisonItems: undefined,
    };
    const entry: CacheEntry = { hash: "min", data: minimalResponse };
    expect(extractComparisonItems(entry)).toBeUndefined();
  });
});
