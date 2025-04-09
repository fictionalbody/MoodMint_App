import { CreateFeelingsDto } from "@/generated-base-api/data-contracts";
import { baseAPI } from "@/core/api";

export const postFeelings = async (params: CreateFeelingsDto) => {
  return (await baseAPI.createFeelings(params)).data;
};
