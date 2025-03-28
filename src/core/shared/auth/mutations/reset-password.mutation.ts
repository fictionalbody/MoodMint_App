import { QUERY_KEYS } from "@/core/constants";
import { authApi } from "..";
import axios from "axios";
import { message } from "antd";
import { useMutation } from "@tanstack/react-query";

export const useResetPasswordMutation = () => {
  const { data, isPending, isSuccess, mutate } = useMutation({
    mutationKey: [QUERY_KEYS.resetPassword],
    mutationFn: (...payload: Parameters<typeof authApi.resetPassword>) =>
      authApi.resetPassword(...payload),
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
