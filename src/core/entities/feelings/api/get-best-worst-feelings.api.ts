import { BestWorstFeelingsQueryDto } from "@/generated-base-api/data-contracts";
import { baseAPI } from "@/core/api";

export const getBestWorstFeelings = async (
  params: BestWorstFeelingsQueryDto
) => {
  return (await baseAPI.getBestWorstFeelings(params)).data;
};
