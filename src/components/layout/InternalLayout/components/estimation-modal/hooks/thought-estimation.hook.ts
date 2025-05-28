import { thoughtsMutations, thoughtsQueries } from "@/core/entities/thoughts";
import { useCallback, useEffect, useMemo, useState } from "react";

import dayjs from "dayjs";
import { generalStores } from "@/core/shared/general";

export function useThoughtEstimation(isEnabled: boolean) {
  const { date: estimationDate } = generalStores.useEstimationManageStore();
  const [thought, setThought] = useState<{ id?: string; content: string }>({
    content: "",
  });
  const dateRange = useMemo(() => {
    if (!estimationDate) return;
    const day = dayjs(estimationDate);
    return {
      from: day.startOf("day").toISOString(),
      to: day.endOf("day").toISOString(),
    };
  }, [estimationDate]);
  const { data: existThoughts, isSuccess: isSuccessExistThought } =
    thoughtsQueries.useThoughtsQuery(
      {
        ...dateRange,
      },
      { enabled: !!dateRange && isEnabled }
    );
  const {
    isSuccess: isSuccessThoughtMutation,
    isPending: loadingThoughtMutation,
    mutate: thoughtMutation,
  } = thoughtsMutations.useThoughtMutation();
  const {
    isSuccess: isSuccessUpdThoughtMutation,
    isPending: loadingUpdThoughtMutation,
    mutate: updThoughtMutation,
  } = thoughtsMutations.useThoughtUpdMutation();

  useEffect(() => {
    if (isSuccessExistThought && existThoughts?.thoughts.length !== 0) {
      setThought({
        id: existThoughts.thoughts[0].id,
        content: existThoughts.thoughts[0].content,
      });
    }
  }, [isSuccessExistThought, existThoughts]);

  const onChangeThought = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setThought((prev) => ({ ...prev, content: e.target.value }));
    },
    []
  );

  return {
    thought,
    onChangeThought,
    existThoughts,
    isSuccessExistThought,
    isSuccessThoughtMutation,
    loadingThoughtMutation,
    thoughtMutation,
    isSuccessUpdThoughtMutation,
    loadingUpdThoughtMutation,
    updThoughtMutation,
  };
}
