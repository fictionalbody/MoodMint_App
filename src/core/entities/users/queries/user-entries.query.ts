import {
  DateRangeQueryDto,
  ResponseUserEntriesDto,
} from "@/generated-base-api/data-contracts";
import {
  UseQueryOptions,
  UseQueryResult,
  skipToken,
  useQuery,
} from "@tanstack/react-query";

import { QUERY_KEYS } from "@/core/constants";
import { usersApi } from "..";

export const useUserEntriesQuery = <TSelected = ResponseUserEntriesDto>({
  id,
  params,
  options,
}: {
  id: string | undefined;
  params?: DateRangeQueryDto;
  options?: Pick<
    UseQueryOptions<ResponseUserEntriesDto, Error, TSelected>,
    "select"
  >;
}): UseQueryResult<TSelected> => {
  return useQuery<ResponseUserEntriesDto, Error, TSelected>({
    queryKey: [QUERY_KEYS.userEntries, id, params],
    queryFn: id ? () => usersApi.getUserEntries(id, params) : skipToken,
    enabled: !!id,
    ...options,
  });
};
