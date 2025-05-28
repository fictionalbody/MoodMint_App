import { UpdateMoodDto } from "@/generated-base-api/data-contracts";
import { baseAPI } from "@/core/api";

export const updMoodById = async (args: {
  id: string;
  mood: UpdateMoodDto;
}) => {
  const { id, mood } = args;
  return (await baseAPI.updMoodById(id, mood)).data;
};
