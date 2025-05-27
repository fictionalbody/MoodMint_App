import { SummaryCard, SummaryCardSkeleton } from "@/components";
import { emotionsHooks, emotionsQueries } from "@/core/entities/emotions";

import { EmotionIcon } from "@/icons";
import dayjs from "dayjs";
import { emotionText } from "../wellness-overview.comp.const";
import { useEffect } from "react";

const from = dayjs().startOf("day").subtract(7, "day").toISOString();
const params = { from };

interface TopEmotionCardProps {
  onEmptyData?: () => void;
}

export const TopEmotionCard: React.FC<TopEmotionCardProps> = ({
  onEmptyData,
}) => {
  const {
    isLoading: isLoadingEmotions,
    data: emotions,
    isSuccess,
    isError,
  } = emotionsQueries.useEmotionsQuery({ params });
  const { mostFrequentEmotion, isLoading: isLoadingFrequentEmotions } =
    emotionsHooks.useMostFrequentEmotion(emotions?.emotions);

  useEffect(() => {
    if (
      (isSuccess || isError) &&
      !isLoadingFrequentEmotions &&
      !mostFrequentEmotion &&
      onEmptyData
    ) {
      onEmptyData();
    }
  }, [
    isLoadingEmotions,
    isLoadingFrequentEmotions,
    mostFrequentEmotion,
    onEmptyData,
  ]);

  if (isLoadingEmotions || isLoadingFrequentEmotions)
    return <SummaryCardSkeleton />;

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
