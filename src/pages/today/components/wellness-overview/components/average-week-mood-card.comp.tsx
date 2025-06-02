import { MoodDto } from "@/generated-base-api/data-contracts";
import { ProgressIcon } from "@/icons";
import React from "react";
import { SummaryCard } from "@/components";
import { getMoodSummary } from "../wellness-overview.comp.const";
import { moodsHooks } from "@/core/entities/mood";

interface AverageWeekMoodCardProps {
  moods?: MoodDto[];
}

export const AverageWeekMoodCard: React.FC<AverageWeekMoodCardProps> = ({
  moods,
}) => {
  const rating = moodsHooks.useAverageMood(moods);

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
