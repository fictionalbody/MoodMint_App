import { baseAPI } from "@/core/api";

export const emailConfirm = async (token: string) => {
  return (await baseAPI.verifyEmail({ token })).data;
};
