import { baseAPI } from "@/core/api";
import { ManageSubscriptionResponseDto } from "@/generated-base-api/data-contracts";

export const manageSubscription = async (): Promise<ManageSubscriptionResponseDto> =>
  (await baseAPI.manageSubscription()).data;
