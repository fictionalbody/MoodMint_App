import { useEffect } from "react";
import {
  feelingsHooks,
  feelingsMutations,
  feelingsQueries,
} from "@/core/entities/feelings";
import dayjs from "dayjs";

const fromToday = dayjs().startOf("day").toISOString();
const paramsToday = { from: fromToday };

export function useFeelingsEstimation() {
  const { feelings, selectedFeelings, toggleFeeling, addSelectedFeelings } =
    feelingsHooks.useFeelingsList();
  const {
    isLoading: isLoadingExistFeelings,
    data: existFeelings,
    isSuccess: isSuccessExistFeelings,
  } = feelingsQueries.useFeelingsQuery({ params: paramsToday });
  const {
    isSuccess: isSuccessFeelings,
    isPending: isPendingFeelings,
    mutate: mutateFeelings,
  } = feelingsMutations.useFeelingsMutation();
  const {
    isSuccess: isSuccessUpdateFeelings,
    isPending: isPendingUpdateFeelings,
    mutate: mutateUpdateFeelings,
  } = feelingsMutations.useUpdateFeelingsMutation();

  useEffect(() => {
    if (isSuccessExistFeelings && existFeelings?.feelings.length !== 0) {
      addSelectedFeelings(
        existFeelings.feelings.map((item: any) => item.feelingId)
      );
    }
  }, [isSuccessExistFeelings, existFeelings]);

  return {
    feelings,
    selectedFeelings,
    toggleFeeling,
    isLoadingExistFeelings,
    existFeelings,
    isSuccessExistFeelings,
    isSuccessFeelings,
    isPendingFeelings,
    mutateFeelings,
    isSuccessUpdateFeelings,
    isPendingUpdateFeelings,
    mutateUpdateFeelings,
  };
}
