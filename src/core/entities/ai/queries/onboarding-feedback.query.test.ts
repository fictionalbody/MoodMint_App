/**
 * @vitest-environment jsdom
 *
 * Tests for onboarding-feedback.query.ts — localStorage helpers + query config.
 *
 * Strategy:
 *   - localStorage helpers (getCachedFeedback, saveCachedFeedback,
 *     clearCachedFeedback, getInitialDataForHash) are tested directly because
 *     they are pure side-effectful functions with no React dependencies.
 *   - useOnboardingFeedbackQuery config (queryKey, staleTime, initialData,
 *     enabled) is verified by mocking @tanstack/react-query and capturing the
 *     options object passed to useQuery, mirroring the mutation test pattern.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import type { AiResponseDto } from "@/generated-base-api/data-contracts";

// ─── Fixtures ─────────────────────────────────────────────────────────────────

const STORAGE_KEY = "ai-onboarding-feedback-cache";

const MOCK_HASH = "abc123hash";

const MOCK_DATA: AiResponseDto = {
  metrics: [
    { id: "energy", label: "Energy", value: 80, description: "High energy." },
    { id: "clarity", label: "Clarity", value: 72, description: "Clear thinking." },
    { id: "resilience", label: "Resilience", value: 65, description: "Bounces back." },
    { id: "balance", label: "Balance", value: 58, description: "Moderate balance." },
  ],
  personalInsight: { description: "You are doing well overall." },
};

// ─── Capture useQuery config ──────────────────────────────────────────────────

const capturedQueryConfigs: Record<string, unknown>[] = [];

vi.mock("@tanstack/react-query", () => ({
  useQuery: vi.fn((config: Record<string, unknown>) => {
    capturedQueryConfigs.push(config);
    return { data: undefined, isLoading: false, isError: false };
  }),
}));

vi.mock("../api", () => ({
  postOnboardingFeedback: vi.fn(),
}));

import {
  getCachedFeedback,
  saveCachedFeedback,
  clearCachedFeedback,
  getInitialDataForHash,
  useOnboardingFeedbackQuery,
} from "./onboarding-feedback.query";
import { QUERY_KEYS } from "@/core/constants";

// ─── getCachedFeedback ────────────────────────────────────────────────────────

describe("getCachedFeedback", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns null when nothing is stored", () => {
    expect(getCachedFeedback()).toBeNull();
  });

  it("returns the parsed CacheEntry when stored", () => {
    const entry = { hash: MOCK_HASH, data: MOCK_DATA };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));

    const result = getCachedFeedback();

    expect(result).toEqual(entry);
    expect(result?.hash).toBe(MOCK_HASH);
  });

  it("returns null when stored value is not valid JSON", () => {
    localStorage.setItem(STORAGE_KEY, "not-json{{{");

    expect(getCachedFeedback()).toBeNull();
  });
});

// ─── saveCachedFeedback ───────────────────────────────────────────────────────

describe("saveCachedFeedback", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("writes the entry to localStorage under the correct key", () => {
    saveCachedFeedback({ hash: MOCK_HASH, data: MOCK_DATA });

    const raw = localStorage.getItem(STORAGE_KEY);
    expect(raw).not.toBeNull();
    const parsed = JSON.parse(raw!);
    expect(parsed.hash).toBe(MOCK_HASH);
  });

  it("overwrites a previous entry with the new one", () => {
    saveCachedFeedback({ hash: "old-hash", data: MOCK_DATA });
    saveCachedFeedback({ hash: "new-hash", data: MOCK_DATA });

    const result = getCachedFeedback();
    expect(result?.hash).toBe("new-hash");
  });

  it("does not throw when called with any valid entry", () => {
    expect(() =>
      saveCachedFeedback({ hash: "h", data: MOCK_DATA }),
    ).not.toThrow();
  });
});

// ─── clearCachedFeedback ──────────────────────────────────────────────────────

describe("clearCachedFeedback", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("removes the feedback entry from localStorage", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ hash: MOCK_HASH, data: MOCK_DATA }));

    clearCachedFeedback();

    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("does not throw when cache was already empty", () => {
    expect(() => clearCachedFeedback()).not.toThrow();
  });
});

// ─── getInitialDataForHash ────────────────────────────────────────────────────

describe("getInitialDataForHash", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns data when stored hash matches requested hash", () => {
    saveCachedFeedback({ hash: MOCK_HASH, data: MOCK_DATA });

    const result = getInitialDataForHash(MOCK_HASH);

    expect(result).toEqual(MOCK_DATA);
  });

  it("returns undefined when stored hash does not match requested hash", () => {
    saveCachedFeedback({ hash: "different-hash", data: MOCK_DATA });

    const result = getInitialDataForHash(MOCK_HASH);

    expect(result).toBeUndefined();
  });

  it("returns undefined when cache is empty", () => {
    expect(getInitialDataForHash(MOCK_HASH)).toBeUndefined();
  });

  it("returns the exact AiResponseDto stored for the matching hash", () => {
    saveCachedFeedback({ hash: MOCK_HASH, data: MOCK_DATA });

    const result = getInitialDataForHash(MOCK_HASH);

    expect(result?.metrics).toHaveLength(4);
    expect(result?.personalInsight?.description).toBe("You are doing well overall.");
  });
});

// ─── useOnboardingFeedbackQuery — config ──────────────────────────────────────

describe("useOnboardingFeedbackQuery — query key", () => {
  const ANSWERS = { mood: "stressed", goals: ["sleep", "focus"] };
  const HASH = "somestablehash";

  it("sets queryKey to [aiOnboardingFeedback, hash]", () => {
    useOnboardingFeedbackQuery(ANSWERS, HASH);

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    expect(config.queryKey).toEqual([QUERY_KEYS.aiOnboardingFeedback, HASH]);
  });

  it("uses the provided hash as the second element of the query key", () => {
    const customHash = "unique-hash-42";

    useOnboardingFeedbackQuery(ANSWERS, customHash);

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    expect((config.queryKey as unknown[])[1]).toBe(customHash);
  });
});

describe("useOnboardingFeedbackQuery — staleTime", () => {
  it("sets staleTime to Infinity", () => {
    useOnboardingFeedbackQuery({ mood: "happy" }, "hash-1");

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    expect(config.staleTime).toBe(Infinity);
  });
});

describe("useOnboardingFeedbackQuery — enabled", () => {
  it("is enabled by default when answers are non-empty", () => {
    useOnboardingFeedbackQuery({ mood: "calm" }, "hash-2");

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    expect(config.enabled).toBe(true);
  });

  it("is disabled when answers object is empty", () => {
    useOnboardingFeedbackQuery({}, "hash-empty");

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    expect(config.enabled).toBe(false);
  });

  it("respects options.enabled=false override", () => {
    useOnboardingFeedbackQuery({ mood: "anxious" }, "hash-3", { enabled: false });

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    expect(config.enabled).toBe(false);
  });
});

describe("useOnboardingFeedbackQuery — initialData", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("initialData is a function (lazy initializer)", () => {
    useOnboardingFeedbackQuery({ mood: "sad" }, "hash-lazy");

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    expect(typeof config.initialData).toBe("function");
  });

  it("initialData returns cached data when hash matches", () => {
    saveCachedFeedback({ hash: "hash-match", data: MOCK_DATA });
    useOnboardingFeedbackQuery({ mood: "sad" }, "hash-match");

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    const initialData = (config.initialData as () => AiResponseDto | undefined)();

    expect(initialData).toEqual(MOCK_DATA);
  });

  it("initialData returns undefined when hash does not match cached hash", () => {
    saveCachedFeedback({ hash: "different-hash", data: MOCK_DATA });
    useOnboardingFeedbackQuery({ mood: "tired" }, "non-matching-hash");

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    const initialData = (config.initialData as () => AiResponseDto | undefined)();

    expect(initialData).toBeUndefined();
  });

  it("initialData returns undefined when cache is empty", () => {
    useOnboardingFeedbackQuery({ mood: "neutral" }, "hash-no-cache");

    const config = capturedQueryConfigs[capturedQueryConfigs.length - 1];
    const initialData = (config.initialData as () => AiResponseDto | undefined)();

    expect(initialData).toBeUndefined();
  });
});
