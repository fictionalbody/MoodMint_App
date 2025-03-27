import { baseAPI } from "@/core/api";

export const logout = async () => {
  return (await baseAPI.logout()).data;
};
