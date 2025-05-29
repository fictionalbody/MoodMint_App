import { MOOD_LOOPBACK_CONFIG } from "@/configs";
import { MoodDto } from "@/generated-base-api/data-contracts";
import dayjs from "dayjs";
import { moodsQueries } from "@/core/entities/mood";
import { useMemo } from "react";

const { MAX_DATE, MAX_ITEMS } = MOOD_LOOPBACK_CONFIG();
const moodParams = {
  from: MAX_DATE,
  pageSize: MAX_ITEMS,
} as const;
export function useMoodData() {
  const {
    data: moodsResp,
    isLoading,
    isSuccess,
  } = moodsQueries.useMoodsQuery(moodParams);

  const moods = useMemo<MoodDto[]>(
    () => moodsResp?.moods ?? [],
    [moodsResp?.moods]
  );

  const months = useMemo(() => {
    const set = new Set(
      moods.map(({ createdAt }) =>
        dayjs(createdAt).startOf("month").toISOString()
      )
    );
    return Array.from(set);
  }, [moods]);

  return { moods, months, isLoading, isSuccess };
}
