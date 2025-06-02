import { EmotionDto } from "@/generated-base-api/data-contracts";
import { EmotionIcon } from "@/icons";
import { SummaryCard } from "@/components";
import { emotionText } from "../wellness-overview.comp.const";
import { emotionsHooks } from "@/core/entities/emotions";

interface TopEmotionCardProps {
  emotions?: EmotionDto[];
}

export const TopEmotionCard: React.FC<TopEmotionCardProps> = ({ emotions }) => {
  const { mostFrequentEmotion } =
    emotionsHooks.useMostFrequentEmotion(emotions);

  if (!mostFrequentEmotion) return null;

  return (
    <SummaryCard
      iconTitle={<EmotionIcon />}
      title="Top emotion:"
      summary={mostFrequentEmotion.name}
    >
      {emotionText[mostFrequentEmotion.type]}
    </SummaryCard>
  );
};
