import { useEffect, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/core/constants';
import { getCachedFeedback, stableAnswersHash, useOnboardingFeedbackQuery } from '@/core/entities/ai';
import { usePrefetchPaddlePrices } from '@/core/entities/products';
import type { AnyFunnelStep, FunnelPaywallStep } from '@/core/entities/funnel';
import type { AiResponseDto } from '@/generated-base-api/data-contracts';

type Answers = Record<string, string | string[]>;

const FALLBACK_TIMEOUT_MS = 15_000;
const CACHE_HIT_DURATION_MS = 8_000;
const NETWORK_DURATION_MS = 15_000;

interface OrchestratorResult {
  durationMs: number;
  data: AiResponseDto | undefined;
  isFallback: boolean;
}

function extractPaywallPriceIds(steps: AnyFunnelStep[]): string[] {
  return steps
    .filter((s): s is FunnelPaywallStep => s.type === 'paywall')
    .flatMap((s) => s.plans.map((p) => p.providerPriceId))
    .filter(Boolean);
}

export function useOnboardingSummaryStepOrchestrator(
  answers: Answers,
  steps: AnyFunnelStep[],
): OrchestratorResult {
  const queryClient = useQueryClient();
  const hash = useMemo(() => stableAnswersHash(answers), [answers]);

  const cached = useMemo(() => {
    const entry = getCachedFeedback();
    return entry && entry.hash === hash ? entry.data : undefined;
  }, [hash]);

  const isCacheHit = cached !== undefined;
  const [isTimedOut, setIsTimedOut] = useState(false);

  const { data, isError } = useOnboardingFeedbackQuery(answers, hash, {
    enabled: !isCacheHit,
  });

  const prefetchPaddlePrices = usePrefetchPaddlePrices();

  useEffect(() => {
    const priceIds = extractPaywallPriceIds(steps);
    prefetchPaddlePrices(priceIds, import.meta.env.VITE_PADDLE_DISCOUNT_ID);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isCacheHit) return;
    const id = window.setTimeout(() => {
      queryClient.cancelQueries({ queryKey: [QUERY_KEYS.aiOnboardingFeedback, hash] });
      setIsTimedOut(true);
    }, FALLBACK_TIMEOUT_MS);
    return () => window.clearTimeout(id);
  }, [hash, isCacheHit, queryClient]);

  const durationMs = isCacheHit ? CACHE_HIT_DURATION_MS : NETWORK_DURATION_MS;
  const isFallback = !data && (isTimedOut || isError);

  return { durationMs, data, isFallback };
}
