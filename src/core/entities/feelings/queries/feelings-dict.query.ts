import {
  UseQueryOptions,
  UseQueryResult,
  useQuery,
} from "@tanstack/react-query";

import { DictionaryDto } from "@/generated-base-api/data-contracts";
import { QUERY_KEYS } from "@/core/constants";
import { feelingsApi } from "..";

export const useFeelingsDictQuery = <TSelected = DictionaryDto[]>(
  options?: Pick<
    UseQueryOptions<DictionaryDto[], Error, TSelected>,
    "select" | "enabled"
  >
): UseQueryResult<TSelected> => {
  return useQuery<DictionaryDto[], Error, TSelected>({
    queryKey: [QUERY_KEYS.feelingsDict],
    queryFn: () => feelingsApi.getFeelingsDict(),
    staleTime: Infinity,
    gcTime: Infinity,
    ...options,
  });
};
