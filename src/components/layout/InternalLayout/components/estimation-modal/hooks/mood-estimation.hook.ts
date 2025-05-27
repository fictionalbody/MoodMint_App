import { moodsMutations, moodsQueries } from "@/core/entities/mood";

import dayjs from "dayjs";
import { generalStores } from "@/core/shared/general";

export const useMoodEstimation = () => {
  const { date: estimationDate } = generalStores.useEstimationManageStore();
  const {
    data: existMoods,
    isLoading: isLoadingExistMoods,
    isSuccess: isSuccessExistMoods,
  } = moodsQueries.useMoodsQuery({
    from: dayjs(estimationDate).startOf("day").toISOString(),
    to: dayjs(estimationDate).endOf("day").toISOString(),
  });

  const {
    isSuccess: isSuccessMoodMutation,
    isPending: isPendingMoodMutation,
    mutate: mutateMood,
  } = moodsMutations.useMoodMutation();

  const saveMood = (rating: number) => {
    if (!estimationDate) throw new Error("Estimation Date is not set");
    mutateMood({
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
    saveMood,
  };
};
