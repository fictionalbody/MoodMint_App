import axios from "axios";
import { message } from "antd";
import { QUERY_KEYS } from "@/core/constants";
import { useMutation } from "@tanstack/react-query";
import { authApi } from "..";
import { tokenUtils } from "@/utils";

export const useEmailConfirmMutation = () => {
  const { data, isPending, mutate } = useMutation({
    mutationKey: [QUERY_KEYS.emailConfirm],
    mutationFn: (...payload: Parameters<typeof authApi.emailConfirm>) =>
      authApi.emailConfirm(...payload),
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
    mutate,
  };
};
