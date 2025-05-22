import { useEffect, useState, useCallback } from "react";
import { thoughtsMutations, thoughtsQueries } from "@/core/entities/thoughts";
import dayjs from "dayjs";

const fromToday = dayjs().startOf("day").toISOString();

export function useThoughtEstimation() {
  const [thought, setThought] = useState<{ id?: string; content: string }>({
    content: "",
  });

  const { data: existThoughts, isSuccess: isSuccessExistThought } =
    thoughtsQueries.useThoughtsQuery({ from: fromToday });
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
