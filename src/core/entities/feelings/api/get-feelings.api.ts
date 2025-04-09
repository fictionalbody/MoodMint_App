import { PaginatedQueryDto } from "@/generated-base-api/data-contracts";
import { baseAPI } from "@/core/api";

export const getAllFeelings = async (params?: PaginatedQueryDto) => {
  return (await baseAPI.getAllFeelings(params)).data;
};
