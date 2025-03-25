import { PaginatedQueryDto } from "@/generated-base-api/data-contracts";
import { QUERY_KEYS } from "@/core/constants";
import { thoughtsApi } from "../api";
import { useQuery } from "@tanstack/react-query";

export const useThoughtsQuery = (params?: PaginatedQueryDto) => {
  return useQuery({
    queryKey: [QUERY_KEYS.thoughts, params],
    queryFn: () => {
      return thoughtsApi.getAllThought(params);
    },
  });
};
