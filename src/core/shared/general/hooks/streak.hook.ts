import dayjs from "dayjs";
import { useMemo } from "react";

export const useStreak = <T, K extends keyof T>(
  key: K,
  maxCount: number,
  data?: T[]
) => {
  return useMemo(() => {
    if (!data || data.length === 0) return null;

    const localDates = new Set(
      data
        .map((e) => {
          const dateStr = e[key];
          if (typeof dateStr !== "string") return null;
          return dayjs(dateStr).startOf("day").format("YYYY-MM-DD");
        })
        .filter(Boolean) as string[]
    );

    let streak = 0;
    let day = dayjs().startOf("day");

    if (!localDates.has(day.format("YYYY-MM-DD"))) {
      day = day.subtract(1, "day");
    }

    while (localDates.has(day.format("YYYY-MM-DD"))) {
      streak++;
      if (streak >= maxCount) return streak;
      day = day.subtract(1, "day");
    }

    return streak;
  }, [data, key]);
};
