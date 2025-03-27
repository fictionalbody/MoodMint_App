import { Card, Col, Flex, Rate, Row, Statistic, Typography } from "antd";
import { MAX_RATE_MOOD, customIcons } from "./mood.comp.const";
import { moodsHooks, moodsMutations } from "@/core/entities/mood";
import { useContext, useEffect } from "react";

import Big from "big.js";
import { IntitTourContext } from "../../providers";
import dayjs from "dayjs";
import { useStyles } from "./mood.comp.styles";

const { useUserAveragePeriodMood } = moodsHooks;
const { Paragraph } = Typography;
const tourId = "moodTour";

export const Mood = () => {
  const classes = useStyles();
  const tourCtx = useContext(IntitTourContext);
  const {
    isLoading: averageMoodLoading,
    data: averageMood,
    isSuccess: isSuccessAverageMood,
  } = useUserAveragePeriodMood(dayjs().startOf("week").toISOString());
  const { isPending: isPendingMoodMutation, mutate: mutateMood } =
    moodsMutations.useMoodMutation();
  const onChangeMood = (val: number) => {
    mutateMood({ rating: new Big(val).times(2).toNumber() });
  };

  useEffect(() => {
    if (!tourCtx || !isSuccessAverageMood) return;
    if (typeof averageMood.rating !== "number") {
      tourCtx.addStep("mood", tourId);
    }
  }, [tourCtx, averageMood]);

  const isShowTodayMood = isSuccessAverageMood && averageMood.today !== null;
  const isShowWeekMood = isSuccessAverageMood && averageMood.rating !== null;
  const isShowMoodTracker = !isShowTodayMood;
  const isFullMoodTracker = !isShowWeekMood;

  return (
    <div className="">
      <Row gutter={[16, 16]}>
        {isShowMoodTracker && (
          <Col sm={isFullMoodTracker ? 24 : 12} xs={24}>
            <Card
              title="Mood Tracker"
              loading={averageMoodLoading || isPendingMoodMutation}
              id={tourId}
            >
              <Paragraph>How Are You Feeling Today?</Paragraph>

              <Flex justify="center">
                <Rate
                  style={{ fontSize: 28, color: "#48a9c5" }}
                  character={({ index = 0 }) => customIcons[index + 1]}
                  allowHalf
                  onChange={onChangeMood}
                />
              </Flex>
            </Card>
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
