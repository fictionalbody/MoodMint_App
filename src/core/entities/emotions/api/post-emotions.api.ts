import { CreateEmotionDto } from "@/generated-base-api/data-contracts";
import { baseAPI } from "@/core/api";

export const postEmotions = async (params: CreateEmotionDto) => {
  return (await baseAPI.createEmotions(params)).data;
};
