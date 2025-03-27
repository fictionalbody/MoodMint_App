import { UpdatePasswordDto } from "@/generated-base-api/data-contracts";
import { baseAPI } from "@/core/api";

export const changePassword = async (payload: UpdatePasswordDto) => {
  return (await baseAPI.updatePassword(payload)).data;
};
