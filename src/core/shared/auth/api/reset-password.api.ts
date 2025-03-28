import { VerifyOtpDto } from "@/generated-base-api/data-contracts";
import { baseAPI } from "@/core/api";

export const resetPassword = async (payload: VerifyOtpDto) => {
  return (await baseAPI.resetPassword(payload)).data;
};
