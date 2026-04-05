import { baseAPI } from '@/core/api';
import type { AiOnboardingFeedbackRequest, AiOnboardingFeedbackResponse } from '../types';

export const postOnboardingFeedback = async (
  params: AiOnboardingFeedbackRequest,
): Promise<AiOnboardingFeedbackResponse> => {
  return (
    await baseAPI.instance.post<AiOnboardingFeedbackResponse>(
      '/ai/onboarding-feedback',
      params,
    )
  ).data;
};
