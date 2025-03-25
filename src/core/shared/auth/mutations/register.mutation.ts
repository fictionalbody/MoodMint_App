import axios from "axios";
import { message } from "antd";
import { QUERY_KEYS } from "@/core/constants";
import { useMutation } from "@tanstack/react-query";
import { authApi } from "..";
import { tokenUtils } from "@/utils";
import { APP_URLS } from "@/configs";
import { RegisterUserDto } from "@/generated-base-api/data-contracts";

export const useRegisterMutation = () => {
  const confirmUrl =
    document && document.location.origin + APP_URLS.confirmation;

  const { data, isPending, mutate } = useMutation({
    mutationKey: [QUERY_KEYS.register],
    mutationFn: (payload: Omit<RegisterUserDto, "confirmUrl">) =>
      authApi.register({ ...payload, confirmUrl: confirmUrl }),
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
