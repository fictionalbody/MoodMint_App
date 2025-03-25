import { useMutation, useQueryClient } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/core/constants";
import { UpdateThoughtDto } from "@/generated-base-api/data-contracts";
import axios from "axios";
import { message } from "antd";
import { thoughtsApi } from "../api";

export const useThoughtUpdMutation = () => {
  const queryClient = useQueryClient();
  const { data, isPending, isSuccess, mutate } = useMutation({
    mutationKey: [QUERY_KEYS.moodMutation],
    mutationFn: (payload: { id: string; thought: UpdateThoughtDto }) =>
      thoughtsApi.updThought(payload.id, payload.thought),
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
