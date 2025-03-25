import { InfiniteData, useInfiniteQuery } from "@tanstack/react-query";
import {
  PaginatedQueryDto,
  ThoughtListDto,
} from "@/generated-base-api/data-contracts";

import { QUERY_KEYS } from "@/core/constants";
import { thoughtsApi } from "../api";

type TParams<I = ThoughtListDto> = {
  baseParams?: PaginatedQueryDto;
};

export const useInfiniteThoughtsQuery = <I = ThoughtListDto>({
  baseParams,
}: TParams<I>) => {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.thoughts, baseParams],
    queryFn: async ({ pageParam = 1 }) => {
      return thoughtsApi.getAllThought({
        ...baseParams,
        page: pageParam,
      });
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const pageSize = baseParams?.pageSize || 10;
      const totalPages = Math.ceil(lastPage.total / pageSize);
      return allPages.length < totalPages ? allPages.length + 1 : undefined;
    },
  });
};
