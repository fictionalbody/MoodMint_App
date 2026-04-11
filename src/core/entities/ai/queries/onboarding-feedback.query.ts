import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/core/constants';
import { postOnboardingFeedback } from '../api';
import { stableAnswersHash } from '../utils/answers-hash';
import { LOCAL_STORAGE_KEYS } from '@/configs/local-storage-keys';
import type { AiResponseDto } from '@/generated-base-api/data-contracts';

type Answers = Record<string, string | string[]>;

function getCached(hash: string): AiResponseDto | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.aiOnboardingFeedbackCache);
    if (!raw) return null;
    return (JSON.parse(raw) as Record<string, AiResponseDto>)[hash] ?? null;
  } catch {
    return null;
  }
}

function saveCache(hash: string, data: AiResponseDto): void {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.aiOnboardingFeedbackCache);
    const store = raw ? (JSON.parse(raw) as Record<string, AiResponseDto>) : {};
    store[hash] = data;
    localStorage.setItem(
      LOCAL_STORAGE_KEYS.aiOnboardingFeedbackCache,
      JSON.stringify(store)
    );
  } catch {
    // silently ignore storage quota errors
  }
}

export const useOnboardingFeedbackQuery = (answers: Answers) => {
  const hash = stableAnswersHash(answers);

  return useQuery({
    queryKey: [QUERY_KEYS.aiOnboardingFeedback, hash],
    queryFn: async () => {
      const cached = getCached(hash);
      if (cached) return cached;
      const result = await postOnboardingFeedback({ answers });
      saveCache(hash, result);
      return result;
    },
    enabled: Object.keys(answers).length > 0,
    // staleTime: Infinity is the global default — same hash deduped in-session
  });
};
