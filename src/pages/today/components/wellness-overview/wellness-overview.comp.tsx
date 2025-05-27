import {
  AverageWeekMoodCard,
  StreakCard,
  TopBodySignalCard,
  TopEmotionCard,
} from "./components";

import { SummaryCardSkeleton } from "@/components";
import { useCareResultTip } from "./hooks";

export const WellnessOverview: React.FC = () => {
  const { indexTip, handleEmptyData, isAllStepsEmpty } = useCareResultTip();

  const renderTip = () => {
    if (isAllStepsEmpty) return null;
    switch (indexTip) {
      case 0:
        return <AverageWeekMoodCard onEmptyData={handleEmptyData} />;
      case 1:
        return <TopEmotionCard onEmptyData={handleEmptyData} />;
      case 2:
        return <TopBodySignalCard onEmptyData={handleEmptyData} />;
      case 3:
        return <StreakCard onEmptyData={handleEmptyData} />;
      default:
        return <SummaryCardSkeleton />;
    }
  };
  return renderTip();
};
