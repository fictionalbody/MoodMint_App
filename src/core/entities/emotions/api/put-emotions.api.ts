import { CreateEmotionDto } from "@/generated-base-api/data-contracts";
import { baseAPI } from "@/core/api";

export const putEmotions = async (params: CreateEmotionDto) => {
  return (await baseAPI.updateEmotions(params)).data;
};
