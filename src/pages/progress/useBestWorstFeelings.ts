import { BestWorstFeelingsDto } from "@/generated-base-api/data-contracts";
import dayjs from "dayjs";
import { feelingsQueries } from "@/core/entities/feelings";
import { useMemo } from "react";

export const useBestWorstFeelings = (selectedMonth?: string) => {
  const feelingsParams = useMemo(() => {
    if (!selectedMonth) return;
    return {
      params: {
        from: selectedMonth,
        to: dayjs(selectedMonth).endOf("month").toISOString(),
      },
      options: {
        select: (data: BestWorstFeelingsDto): BestWorstFeelingsDto => {
          const { best, worst } = data;
          return {
            best: best && {
              ...best,
              date: dayjs(best.date).format("MMM D"),
            },
            worst: worst && {
              ...worst,
              date: dayjs(worst.date).format("MMM D"),
            },
          };
        },
      },
    };
  }, [selectedMonth]);

  return feelingsQueries.useFeelingsBestWorstQuery(feelingsParams);
};
