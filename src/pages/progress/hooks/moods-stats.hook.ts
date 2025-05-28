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
  const {
    data: moods,
    isLoading,
    isSuccess,
  } = moodsQueries.useMoodsQuery(params);

  const swingsChartData = useMemo(
    () => (moods ? getMoodSwingsChartData(moods.moods) : []),
    [moods]
  );

  const moodBarData = useMemo(
    () => (moods ? getMoodStatsBarData(moods.moods) : []),
    [moods]
  );

  return { swingsChartData, moodBarData, isLoading, isSuccess };
};

function getMoodSwingsChartData(
  moods: MoodDto[]
): { day: number; mood: number }[] {
  return moods.map((mood) => ({
    day: dayjs(mood.createdAt).date(),
    mood: mood.rating,
  }));
}

export function getMoodStatsBarData(moods: MoodDto[]) {
  if (!moods.length) {
    return MOOD_BAR_ITEMS.map((item) => ({
      name: item.name,
      label: item.label,
      percent: 0,
    }));
  }

  const total = moods.length;
  const countByRating: Record<number, number> = {};
  for (const m of moods) {
    countByRating[m.rating] = (countByRating[m.rating] || 0) + 1;
  }

  const rawPercents = MOOD_BAR_ITEMS.map(
    (item) => ((countByRating[item.rating] || 0) / total) * 100
  );

  let sum = 0;
  const result = MOOD_BAR_ITEMS.map((item, i) => {
    let percent;
    if (i === MOOD_BAR_ITEMS.length - 1) {
      percent = Math.max(0, 100 - sum);
    } else {
      percent = Math.round(rawPercents[i]);
      sum += percent;
    }
    return {
      name: item.name,
      label: item.label,
      percent,
    };
  });

  return result;
}
