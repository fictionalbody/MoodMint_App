import { Card, Col, Flex, Row, Typography } from "antd";
import { MoodStatsBar, MoodSwingsChart } from "@/core/entities/mood";
import { useEffect, useMemo, useState } from "react";
import { useMoodData, useMoodStats } from "./hooks";

import { Select } from "@/components";
import dayjs from "dayjs";
import { useStyles } from "./progress.page.styles";

const { Title, Text } = Typography;

export const ProgressPage = () => {
  const classes = useStyles();
  const [selectedMonth, setSelectedMonth] = useState<string | undefined>();
  const { moods, months, isLoading, isSuccess } = useMoodData();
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

  const { moodBarData, swingsChartData } = useMoodStats(moods, selectedMonth);

  if (!isLoading && isSuccess && !swingsChartData.length)
    return (
      <Flex
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: -1,
        }}
        align="center"
        justify="center"
        vertical
      >
        <Title level={4} type="secondary">
          The journey begins here
        </Title>
        <Text type="secondary">
          Start tracking to see your unique story unfold.
        </Text>
      </Flex>
    );

  return (
    <Row gutter={[18, 18]}>
      <Col span={24}>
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
      </Col>
      <Col span={24}>
        <Card loading={isLoading}>
          <Title className={classes.cardTitle} level={5}>
            Mood swings
          </Title>
          <MoodSwingsChart data={swingsChartData} />
        </Card>
      </Col>
      <Col span={24}>
        <Card loading={isLoading}>
          <Title className={classes.cardTitle} level={5}>
            Mood bar
          </Title>
          <MoodStatsBar data={moodBarData} />
        </Card>
      </Col>
    </Row>
  );
};
