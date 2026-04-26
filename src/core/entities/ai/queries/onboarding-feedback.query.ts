import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/core/constants';
import { LOCAL_STORAGE_KEYS } from '@/configs/local-storage-keys';
import { postOnboardingFeedback } from '../api';
import type { AiResponseDto } from '@/generated-base-api/data-contracts';

type Answers = Record<string, string | string[]>;

export type CacheEntry = { hash: string; data: AiResponseDto };

export function getCachedFeedback(): CacheEntry | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.aiOnboardingFeedbackCache);
    if (!raw) return null;
    return JSON.parse(raw) as CacheEntry;
  } catch {
    return null;
  }
}

export function saveCachedFeedback(entry: CacheEntry): void {
  try {
    localStorage.setItem(
      LOCAL_STORAGE_KEYS.aiOnboardingFeedbackCache,
      JSON.stringify(entry),
    );
  } catch {
    // silently ignore storage quota errors
  }
}

export function clearCachedFeedback(): void {
  localStorage.removeItem(LOCAL_STORAGE_KEYS.aiOnboardingFeedbackCache);
}

export function getInitialDataForHash(hash: string): AiResponseDto | undefined {
  const entry = getCachedFeedback();
  return entry?.hash === hash ? entry.data : undefined;
}

interface FeedbackQueryOptions {
  enabled?: boolean;
}

export const useOnboardingFeedbackQuery = (
  answers: Answers,
  hash: string,
  options: FeedbackQueryOptions = {},
) => {
  const hasAnswers = Object.keys(answers).length > 0;

  return useQuery({
    queryKey: [QUERY_KEYS.aiOnboardingFeedback, hash],
    queryFn: async ({ signal }) => {
      const result = await postOnboardingFeedback({ answers }, signal);
      saveCachedFeedback({ hash, data: result });
      return result;
    },
    enabled: hasAnswers && (options.enabled ?? true),
    staleTime: Infinity,
    initialData: () => getInitialDataForHash(hash),
  });
};
