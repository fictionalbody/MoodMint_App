import {
  feelingsHooks,
  feelingsMutations,
  feelingsQueries,
} from "@/core/entities/feelings";

import dayjs from "dayjs";
import { generalStores } from "@/core/shared/general";
import { useEffect } from "react";

export function useFeelingsEstimation() {
  const { date: estimationDate } = generalStores.useEstimationManageStore();
  const { feelings, selectedFeelings, toggleFeeling, addSelectedFeelings } =
    feelingsHooks.useFeelingsList();
  const {
    isLoading: isLoadingExistFeelings,
    data: existFeelings,
    isSuccess: isSuccessExistFeelings,
  } = feelingsQueries.useFeelingsQuery({
    params: {
      from: dayjs(estimationDate).startOf("day").toISOString(),
      to: dayjs(estimationDate).endOf("day").toISOString(),
    },
    options: { enabled: !!estimationDate },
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
