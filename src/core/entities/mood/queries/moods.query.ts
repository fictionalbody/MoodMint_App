import { QUERY_KEYS } from "@/core/constants";
import { PaginatedQueryDto } from "@/generated-base-api/data-contracts";
import { useQuery } from "@tanstack/react-query";
import { moodsApi } from "..";

export const useMoodsQuery = (params: PaginatedQueryDto) => {
  return useQuery({
    queryKey: [QUERY_KEYS.moods, params],
    queryFn: () => {
      return moodsApi.getMoods(params);
    },
  });
};
