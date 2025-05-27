import React, { useEffect } from "react";
import { moodsHooks, moodsQueries } from "@/core/entities/mood";

import { ProgressIcon } from "@/icons";
import { SummaryCard } from "@/components";
import dayjs from "dayjs";
import { getMoodSummary } from "../wellness-overview.comp.const";

const from = dayjs().startOf("day").subtract(7, "day").toISOString();
const params = { from };

interface AverageWeekMoodCardProps {
  onEmptyData?: () => void;
}

export const AverageWeekMoodCard: React.FC<AverageWeekMoodCardProps> = ({
  onEmptyData,
}) => {
  const {
    data: moods,
    isLoading,
    isSuccess,
    isError,
  } = moodsQueries.useMoodsQuery(params);
  const rating = moodsHooks.useAverageMood(moods?.moods);
  const isHideAverageMood = !moods?.moods?.length;

  useEffect(() => {
    if ((isSuccess || isError) && isHideAverageMood && onEmptyData) {
      onEmptyData();
    }
  }, [isSuccess, isHideAverageMood, onEmptyData]);

  if (isLoading || isHideAverageMood || rating === null) return null;
  return (
    <SummaryCard
      iconTitle={<ProgressIcon />}
      title="Your average week mood:"
      summary={rating}
    >
      {getMoodSummary(rating)}
    </SummaryCard>
  );
};
