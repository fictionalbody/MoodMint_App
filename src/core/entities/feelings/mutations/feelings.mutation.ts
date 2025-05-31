import { useMutation, useQueryClient } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/core/constants";
import axios from "axios";
import { feelingsApi } from "..";
import { message } from "antd";

export const useFeelingsMutation = () => {
  const queryClient = useQueryClient();
  const { data, isSuccess, isPending, mutate } = useMutation({
    mutationKey: [QUERY_KEYS.feelingsMutation],
    mutationFn: (...payload: Parameters<typeof feelingsApi.postFeelings>) =>
      feelingsApi.postFeelings(...payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.feelings] });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.feelingsBestWorst],
      });
    },
    onError: (error) => {
      console.error(error);

      if (axios.isAxiosError(error)) {
        message.open({
          type: "error",
          content: error.response?.data.message,
        });
      }
    },
  });

  return {
    data,
    isPending,
    isSuccess,
    mutate,
  };
};
