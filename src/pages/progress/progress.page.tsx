import { Card, Col, Flex, Row, Typography } from "antd";
import { EMPTY_ARRAY, EMPTY_OBJECT } from "@/core/constants";
import { MoodStatsBar, MoodSwingsChart } from "@/core/entities/mood";
import { useEffect, useMemo, useState } from "react";
import { useMoodData, useMoodStats } from "./hooks";

import { BestWorstFeelingsCard } from "@/core/entities/feelings";
import { FrequentEmotionsCard } from "@/core/entities/emotions";
import { ProgressPageNoData } from "./progress-no-data.page";
import { Select } from "@/components";
import dayjs from "dayjs";
import { useBestWorstFeelings } from "./useBestWorstFeelings";
import { useFrequentEmotions } from "./useFrequentEmotions";
import { useStyles } from "./progress.page.styles";

const { Title } = Typography;
export const ProgressPage = () => {
  const classes = useStyles();
  const [selectedMonth, setSelectedMonth] = useState<string | undefined>();

  const {
    moods,
    months,
    isLoading: isLoadingMoods,
    isSuccess: isSuccessMoods,
  } = useMoodData();
  const { moodBarData, swingsChartData } = useMoodStats(moods, selectedMonth);
  const { frequentEmotions, isLoadingEmotions, isSuccessEmotions } =
    useFrequentEmotions(selectedMonth);
  const {
    data: bestWorstFeelings,
    isLoading: isLoadingFeelings,
    isSuccess: isSuccessFeelings,
  } = useBestWorstFeelings(selectedMonth);

  const selectorOptions = useMemo(
    () =>
      months.map((month) => ({
        value: month,
        label: dayjs(month).format("MMMM YYYY"),
      })),
    [months]
  );

  useEffect(() => {
    if (!selectorOptions.length) return;
    setSelectedMonth(selectorOptions[0].value);
  }, [selectorOptions.length]);

  if (!isLoadingMoods && isSuccessMoods && !swingsChartData.length)
    return <ProgressPageNoData />;

  return (
    <>
      <Flex justify="flex-end">
        <Select
          className={classes.selector}
          options={selectorOptions}
          size="large"
          variant="borderless"
          value={selectedMonth}
          onChange={(value) => {
            setSelectedMonth(value);
          }}
        />
      </Flex>
      <Row gutter={[18, 18]}>
        <Col span={24}>
          <Card loading={isLoadingMoods}>
            <Title className={classes.cardTitle} level={5}>
              Mood swings
            </Title>
            <MoodSwingsChart data={swingsChartData} />
          </Card>
        </Col>
        <Col span={24}>
          <Card loading={isLoadingMoods}>
            <Title className={classes.cardTitle} level={5}>
              Mood bar
            </Title>
            <MoodStatsBar data={moodBarData} />
          </Card>
        </Col>
        {isSuccessEmotions && !frequentEmotions?.length ? null : (
          <Col span={24}>
            <FrequentEmotionsCard
              data={frequentEmotions ?? EMPTY_ARRAY}
              loading={!isSuccessEmotions || isLoadingEmotions}
            />
          </Col>
        )}
        {isSuccessFeelings &&
        !bestWorstFeelings.best &&
        !bestWorstFeelings.worst ? null : (
          <Col span={24}>
            <BestWorstFeelingsCard
              data={bestWorstFeelings ?? EMPTY_OBJECT}
              loading={!isSuccessFeelings || isLoadingFeelings}
            />
          </Col>
        )}
      </Row>
    </>
  );
};
