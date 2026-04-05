import { useMutation } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/core/constants';
import { postOnboardingFeedback } from '../api';
import type { AiOnboardingFeedbackRequest } from '../types';

export const useOnboardingFeedbackMutation = () => {
  return useMutation({
    mutationKey: [QUERY_KEYS.aiOnboardingFeedback],
    mutationFn: (params: AiOnboardingFeedbackRequest) =>
      postOnboardingFeedback(params),
  });
};
