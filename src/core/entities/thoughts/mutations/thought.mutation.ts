import { useMutation, useQueryClient } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/core/constants";
import axios from "axios";
import { message } from "antd";
import { thoughtsApi } from "../api";

export const useThoughtMutation = () => {
  const queryClient = useQueryClient();
  const { data, isSuccess, isPending, mutate } = useMutation({
    mutationKey: [QUERY_KEYS.moodMutation],
    mutationFn: (...payload: Parameters<typeof thoughtsApi.createThought>) =>
      thoughtsApi.createThought(...payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.thoughts] });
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
