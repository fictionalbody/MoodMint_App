import {
  feelingsHooks,
  feelingsMutations,
  feelingsQueries,
} from "@/core/entities/feelings";
import { useEffect, useMemo } from "react";

import dayjs from "dayjs";
import { generalStores } from "@/core/shared/general";

export function useFeelingsEstimation(isEnabled: boolean) {
  const { date: estimationDate } = generalStores.useEstimationManageStore();
  const { feelings, selectedFeelings, toggleFeeling, addSelectedFeelings } =
    feelingsHooks.useFeelingsList();
  const dateRange = useMemo(() => {
    if (!estimationDate) return;
    const day = dayjs(estimationDate);
    return {
      from: day.startOf("day").toISOString(),
      to: day.endOf("day").toISOString(),
    };
  }, [estimationDate]);
  const {
    isLoading: isLoadingExistFeelings,
    data: existFeelings,
    isSuccess: isSuccessExistFeelings,
  } = feelingsQueries.useFeelingsQuery({
    params: dateRange,
    options: { enabled: !!dateRange && isEnabled },
  });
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
