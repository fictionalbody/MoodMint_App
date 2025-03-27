import { Card, Col, Row, Statistic } from "antd";
import { useContext, useEffect } from "react";

import { IntitTourContext } from "../../providers";
import { MAX_RATE_MOOD } from "./mood.comp.const";
import { MoodEstimate } from "../mood-estimate";
import dayjs from "dayjs";
import { moodsHooks } from "@/core/entities/mood";
import { useStyles } from "./mood.comp.styles";

const { useUserAveragePeriodMood } = moodsHooks;
const tourId = "moodTour";

export const Mood = () => {
  const classes = useStyles();
  const tourCtx = useContext(IntitTourContext);
  const {
    isLoading: averageMoodLoading,
    data: averageMood,
    isSuccess: isSuccessAverageMood,
  } = useUserAveragePeriodMood(dayjs().startOf("week").toISOString());

  useEffect(() => {
    if (!tourCtx || !isSuccessAverageMood) return;
    if (typeof averageMood.rating !== "number") {
      tourCtx.addStep("mood", tourId);
    }
  }, [tourCtx, averageMood]);

  const isShowTodayMood = isSuccessAverageMood && averageMood.today !== null;
  const isShowWeekMood = isSuccessAverageMood && averageMood.rating !== null;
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
            <Card>
              <Statistic
                className={classes.statistic}
                title="Today's Mood"
                value={averageMood.today || undefined}
                prefix="🌟"
                suffix={`/ ${MAX_RATE_MOOD}`}
                loading={averageMoodLoading}
              />
            </Card>
          </Col>
        )}

        {isShowWeekMood && (
          <Col span={12}>
            <Card>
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
      </Row>
    </div>
  );
};
