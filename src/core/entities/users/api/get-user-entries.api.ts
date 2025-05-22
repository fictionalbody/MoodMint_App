import { DateRangeQueryDto } from "@/generated-base-api/data-contracts";
import { baseAPI } from "@/core/api";

export const getUserEntries = async (
  id: string,
  params?: DateRangeQueryDto
) => {
  return (await baseAPI.getUserWithEntitiesByPeriod(id, params)).data;
};
