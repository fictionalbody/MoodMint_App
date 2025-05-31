import { FrequentEmotionsQueryDto } from "@/generated-base-api/data-contracts";
import { baseAPI } from "@/core/api";

export const getEmotionsStatsFrequent = async (
  params: FrequentEmotionsQueryDto
) => {
  return (await baseAPI.getFrequentEmotions(params)).data;
};
