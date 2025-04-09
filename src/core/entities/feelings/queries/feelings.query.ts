import {
  FeelingFindAllDto,
  PaginatedQueryDto,
} from "@/generated-base-api/data-contracts";
import {
  UseQueryOptions,
  UseQueryResult,
  useQuery,
} from "@tanstack/react-query";

import { QUERY_KEYS } from "@/core/constants";
import { feelingsApi } from "..";

export const useFeelingsQuery = <TSelected = FeelingFindAllDto>({
  params,
  options,
}: {
  params?: PaginatedQueryDto;
  options?: Pick<
    UseQueryOptions<FeelingFindAllDto, Error, TSelected>,
    "select" | "enabled"
  >;
}): UseQueryResult<TSelected> => {
  return useQuery<FeelingFindAllDto, Error, TSelected>({
    queryKey: [QUERY_KEYS.feelings, params],
    queryFn: () => feelingsApi.getAllFeelings(params),
    ...options,
  });
};
