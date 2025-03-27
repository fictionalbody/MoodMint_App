import { QUERY_KEYS } from "@/core/constants";
import { authApi } from "..";
import axios from "axios";
import { message } from "antd";
import { tokenUtils } from "@/utils";
import { useMutation } from "@tanstack/react-query";

export const useChangePasswordMutation = () => {
  const { data, isPending, isSuccess, mutate } = useMutation({
    mutationKey: [QUERY_KEYS.changePassword],
    mutationFn: (...payload: Parameters<typeof authApi.changePassword>) =>
      authApi.changePassword(...payload),
    onSuccess: (data) => {
      tokenUtils.login(data.access_token);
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
