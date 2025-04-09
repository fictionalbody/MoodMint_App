import { Card, Col, Row, Space, Statistic, Typography } from "antd";
import { EMOJI_EMOTIONS_MAP, EMOJI_FEELINGS_MAP } from "@/core/constants";
import { useContext, useEffect, useMemo } from "react";

import { IntitTourContext } from "../../providers";
import { MAX_RATE_MOOD } from "./mood.comp.const";
import { MoodEstimate } from "../mood-estimate";
import dayjs from "dayjs";
import { emotionsQueries } from "@/core/entities/emotions";
import { feelingsQueries } from "@/core/entities/feelings";
import { moodsHooks } from "@/core/entities/mood";
import { useStyles } from "./mood.comp.styles";

const { useUserAveragePeriodMood } = moodsHooks;
const tourId = "moodTour";
const { Text } = Typography;

export const Mood = () => {
  const classes = useStyles();
  const tourCtx = useContext(IntitTourContext);
  const {
    isLoading: averageMoodLoading,
    data: averageMood,
    isSuccess: isSuccessAverageMood,
  } = useUserAveragePeriodMood(dayjs().startOf("week").toISOString());

  const params = useMemo(
    () => ({ from: dayjs().startOf("day").toISOString() }),
    []
  );
  const {
    isLoading: emotionsLoading,
    data: emotions,
    // isSuccess: isSuccessEmotions,
  } = emotionsQueries.useEmotionsQuery({
    params,
  });
  const {
    isLoading: feelingsLoading,
    data: feelings,
    // isSuccess: isSuccessEmotions,
  } = feelingsQueries.useFeelingsQuery({
    params,
  });

  useEffect(() => {
    if (!tourCtx || !isSuccessAverageMood) return;
    if (typeof averageMood.rating !== "number") {
      tourCtx.addStep("mood", tourId);
    }
  }, [tourCtx, averageMood]);

  const isShowTodayMood = averageMood.today !== null;
  const isShowWeekMood = averageMood.rating !== null;
  const isShowMoodTracker = isSuccessAverageMood && !isShowTodayMood;

  return (
    <div className="">
      <Row gutter={[16, 16]}>
        {isShowMoodTracker && (
          <Col span={24} id={tourId}>
            <MoodEstimate />
          </Col>
        )}
        {isShowTodayMood && (
          <Col span={12}>
            <Card loading={averageMoodLoading}>
              <Statistic
                className={classes.statistic}
                title="Today's Mood"
                value={averageMood.today || undefined}
                prefix="🌟"
                suffix={`/ ${MAX_RATE_MOOD}`}
              />
            </Card>
          </Col>
        )}

        {isShowWeekMood && (
          <Col span={12}>
            <Card loading={averageMoodLoading}>
              <Statistic
                className={classes.statistic}
                title="Week's Mood"
                value={averageMood.rating || undefined}
                prefix="🌈"
                suffix={`/ ${MAX_RATE_MOOD}`}
                loading={averageMoodLoading}
              />
            </Card>
          </Col>
        )}
        {!!emotions?.emotions.length && (
          <Col span={24}>
            <Card loading={emotionsLoading}>
              <Text type="secondary">Emotions: </Text>
              <Space wrap>
                {emotions.emotions.map(
                  (emotion) =>
                    `${EMOJI_EMOTIONS_MAP[emotion.emotion_dict.name] || ""} ${
                      emotion.emotion_dict.name
                    }`
                )}
              </Space>
            </Card>
          </Col>
        )}
        {!!feelings?.feelings.length && (
          <Col span={24}>
            <Card loading={feelingsLoading}>
              <Text type="secondary">Feelings: </Text>
              <Space wrap>
                {feelings.feelings.map(
                  (feelings) =>
                    `${EMOJI_FEELINGS_MAP[feelings.feeling_dict.name] || ""} ${
                      feelings.feeling_dict.name
                    }`
                )}
              </Space>
            </Card>
          </Col>
        )}
      </Row>
    </div>
  );
};
