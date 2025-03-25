import { baseAPI } from "@/core/api";
import { RegisterUserDto } from "@/generated-base-api/data-contracts";

export const register = async (user: RegisterUserDto) => {
  return (await baseAPI.register(user)).data;
};
