/**
 * @vitest-environment node
 */
import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock baseAPI before importing the module under test
vi.mock("@/core/api", () => ({
  baseAPI: {
    instance: {
      post: vi.fn(),
    },
  },
}));

import { baseAPI } from "@/core/api";
import { postOnboardingFeedback } from "./post-onboarding-feedback.api";

describe("postOnboardingFeedback", () => {
  const mockPost = vi.mocked(baseAPI.instance.post);

  beforeEach(() => {
    mockPost.mockReset();
  });

  it("POSTs to /ai/onboarding-feedback with the given params", async () => {
    const params = { answers: { mood: "stressed", goal: "sleep" } };
    const responseData = { title: "Rest well", description: "Sleep matters." };
    mockPost.mockResolvedValue({ data: responseData });

    const result = await postOnboardingFeedback(params);

    expect(mockPost).toHaveBeenCalledWith("/ai/onboarding-feedback", params);
    expect(result).toEqual(responseData);
  });

  it("POSTs with array answers correctly", async () => {
    const params = { answers: { reasons: ["work", "health"], mood: "anxious" } };
    const responseData = { title: "One step at a time", description: "You're juggling a lot." };
    mockPost.mockResolvedValue({ data: responseData });

    const result = await postOnboardingFeedback(params);

    expect(mockPost).toHaveBeenCalledWith("/ai/onboarding-feedback", params);
    expect(result).toEqual(responseData);
  });

  it("propagates errors thrown by baseAPI", async () => {
    mockPost.mockRejectedValue(new Error("Network error"));

    await expect(postOnboardingFeedback({ answers: {} })).rejects.toThrow("Network error");
  });

  it("returns the response data directly from the axios response", async () => {
    const responseData = { title: "", description: "" };
    mockPost.mockResolvedValue({ data: responseData });

    const result = await postOnboardingFeedback({ answers: {} });

    expect(result).toBe(responseData);
  });
});
