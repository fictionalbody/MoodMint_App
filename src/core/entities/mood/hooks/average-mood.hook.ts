import { MoodDto } from "@/generated-base-api/data-contracts";
import { useMemo } from "react";

export function useAverageMood(moods?: MoodDto[]): string {
  return useMemo(() => {
    if (!moods?.length) return "0";

    const total = moods.reduce((sum, entry) => sum + entry.rating, 0);
    return (total / moods.length).toFixed(1);
  }, [moods]);
}
