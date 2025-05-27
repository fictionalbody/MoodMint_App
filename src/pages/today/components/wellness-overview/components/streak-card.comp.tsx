import { SummaryCard, SummaryCardSkeleton } from "@/components";

import { FlagsIcon } from "@/icons";
import dayjs from "dayjs";
import { generalHooks } from "@/core/shared/general";
import { getStreakText } from "../wellness-overview.comp.const";
import { moodsQueries } from "@/core/entities/mood";
import { useEffect } from "react";

const from = dayjs().startOf("day").subtract(7, "day").toISOString();
const params = { from };

interface StreakCardProps {
  onEmptyData?: () => void;
}

export const StreakCard: React.FC<StreakCardProps> = ({ onEmptyData }) => {
  const {
    data: moods,
    isLoading,
    isSuccess,
    isError,
  } = moodsQueries.useMoodsQuery(params);
  const streak = generalHooks.useStreak("createdAt", 7, moods?.moods);

  useEffect(() => {
    if ((isSuccess || isError) && streak === null && onEmptyData) {
      onEmptyData();
    }
  }, [isLoading, streak, onEmptyData]);

  if (isLoading) return <SummaryCardSkeleton />;
  if (streak === null) return null;

  return (
    <SummaryCard
      iconTitle={<FlagsIcon />}
      title="Days you’ve tracked in a row:"
      summary={streak >= 7 ? streak + "+" : String(streak)}
    >
      {getStreakText(Number(streak))}
    </SummaryCard>
  );
};
