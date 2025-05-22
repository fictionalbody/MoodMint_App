import { MoodDto } from "@/generated-base-api/data-contracts";
import { useMemo } from "react";

type TResult = {
  rating: string;
  isCalculated: boolean;
};
export function useAverageMood(moods?: MoodDto[]): TResult {
  return useMemo(() => {
    if (!moods || moods.length === 0)
      return { rating: "0", isCalculated: false };
    const sum = moods.reduce((acc, entry) => acc + entry.rating, 0);
    return { rating: (sum / moods.length).toFixed(1), isCalculated: true };
  }, [moods]);
}
