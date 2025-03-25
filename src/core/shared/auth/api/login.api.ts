import { baseAPI } from "@/core/api";
import { LoginUserDto } from "@/generated-base-api/data-contracts";

export const login = async (payload: LoginUserDto) => {
  return (await baseAPI.login(payload)).data;
};
