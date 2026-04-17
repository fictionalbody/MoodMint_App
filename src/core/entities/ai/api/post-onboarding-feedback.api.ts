import { baseAPI } from '@/core/api';
import type { GenerateOnboardingFeedbackDto } from '@/generated-base-api/data-contracts';

export const postOnboardingFeedback = async (
  params: GenerateOnboardingFeedbackDto,
  signal?: AbortSignal,
) => {
  return (await baseAPI.generateOnboardingFeedback(params, { signal })).data;
};
