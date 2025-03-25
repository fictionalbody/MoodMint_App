import { skipToken, useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/core/constants";
import { thoughtsApi } from "../api";

export const useThoughtQuery = (id: string | undefined) => {
  return useQuery({
    queryKey: [QUERY_KEYS.thought, id],
    queryFn: id ? () => thoughtsApi.getThoughtById(id) : skipToken,
    enabled: !!id,
  });
};
