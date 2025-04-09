import { baseAPI } from "@/core/api";

export const getFeelingsDict = async () => {
  return (await baseAPI.getFeelingsDict()).data;
};
