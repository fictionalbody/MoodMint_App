/**
 * @vitest-environment node
 */
import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock baseAPI before importing the module under test
vi.mock("@/core/api", () => ({
  baseAPI: {
    generateOnboardingFeedback: vi.fn(),
  },
}));

import { baseAPI } from "@/core/api";
import { postOnboardingFeedback } from "./post-onboarding-feedback.api";

describe("postOnboardingFeedback", () => {
  const mockGenerate = vi.mocked(
    (baseAPI as unknown as { generateOnboardingFeedback: ReturnType<typeof vi.fn> })
      .generateOnboardingFeedback,
  );

  beforeEach(() => {
    mockGenerate.mockReset();
  });

  it("calls baseAPI.generateOnboardingFeedback with the given params", async () => {
    const params = { answers: { mood: "stressed", goal: "sleep" } };
    const responseData = {
      metrics: [
        { id: "energy", label: "Energy Level", value: 70, description: "Good energy." },
        { id: "clarity", label: "Mental Clarity", value: 65, description: "Clarity is solid." },
        { id: "resilience", label: "Resilience", value: 60, description: "Resilience holds." },
        { id: "balance", label: "Life Balance", value: 55, description: "Balance is fair." },
      ],
      personalInsight: { description: "You are managing well." },
    };
    mockGenerate.mockResolvedValue({ data: responseData });

    const result = await postOnboardingFeedback(params);

    expect(mockGenerate).toHaveBeenCalledWith(params, { signal: undefined });
    expect(result).toEqual(responseData);
  });

  it("passes the AbortSignal when provided", async () => {
    const params = { answers: { reasons: ["work", "health"], mood: "anxious" } };
    const controller = new AbortController();
    const responseData = {
      metrics: [
        { id: "energy", label: "Energy Level", value: 50, description: "Mid energy." },
        { id: "clarity", label: "Mental Clarity", value: 50, description: "Mid clarity." },
        { id: "resilience", label: "Resilience", value: 50, description: "Mid resilience." },
        { id: "balance", label: "Life Balance", value: 50, description: "Mid balance." },
      ],
      personalInsight: { description: "You're juggling a lot." },
    };
    mockGenerate.mockResolvedValue({ data: responseData });

    const result = await postOnboardingFeedback(params, controller.signal);

    expect(mockGenerate).toHaveBeenCalledWith(params, { signal: controller.signal });
    expect(result).toEqual(responseData);
  });

  it("propagates errors thrown by baseAPI.generateOnboardingFeedback", async () => {
    mockGenerate.mockRejectedValue(new Error("Network error"));

    await expect(postOnboardingFeedback({ answers: {} })).rejects.toThrow("Network error");
  });

  it("returns the response data directly from the resolved response object", async () => {
    const responseData = {
      metrics: [
        { id: "energy", label: "E", value: 1, description: "d" },
        { id: "clarity", label: "C", value: 2, description: "d" },
        { id: "resilience", label: "R", value: 3, description: "d" },
        { id: "balance", label: "B", value: 4, description: "d" },
      ],
      personalInsight: { description: "ok" },
    };
    mockGenerate.mockResolvedValue({ data: responseData });

    const result = await postOnboardingFeedback({ answers: {} });

    expect(result).toBe(responseData);
  });

  it("includes comparisonItems in the returned data when present in the response", async () => {
    const responseData = {
      metrics: [
        { id: "energy", label: "Energy Level", value: 70, description: "High energy." },
        { id: "clarity", label: "Mental Clarity", value: 65, description: "Clear mind." },
        { id: "resilience", label: "Resilience", value: 60, description: "Bouncing back." },
        { id: "balance", label: "Life Balance", value: 55, description: "Good balance." },
      ],
      personalInsight: { description: "You are on track." },
      comparisonItems: [
        { label: "Mood clarity", now: "Foggy", goal: "Crystal clear" },
        { label: "Emotional balance", now: "Up & down", goal: "Steady" },
        { label: "Self-awareness", now: "Guessing", goal: "Finally clicking" },
      ],
    };
    mockGenerate.mockResolvedValue({ data: responseData });

    const result = await postOnboardingFeedback({ answers: { mood: "stressed" } });

    expect(result.comparisonItems).toHaveLength(3);
    expect(result.comparisonItems![0]).toEqual({
      label: "Mood clarity",
      now: "Foggy",
      goal: "Crystal clear",
    });
  });
});
