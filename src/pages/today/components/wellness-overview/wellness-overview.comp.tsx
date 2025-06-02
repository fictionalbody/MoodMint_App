import {
  AverageWeekMoodCard,
  StreakCard,
  TopBodySignalCard,
  TopEmotionCard,
} from "./components";
import {
  EmotionDto,
  FeelingDto,
  MoodDto,
} from "@/generated-base-api/data-contracts";

import { SummaryCardSkeleton } from "@/components";
import dayjs from "dayjs";
import { emotionsQueries } from "@/core/entities/emotions";
import { feelingsQueries } from "@/core/entities/feelings";
import { moodsQueries } from "@/core/entities/mood";
import { useCareResultTip } from "./hooks";
import { useMemo } from "react";

export type WellnessTipsData = {
  moods?: MoodDto[];
  emotions?: EmotionDto[];
  feelings?: FeelingDto[];
};

export type WellnessTipConfig = {
  id: string;
  canShow: (data: WellnessTipsData) => boolean;
  render: (data: WellnessTipsData) => React.ReactNode;
};

export const TIPS_CONFIG: WellnessTipConfig[] = [
  {
    id: "averageWeekMood",
    canShow: ({ moods }) => !!moods?.length,
    render: ({ moods }) => <AverageWeekMoodCard moods={moods} />,
  },
  {
    id: "topEmotion",
    canShow: ({ emotions }) => !!emotions?.length,
    render: ({ emotions }) => <TopEmotionCard emotions={emotions} />,
  },
  {
    id: "topBodySignal",
    canShow: ({ feelings }) => !!feelings?.length,
    render: ({ feelings }) => <TopBodySignalCard feelings={feelings} />,
  },
  {
    id: "streak",
    canShow: ({ moods }) => !!moods?.length,
    render: ({ moods }) => <StreakCard moods={moods} />,
  },
];

const from = dayjs().startOf("day").subtract(7, "day").toISOString();
const params = { from };
export const WellnessOverview: React.FC = () => {
  const { data: moods, isLoading: isLoadingMoods } = moodsQueries.useMoodsQuery(
    params
  ) as { data: { moods: any[] } | undefined; isLoading: boolean };
  const { isLoading: isLoadingEmotions, data: emotions } =
    emotionsQueries.useEmotionsQuery({ params });
  const { isLoading: isLoadingFeelings, data: feelings } =
    feelingsQueries.useFeelingsQuery({ params });

  const tipsData: WellnessTipsData = useMemo(
    () => ({
      moods: moods?.moods,
      emotions: emotions?.emotions,
      feelings: feelings?.feelings,
    }),
    [moods, emotions, feelings]
  );

  const { activeTipIndex } = useCareResultTip(tipsData, TIPS_CONFIG);

  if (isLoadingMoods || isLoadingEmotions || isLoadingFeelings) {
    return <SummaryCardSkeleton />;
  }
  if (activeTipIndex === -1) return null;

  return TIPS_CONFIG[activeTipIndex].render(tipsData);
};
