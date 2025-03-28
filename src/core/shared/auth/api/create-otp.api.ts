import { CreateOtpDto } from "@/generated-base-api/data-contracts";
import { baseAPI } from "@/core/api";

export const createOtp = async (payload: CreateOtpDto) => {
  return (await baseAPI.createOtp(payload)).data;
};
