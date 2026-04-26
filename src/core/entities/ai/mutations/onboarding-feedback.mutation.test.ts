/**
 * @vitest-environment node
 */
import { describe, it, expect, vi } from "vitest";

// Mock the API module so the mutation does not make real HTTP calls
vi.mock("../api", () => ({
  postOnboardingFeedback: vi.fn(),
}));

// Mock @tanstack/react-query to capture mutation config without a React context
const capturedMutationConfig: Record<string, unknown>[] = [];

vi.mock("@tanstack/react-query", () => ({
  useMutation: vi.fn((config: Record<string, unknown>) => {
    capturedMutationConfig.push(config);
    return { mutate: vi.fn(), data: undefined, isPending: false };
  }),
}));

import { QUERY_KEYS } from "@/core/constants";
import { postOnboardingFeedback } from "../api";
import { useOnboardingFeedbackMutation } from "./onboarding-feedback.mutation";

describe("useOnboardingFeedbackMutation", () => {
  it("configures the mutation with the aiOnboardingFeedback query key", () => {
    useOnboardingFeedbackMutation();

    const config = capturedMutationConfig[capturedMutationConfig.length - 1];
    expect(config.mutationKey).toEqual([QUERY_KEYS.aiOnboardingFeedback]);
  });

  it("uses postOnboardingFeedback as the mutationFn", async () => {
    const mockResponse = {
      metrics: [
        { id: 'energy', label: 'Energy Level', value: 70, description: 'Your energy is high.' },
        { id: 'clarity', label: 'Mental Clarity', value: 65, description: 'Your clarity is solid.' },
        { id: 'resilience', label: 'Resilience', value: 60, description: 'Resilience is strong.' },
        { id: 'balance', label: 'Life Balance', value: 55, description: 'Balance is good.' },
      ],
      personalInsight: { description: 'You are on the right path.' },
    };
    vi.mocked(postOnboardingFeedback).mockResolvedValue(mockResponse);

    useOnboardingFeedbackMutation();

    const config = capturedMutationConfig[capturedMutationConfig.length - 1];
    const mutationFn = config.mutationFn as (params: unknown) => Promise<unknown>;
    const params = { answers: { mood: "happy" } };

    const result = await mutationFn(params);

    expect(postOnboardingFeedback).toHaveBeenCalledWith(params);
    expect(result).toEqual(mockResponse);
  });

  it("returns useMutation result object", () => {
    const result = useOnboardingFeedbackMutation();

    expect(result).toHaveProperty("mutate");
    expect(result).toHaveProperty("data");
    expect(result).toHaveProperty("isPending");
  });
});
