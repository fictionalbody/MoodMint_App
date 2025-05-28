import { useMutation, useQueryClient } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/core/constants";
import axios from "axios";
import { message } from "antd";
import { moodsApi } from "..";

export const useMoodMutation = () => {
  const queryClient = useQueryClient();
  const { data, isPending, isSuccess, mutate, reset } = useMutation({
    mutationKey: [QUERY_KEYS.moodMutation],
    mutationFn: (...payload: Parameters<typeof moodsApi.createMoods>) =>
      moodsApi.createMoods(...payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.moods],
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
    reset,
  };
};
