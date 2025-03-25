import { baseAPI } from "@/core/api";
import { PaginatedQueryDto } from "@/generated-base-api/data-contracts";

export const getMoods = async (params?: PaginatedQueryDto) => {
  return (await baseAPI.getAllMoods(params)).data;
};
