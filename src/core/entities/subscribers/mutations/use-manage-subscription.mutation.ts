import { useMutation } from "@tanstack/react-query";
import { message } from "antd";
import axios from "axios";

import { manageSubscription } from "../api";

export const useManageSubscriptionMutation = () => {
  const { isPending, mutate } = useMutation({
    mutationFn: manageSubscription,
    onSuccess: ({ url }) => {
      window.location.assign(url);
    },
    onError: (error) => {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        message.warning("No subscription found");
      } else {
        message.error("Something went wrong");
      }
    },
  });

  return { isPending, mutate };
};
