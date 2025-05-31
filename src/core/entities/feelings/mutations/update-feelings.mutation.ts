import { useMutation, useQueryClient } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/core/constants";
import axios from "axios";
import { feelingsApi } from "..";
import { message } from "antd";

export const useUpdateFeelingsMutation = () => {
  const queryClient = useQueryClient();
  const { data, isSuccess, isPending, mutate } = useMutation({
    mutationKey: [QUERY_KEYS.updFeelingsMutation],
    mutationFn: (...payload: Parameters<typeof feelingsApi.putFeelings>) =>
      feelingsApi.putFeelings(...payload),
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
