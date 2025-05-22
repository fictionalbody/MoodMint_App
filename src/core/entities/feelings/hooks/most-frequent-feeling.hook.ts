import { UserFeelingDto } from "@/generated-base-api/data-contracts";
import { feelingsQueries } from "..";
import { getMostFrequent } from "@/utils";
import { useMemo } from "react";

export const useMostFrequentFeeling = (feelings?: UserFeelingDto[]) => {
  const {
    data: feelingsDict,
    isLoading: isDictLoading,
    error,
  } = feelingsQueries.useFeelingsDictQuery();
  const isLoading = isDictLoading || feelings === undefined;
  const mostFrequentFeeling = useMemo(() => {
    if (!feelings?.length || !feelingsDict?.length) return null;
    const mostFrequentEmotionId = getMostFrequent(feelings, "feelingId");
    if (!mostFrequentEmotionId) return null;

    const found = feelingsDict.find(
      (feeling) => feeling.id === mostFrequentEmotionId
    );
    return found ?? null;
  }, [feelingsDict, feelings]);

  return {
    mostFrequentFeeling,
    isLoading,
    error,
  };
};
