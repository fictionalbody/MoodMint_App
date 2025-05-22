import { CreateFeelingsDto } from "@/generated-base-api/data-contracts";
import { baseAPI } from "@/core/api";

export const putFeelings = async (params: CreateFeelingsDto) => {
  return (await baseAPI.updateFeelings(params)).data;
};
