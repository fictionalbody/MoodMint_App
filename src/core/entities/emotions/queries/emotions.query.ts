import {
  EmotionFindAllDto,
  PaginatedQueryDto,
} from "@/generated-base-api/data-contracts";
import {
  UseQueryOptions,
  UseQueryResult,
  useQuery,
} from "@tanstack/react-query";

import { QUERY_KEYS } from "@/core/constants";
import { emotionsApi } from "..";

export const useEmotionsQuery = <TSelected = EmotionFindAllDto>({
  params,
  options,
}: {
  params?: PaginatedQueryDto;
  options?: Pick<
    UseQueryOptions<EmotionFindAllDto, Error, TSelected>,
    "select" | "enabled"
  >;
}): UseQueryResult<TSelected> => {
  return useQuery<EmotionFindAllDto, Error, TSelected>({
    queryKey: [QUERY_KEYS.emotions, params],
    queryFn: () => emotionsApi.getEmotions(params),
    ...options,
  });
};
