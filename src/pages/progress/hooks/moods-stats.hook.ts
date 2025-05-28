import {
  MoodDto,
  PaginatedQueryDto,
} from "@/generated-base-api/data-contracts";

import dayjs from "dayjs";
import { moodsQueries } from "@/core/entities/mood";
import { useMemo } from "react";

export const MOOD_BAR_ITEMS = [
  { name: "mood1", label: "down", rating: 1 },
  { name: "mood2", label: "tired", rating: 2 },
  { name: "mood3", label: "okay", rating: 3 },
  { name: "mood4", label: "good", rating: 4 },
  { name: "mood5", label: "great", rating: 5 },
] as const;

export const useMoodStats = (params: PaginatedQueryDto) => {
  const { data: moods, isLoading } = moodsQueries.useMoodsQuery(params);

  const swingsChartData = useMemo(
    () => (moods ? getMoodSwingsChartData(moods.moods) : []),
    [moods]
  );

  const moodBarData = useMemo(
    () => (moods ? getMoodStatsBarData(moods.moods) : []),
    [moods]
  );

  return { swingsChartData, moodBarData, isLoading };
};

function getMoodSwingsChartData(
  moods: MoodDto[]
): { day: number; mood: number }[] {
  return moods.map((mood) => ({
    day: dayjs(mood.createdAt).date(),
    mood: mood.rating,
  }));
}

function getMoodStatsBarData(moods: MoodDto[]) {
  const total = moods.length || 1; // захист від ділення на 0
  return MOOD_BAR_ITEMS.map((item) => {
    const count = moods.filter((m) => m.rating === item.rating).length;
    return {
      name: item.name,
      label: item.label,
      percent: Math.round((count / total) * 100),
    };
  });
}
