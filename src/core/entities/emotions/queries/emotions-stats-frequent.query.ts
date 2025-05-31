import {
  FrequentEmotionDto,
  FrequentEmotionsQueryDto,
} from "@/generated-base-api/data-contracts";
import {
  UseQueryOptions,
  UseQueryResult,
  useQuery,
} from "@tanstack/react-query";

import { QUERY_KEYS } from "@/core/constants";
import { emotionsApi } from "..";
import { skipToken } from "@tanstack/react-query";

export const useEmotionsStatsFrequentQuery = <
  TSelected = FrequentEmotionDto[]
>(args?: {
  params?: FrequentEmotionsQueryDto;
  options?: Pick<
    UseQueryOptions<FrequentEmotionDto[], Error, TSelected>,
    "select" | "enabled"
  >;
}): UseQueryResult<TSelected> => {
  const { params, options } = args || {};
  return useQuery<FrequentEmotionDto[], Error, TSelected>({
    queryKey: [QUERY_KEYS.emotionsStatsFrequent, params],
    queryFn: params
      ? () => emotionsApi.getEmotionsStatsFrequent(params)
      : skipToken,
    enabled: Boolean(params),
    ...options,
  });
};
