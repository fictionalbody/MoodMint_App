import { CreateMoodDto } from "@/generated-base-api/data-contracts";
import { baseAPI } from "@/core/api";

export const createMoods = async (mood: CreateMoodDto) => {
  return (await baseAPI.createMood(mood)).data;
};
