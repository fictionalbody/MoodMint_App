import {
  emotionsHooks,
  emotionsMutations,
  emotionsQueries,
} from "@/core/entities/emotions";
import { useEffect, useMemo } from "react";

import dayjs from "dayjs";
import { generalStores } from "@/core/shared/general";

export function useEmotionsEstimation(isEnabled: boolean) {
  const { date: estimationDate } = generalStores.useEstimationManageStore();
  const { emotions, selectedEmotions, toggleEmotion, addSelectedEmotions } =
    emotionsHooks.useEmotionsList();

  const dateRange = useMemo(() => {
    if (!estimationDate) return;
    const day = dayjs(estimationDate);
    return {
      from: day.startOf("day").toISOString(),
      to: day.endOf("day").toISOString(),
    };
  }, [estimationDate]);
  const {
    isLoading: isLoadingExistEmotions,
    data: existEmotions,
    isSuccess: isSuccessExistEmotions,
  } = emotionsQueries.useEmotionsQuery({
    params: dateRange,
    options: {
      enabled: !!dateRange && isEnabled,
    },
  });
  const {
    isSuccess: isSuccessEmotions,
    isPending: isPendingEmotions,
    mutate: mutateEmotions,
  } = emotionsMutations.useEmotionsMutation();
  const {
    isSuccess: isSuccessUpdateEmotions,
    isPending: isPendingUpdateEmotions,
    mutate: mutateUpdateEmotions,
  } = emotionsMutations.useUpdateEmotionsMutation();

  useEffect(() => {
    if (isSuccessExistEmotions && existEmotions?.emotions.length !== 0) {
      addSelectedEmotions(
        existEmotions.emotions.map((item: any) => item.emotionId)
      );
    }
  }, [isSuccessExistEmotions, existEmotions]);

  return {
    emotions,
    selectedEmotions,
    toggleEmotion,
    isLoadingExistEmotions,
    existEmotions,
    isSuccessExistEmotions,
    isSuccessEmotions,
    isPendingEmotions,
    mutateEmotions,
    isSuccessUpdateEmotions,
    isPendingUpdateEmotions,
    mutateUpdateEmotions,
  };
}
