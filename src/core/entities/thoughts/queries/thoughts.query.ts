import {
  PaginatedQueryDto,
  ThoughtListDto,
} from "@/generated-base-api/data-contracts";
import {
  UseQueryOptions,
  UseQueryResult,
  useQuery,
} from "@tanstack/react-query";

import { QUERY_KEYS } from "@/core/constants";
import { thoughtsApi } from "../api";

export const useThoughtsQuery = <TSelected = ThoughtListDto>(
  params?: PaginatedQueryDto,
  options?: Pick<
    UseQueryOptions<ThoughtListDto, Error, TSelected>,
    "select" | "enabled"
  >
): UseQueryResult<TSelected> => {
  return useQuery({
    queryKey: [QUERY_KEYS.thoughts, params],
    queryFn: () => thoughtsApi.getAllThought(params),
    ...options,
  });
};
