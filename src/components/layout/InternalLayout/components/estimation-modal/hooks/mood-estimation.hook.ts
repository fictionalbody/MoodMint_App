import { moodsHooks, moodsMutations, moodsQueries } from "@/core/entities/mood";
import dayjs from "dayjs";

const fromMoods = dayjs().startOf("day").subtract(7, "day").toISOString();

export const useMoodEstimation = () => {
  const {
    data: existMoods,
    isLoading: isLoadingExistMoods,
    isSuccess: isSuccessExistMoods,
  } = moodsQueries.useMoodsQuery({
    from: fromMoods,
  });
  const { isCalculated: isCalculatedRating, rating } =
    moodsHooks.useAverageMood(existMoods?.moods);

  const {
    isSuccess: isSuccessMoodMutation,
    isPending: isPendingMoodMutation,
    mutate: mutateMood,
  } = moodsMutations.useMoodMutation();

  const saveMood = (rating: number) => {
    mutateMood({ rating: rating });
  };

  return {
    existMoods,
    isLoadingExistMoods,
    isSuccessExistMoods,
    isCalculatedRating,
    rating,
    isPendingMoodMutation,
    isSuccessMoodMutation,
    saveMood,
  };
};
