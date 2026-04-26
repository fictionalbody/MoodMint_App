import { useCallback } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/core/constants';
import { getPaddlePrices } from '../api';
import type { PriceInfo } from '../services/paddle.service';

const STALE_TIME_MS = 5 * 60 * 1000; // 5 minutes

function buildPaddlePricesKey(priceIds: string[], discountId?: string): unknown[] {
  const sorted = [...priceIds].sort();
  return [QUERY_KEYS.paddlePrices, sorted, discountId ?? null];
}

interface UsePaddlePricesQueryResult {
  prices: Record<string, PriceInfo>;
  isLoading: boolean;
}

export function usePaddlePricesQuery(
  priceIds: string[],
  discountId?: string,
): UsePaddlePricesQueryResult {
  const filtered = priceIds.filter(Boolean);

  const { data, isLoading } = useQuery({
    queryKey: buildPaddlePricesKey(filtered, discountId),
    queryFn: () => getPaddlePrices(filtered, discountId),
    enabled: filtered.length > 0,
    staleTime: STALE_TIME_MS,
    select: (items): Record<string, PriceInfo> => {
      const map: Record<string, PriceInfo> = {};
      for (const item of items) map[item.priceId] = item;
      return map;
    },
  });

  return { prices: data ?? {}, isLoading };
}

export function usePrefetchPaddlePrices(): (
  priceIds: string[],
  discountId?: string,
) => Promise<void> {
  const queryClient = useQueryClient();

  return useCallback(
    async (priceIds: string[], discountId?: string) => {
      const filtered = priceIds.filter(Boolean);
      if (filtered.length === 0) return;

      await queryClient.prefetchQuery({
        queryKey: buildPaddlePricesKey(filtered, discountId),
        queryFn: () => getPaddlePrices(filtered, discountId),
        staleTime: STALE_TIME_MS,
      });
    },
    [queryClient],
  );
}

export { buildPaddlePricesKey };
