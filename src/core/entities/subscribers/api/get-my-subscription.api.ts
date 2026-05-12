import { AxiosError } from "axios";

import { baseAPI } from "@/core/api";
import { SubscriberDto } from "@/generated-base-api/data-contracts";

export const getMySubscription = async (): Promise<SubscriberDto | null> => {
  try {
    return (await baseAPI.getMySubscription()).data || null;
  } catch (err) {
    if (err instanceof AxiosError && err.response?.status === 404) return null;
    throw err;
  }
};
