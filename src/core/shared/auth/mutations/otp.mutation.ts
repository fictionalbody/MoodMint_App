import { QUERY_KEYS } from "@/core/constants";
import { authApi } from "..";
import axios from "axios";
import { message } from "antd";
import { useMutation } from "@tanstack/react-query";

export const useOtpMutation = () => {
  const { data, isPending, isSuccess, mutate } = useMutation({
    mutationKey: [QUERY_KEYS.otpMutation],
    mutationFn: (...payload: Parameters<typeof authApi.createOtp>) => {
      console.log(...payload);
      return authApi.createOtp(...payload);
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
