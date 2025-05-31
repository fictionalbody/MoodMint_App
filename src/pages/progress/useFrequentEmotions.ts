import dayjs from "dayjs";
import { emotionsQueries } from "@/core/entities/emotions";
import { useMemo } from "react";

export const useFrequentEmotions = (selectedMonth: string | undefined) => {
  const emotionsParams = useMemo(() => {
    if (!selectedMonth) return;
    return {
      params: {
        from: selectedMonth,
        to: dayjs(selectedMonth).endOf("month").toISOString(),
      },
    };
  }, [selectedMonth]);

  const {
    data: frequentEmotions,
    isLoading: isLoadingEmotions,
    isSuccess: isSuccessEmotions,
  } = emotionsQueries.useEmotionsStatsFrequentQuery(emotionsParams);

  return { frequentEmotions, isLoadingEmotions, isSuccessEmotions };
};
