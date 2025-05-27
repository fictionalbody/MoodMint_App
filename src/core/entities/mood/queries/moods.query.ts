import {
  MoodFindAllDto,
  PaginatedQueryDto,
} from "@/generated-base-api/data-contracts";
import {
  UseQueryOptions,
  UseQueryResult,
  useQuery,
} from "@tanstack/react-query";

import { QUERY_KEYS } from "@/core/constants";
import { moodsApi } from "..";

export const useMoodsQuery = <TSelected = MoodFindAllDto>(
  params: PaginatedQueryDto,
  options?: Pick<
    UseQueryOptions<MoodFindAllDto, Error, TSelected>,
    "select" | "enabled"
  >
): UseQueryResult<TSelected> => {
  return useQuery<MoodFindAllDto, Error, TSelected>({
    queryKey: [QUERY_KEYS.moods, params],
    queryFn: () => {
      return moodsApi.getMoods(params);
    },
    ...options,
  });
};
