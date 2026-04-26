import { useInfiniteQuery } from "@tanstack/react-query";
import {
  PaginatedQueryDto,
} from "@/generated-base-api/data-contracts";

import { QUERY_KEYS } from "@/core/constants";
import { thoughtsApi } from "../api";

type TParams = {
  baseParams?: PaginatedQueryDto;
};

export const useInfiniteThoughtsQuery = ({
  baseParams,
}: TParams) => {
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
