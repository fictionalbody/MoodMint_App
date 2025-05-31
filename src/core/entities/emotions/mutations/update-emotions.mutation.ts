import { useMutation, useQueryClient } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/core/constants";
import axios from "axios";
import { emotionsApi } from "..";
import { message } from "antd";

export const useUpdateEmotionsMutation = () => {
  const queryClient = useQueryClient();
  const { data, isSuccess, isPending, mutate } = useMutation({
    mutationKey: [QUERY_KEYS.updEmotionsMutation],
    mutationFn: (...payload: Parameters<typeof emotionsApi.putEmotions>) =>
      emotionsApi.putEmotions(...payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.emotions] });
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.emotionsStatsFrequent],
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
