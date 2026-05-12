import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/core/constants/query-keys.const";
import { getMySubscription } from "../api";

export const useMySubscriptionQuery = () =>
  useQuery({
    queryKey: [QUERY_KEYS.mySubscription],
    queryFn: getMySubscription,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
