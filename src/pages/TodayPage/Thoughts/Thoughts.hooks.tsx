import { useUserThoughtsByPeriodToTodayQuery } from "@/__generated__/graphql";
import { dateFormats } from "@/configs";
import dayjs from "dayjs";
import { useMemo } from "react";

export const useUserPeriodThoughtsList = (startDate: Date) => {
  const { data: thoughts, ...userThoughtsQuery } =
    useUserThoughtsByPeriodToTodayQuery({
      variables: { startDate },
    });
  const thoughtsList = useMemo(() => {
    if (!thoughts?.userThoughtsByPeriodToToday) return;
    return thoughts.userThoughtsByPeriodToToday.map((thought) => ({
      id: thought.id,
      label: dayjs(thought.appearedAt).format(dateFormats.date),
      children: thought.title,
    }));
  }, [thoughts]);

  return {
    ...userThoughtsQuery,
    thoughts: thoughtsList,
  };
};
