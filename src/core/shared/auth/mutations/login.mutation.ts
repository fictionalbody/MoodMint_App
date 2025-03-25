import { QUERY_KEYS } from "@/core/constants";
import { authApi } from "..";
import axios from "axios";
import { message } from "antd";
import { tokenUtils } from "@/utils";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

type TParams = {
  redirectUrl: string;
};

export const useLoginMutation = ({ redirectUrl }: TParams) => {
  const navigate = useNavigate();
  const { data, isPending, isSuccess, mutate } = useMutation({
    mutationKey: [QUERY_KEYS.login],
    mutationFn: (...payload: Parameters<typeof authApi.login>) =>
      authApi.login(...payload),
    onSuccess: (data) => {
      tokenUtils.login(data.access_token);
      console.log(tokenUtils.getToken());
      navigate(redirectUrl);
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
