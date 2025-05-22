import {
  emotionsHooks,
  emotionsMutations,
  emotionsQueries,
} from "@/core/entities/emotions";

import dayjs from "dayjs";
import { useEffect } from "react";

const fromToday = dayjs().startOf("day").toISOString();
const paramsToday = { from: fromToday };

export function useEmotionsEstimation() {
  const { emotions, selectedEmotions, toggleEmotion, addSelectedEmotions } =
    emotionsHooks.useEmotionsList();
  const {
    isLoading: isLoadingExistEmotions,
    data: existEmotions,
    isSuccess: isSuccessExistEmotions,
  } = emotionsQueries.useEmotionsQuery({ params: paramsToday });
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
