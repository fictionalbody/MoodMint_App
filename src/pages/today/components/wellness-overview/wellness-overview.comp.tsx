import { BodyIcon, EmotionIcon, FlagsIcon, ProgressIcon } from "@/icons";
import { SummaryCard, SummaryCardSkeleton } from "@/components";
import {
  emotionText,
  feelingTips,
  getMoodSummary,
  getStreakText,
} from "./wellness-overview.comp.const";

import { Col } from "antd";
// import { Link } from "react-router-dom";
import dayjs from "dayjs";
import { emotionsHooks } from "@/core/entities/emotions";
import { feelingsHooks } from "@/core/entities/feelings";
import { generalHooks } from "@/core/shared/general";
import { moodsHooks } from "@/core/entities/mood";
import { tokenUtils } from "@/utils";
import { usersQueries } from "@/core/entities";

const from = dayjs().startOf("day").subtract(7, "day").toISOString();
const params = {
  from,
};

export const WellnessOverview: React.FC = () => {
  const user = tokenUtils.getUser();
  const { data: userEntries, isLoading: isLoadingUser } =
    usersQueries.useUserEntriesQuery({
      id: user?.sub,
      params,
    });
  const { isCalculated: isCalculatedRating, rating } =
    moodsHooks.useAverageMood(userEntries?.moods);
  const streak = generalHooks.useStreak("createdAt", userEntries?.moods);
  const { mostFrequentEmotion, isLoading: isLoadingEmotions } =
    emotionsHooks.useMostFrequentEmotion(userEntries?.emotions);
  const { mostFrequentFeeling } = feelingsHooks.useMostFrequentFeeling(
    userEntries?.feelings
  );

  const isHideAverageMood = !isLoadingUser && !userEntries?.moods?.length;
  return (
    <>
      {isHideAverageMood ? null : (
        <Col span={24}>
          {isLoadingUser && !isCalculatedRating ? (
            <SummaryCardSkeleton />
          ) : (
            <SummaryCard
              iconTitle={<ProgressIcon />}
              title="Your average week mood:"
              summary={rating}
            >
              {getMoodSummary(rating) + " "}
              {/* <Link to={""}>Check {">"}</Link> */}
            </SummaryCard>
          )}
        </Col>
      )}
      {!isLoadingEmotions && !mostFrequentEmotion ? null : (
        <Col span={24}>
          {!mostFrequentEmotion ? (
            <SummaryCardSkeleton />
          ) : (
            <SummaryCard
              iconTitle={<EmotionIcon />}
              title="Top emotion:"
              summary={mostFrequentEmotion.name}
            >
              {emotionText[mostFrequentEmotion.type]}{" "}
              {/* <Link to={""}>Joy list {">"}</Link> */}
            </SummaryCard>
          )}
        </Col>
      )}
      {mostFrequentFeeling && (
        <Col span={24}>
          <SummaryCard
            iconTitle={<BodyIcon />}
            title="Top body signal:"
            summary={mostFrequentFeeling.name}
          >
            {feelingTips[mostFrequentFeeling.name]}
          </SummaryCard>
        </Col>
      )}
      {streak !== null && (
        <Col span={24}>
          <SummaryCard
            iconTitle={<FlagsIcon />}
            title="Days you’ve tracked in a row:"
            summary={String(streak)}
          >
            {getStreakText(Number(streak))}
            {/* <Link to={""}>Track {">"}</Link> */}
          </SummaryCard>
        </Col>
      )}
    </>
  );
};
