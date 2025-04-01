import { baseAPI } from "@/core/api";

export const getEmotionsDict = async () => {
  return (await baseAPI.getEmotionsDict()).data;
};
