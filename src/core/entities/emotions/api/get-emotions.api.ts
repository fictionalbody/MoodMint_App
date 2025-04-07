import { PaginatedQueryDto } from "@/generated-base-api/data-contracts";
import { baseAPI } from "@/core/api";

export const getEmotions = async (params?: PaginatedQueryDto) => {
  return (await baseAPI.getAllEmotions(params)).data;
};
