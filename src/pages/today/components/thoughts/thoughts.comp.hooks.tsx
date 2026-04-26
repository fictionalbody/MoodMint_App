import { ThoughtDto } from "@/generated-base-api/data-contracts";
import { dateFormats } from "@/configs";
import dayjs from "dayjs";
import { thoughtsQueries } from "@/core/entities/thoughts";
import { useMemo } from "react";

type TFormattedThought = {
  id: string;
  label: string;
  children: React.ReactNode;
};

export const useThoughtsWithToday = (startDate: string) => {
  const { data, ...queryMeta } = thoughtsQueries.useThoughtsQuery({
    from: startDate,
    sortBy: "appearedAt",
  });

  const { formattedThoughts, todayThought } = useMemo(() => {
    const result: {
      formattedThoughts: TFormattedThought[];
      todayThought: ThoughtDto | null;
    } = {
      formattedThoughts: [],
      todayThought: null,
    };

    if (!data) return result;

    result.formattedThoughts = data.thoughts.map((thought) => {
      const isToday = dayjs(thought.createdAt).isSame(dayjs(), "day");
      if (isToday) result.todayThought = thought;

      return {
        id: thought.id,
        label: dayjs(thought.createdAt).format(dateFormats.date),
        children: thought.content,
      };
    });

    return result;
  }, [data]);

  return {
    ...queryMeta,
    thoughts: formattedThoughts,
    todayThought,
  };
};
