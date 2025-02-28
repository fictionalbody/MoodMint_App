import {
  Card,
  Col,
  Flex,
  // Radio,
  // RadioChangeEvent,
  Rate,
  Row,
  Statistic,
  Typography,
} from "antd";
import { MAX_RATE_MOOD, customIcons } from "./Mood.constants";

import Big from "big.js";
import dayjs from "dayjs";
import { moodsHooks } from "@/core/mood";
import { useMoodByRatingMutation } from "@/__generated__/graphql";

const { useUserAveragePeriodMood } = moodsHooks;
const { Paragraph } = Typography;

export const Mood = () => {
  const {
    loading: averageMoodLoading,
    data: averageMood,
    refetch: refetchMoods,
    networkStatus: averageMoodStatus,
  } = useUserAveragePeriodMood(dayjs().startOf("week").toDate());

  const [moodByRatingMutation, { loading: moodMutationLoading }] =
    useMoodByRatingMutation({
      onCompleted: async () => await refetchMoods(),
    });

  // const onChangeRadio = (e: RadioChangeEvent) => {
  //   moodByRatingMutation({
  //     variables: { rating: parseInt(e.target.value) },
  //   });
  // };

  const onChangeMood = (val: number) => {
    moodByRatingMutation({
      variables: { rating: new Big(val).times(2).toNumber() },
    });
  };

  const isShowTodayMood = averageMoodStatus > 6 && averageMood.today !== null;
  const isShowWeekMood = averageMoodStatus > 6 && averageMood.rating !== null;
  const isShowMoodTracker = !isShowTodayMood;
  const isFullMoodTracker = !isShowWeekMood;

  return (
    <div className="">
      <Row gutter={[16, 16]}>
        {isShowMoodTracker && (
          <Col span={isFullMoodTracker ? 24 : 12}>
            <Card
              title="Mood Tracker"
              bordered={false}
              loading={averageMoodLoading || moodMutationLoading}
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
            <Card bordered={false}>
              <Statistic
                title="Today's Mood"
                value={averageMood.today || undefined}
                prefix="🌈"
                suffix={`/ ${MAX_RATE_MOOD}`}
                loading={averageMoodLoading}
              />
            </Card>
          </Col>
        )}

        {isShowWeekMood && (
          <Col span={12}>
            <Card bordered={false}>
              <Statistic
                title="Week's Mood"
                value={averageMood.rating || undefined}
                prefix="🌟"
                suffix={`/ ${MAX_RATE_MOOD}`}
                loading={averageMoodLoading}
              />
            </Card>
          </Col>
        )}
      </Row>

      {/* {!averageMood.isMoodToday && !averageMoodLoading && ( */}
      {/* <Paragraph>
        Your average mood score for the week: {averageMood.rating}
      </Paragraph> */}
      {/* <Radio.Group
        options={moodCounts}
        optionType="button"
        onChange={onChangeRadio}
      /> */}
      {/* )} */}
    </div>
  );
};
