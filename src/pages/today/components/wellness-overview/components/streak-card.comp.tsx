import { FlagsIcon } from "@/icons";
import { MoodDto } from "@/generated-base-api/data-contracts";
import { SummaryCard } from "@/components";
import { generalHooks } from "@/core/shared/general";
import { getStreakText } from "../wellness-overview.comp.const";

interface StreakCardProps {
  moods?: MoodDto[];
}

export const StreakCard: React.FC<StreakCardProps> = ({ moods }) => {
  const streak = generalHooks.useStreak("createdAt", 7, moods);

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
