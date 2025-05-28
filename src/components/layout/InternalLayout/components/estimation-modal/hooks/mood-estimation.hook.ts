import { moodsMutations, moodsQueries } from "@/core/entities/mood";

import dayjs from "dayjs";
import { generalStores } from "@/core/shared/general";
import { useMemo } from "react";

export const useMoodEstimation = () => {
  const { date: estimationDate } = generalStores.useEstimationManageStore();
  const dateRange = useMemo(() => {
    if (!estimationDate) return;
    const day = dayjs(estimationDate);
    return {
      from: day.startOf("day").toISOString(),
      to: day.endOf("day").toISOString(),
    };
  }, [estimationDate]);
  const {
    data: existMoods,
    isLoading: isLoadingExistMoods,
    isSuccess: isSuccessExistMoods,
  } = moodsQueries.useMoodsQuery({ ...dateRange }, { enabled: !!dateRange });

  const {
    isSuccess: isSuccessMoodMutation,
    isPending: isPendingMoodMutation,
    mutate: mutateMood,
    reset: resetMood,
  } = moodsMutations.useMoodMutation();
  const {
    isSuccess: isSuccessMoodUpdMutation,
    isPending: isPendingMoodUpdMutation,
    mutate: mutateMoodUpd,
    reset: resetMoodUpd,
  } = moodsMutations.useMoodUpdMutation();

  const saveMood = (rating: number) => {
    if (!estimationDate) throw new Error("Estimation Date is not set");
    const mood = existMoods?.moods[0];
    mood?.id
      ? mutateMoodUpd({
          id: mood.id,
          mood: { rating },
        })
      : mutateMood({
          rating: rating,
          createdAt: dayjs(estimationDate).toISOString(),
        });
  };

  return {
    existMoods,
    isLoadingExistMoods,
    isSuccessExistMoods,
    isPendingMoodMutation,
    isSuccessMoodMutation,
    isPendingMoodUpdMutation,
    isSuccessMoodUpdMutation,
    saveMood,
    resetMoodUpd,
    resetMood,
  };
};
