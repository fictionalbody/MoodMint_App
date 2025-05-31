import {
  BestWorstFeelingsDto,
  BestWorstFeelingsQueryDto,
} from "@/generated-base-api/data-contracts";
import {
  UseQueryOptions,
  UseQueryResult,
  useQuery,
} from "@tanstack/react-query";

import { QUERY_KEYS } from "@/core/constants";
import { feelingsApi } from "..";
import { skipToken } from "@tanstack/react-query";

export const useFeelingsBestWorstQuery = <
  TSelected = BestWorstFeelingsDto
>(args?: {
  params?: BestWorstFeelingsQueryDto;
  options?: Pick<
    UseQueryOptions<BestWorstFeelingsDto, Error, TSelected>,
    "select" | "enabled"
  >;
}): UseQueryResult<TSelected> => {
  const { params, options } = args || {};
  return useQuery<BestWorstFeelingsDto, Error, TSelected>({
    queryKey: [QUERY_KEYS.feelingsBestWorst, params],
    queryFn: params
      ? () => feelingsApi.getBestWorstFeelings(params)
      : skipToken,
    enabled: Boolean(params),

    ...options,
  });
};
